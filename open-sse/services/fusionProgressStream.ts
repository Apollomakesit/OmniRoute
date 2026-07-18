/**
 * fusionProgressStream — synthesized SSE stream for fusion progress visibility.
 *
 * When a streaming client calls a fusion combo with progress enabled, fusion
 * runs everything non-streaming internally and synthesizes the client-facing
 * SSE itself: panel answers, tool activity, and judge deliberation go out on
 * the reasoning channel (OpenAI `reasoning_content` deltas / Anthropic
 * `thinking` blocks), and the judge's final answer goes out as normal content.
 * No upstream SSE splicing — every frame here is generated locally.
 */

export type FusionStreamDialect = "openai" | "claude";

export interface FusionProgressStream {
  response: Response;
  emitReasoning: (text: string) => void;
  emitContent: (text: string) => void;
  finish: () => void;
  fail: (message: string) => void;
}

const encoder = new TextEncoder();

export function createFusionProgressStream(
  dialect: FusionStreamDialect,
  model: string
): FusionProgressStream {
  let controller: ReadableStreamDefaultController<Uint8Array>;
  const stream = new ReadableStream<Uint8Array>({
    start(c) {
      controller = c;
    },
  });

  let closed = false;
  const send = (line: string) => {
    if (closed) return;
    try {
      controller.enqueue(encoder.encode(line));
    } catch {
      closed = true;
    }
  };
  const close = () => {
    if (closed) return;
    closed = true;
    try {
      controller.close();
    } catch {
      // already closed by the client disconnecting
    }
  };

  const id = `fusion-${Date.now()}`;
  const created = Math.floor(Date.now() / 1000);

  // Heartbeat so long panel phases don't trip idle-connection timeouts.
  const heartbeat = setInterval(() => send(": keepalive\n\n"), 10_000);

  if (dialect === "openai") {
    const chunk = (delta: Record<string, unknown>, finishReason: string | null = null) =>
      send(
        `data: ${JSON.stringify({
          id,
          object: "chat.completion.chunk",
          created,
          model,
          choices: [{ index: 0, delta, finish_reason: finishReason }],
        })}\n\n`
      );
    let started = false;
    const ensureStart = () => {
      if (!started) {
        started = true;
        chunk({ role: "assistant" });
      }
    };
    return {
      response: sseResponse(stream),
      emitReasoning: (text) => {
        ensureStart();
        chunk({ reasoning_content: text });
      },
      emitContent: (text) => {
        ensureStart();
        chunk({ content: text });
      },
      finish: () => {
        ensureStart();
        chunk({}, "stop");
        send("data: [DONE]\n\n");
        clearInterval(heartbeat);
        close();
      },
      fail: (message) => {
        ensureStart();
        chunk({ content: `\n[fusion error] ${message}` }, "stop");
        send("data: [DONE]\n\n");
        clearInterval(heartbeat);
        close();
      },
    };
  }

  // Anthropic messages dialect: thinking block for progress, text block for the answer.
  const event = (type: string, payload: Record<string, unknown>) =>
    send(`event: ${type}\ndata: ${JSON.stringify({ type, ...payload })}\n\n`);

  let messageStarted = false;
  let thinkingOpen = false;
  let textOpen = false;
  let blockIndex = -1;
  const ensureMessage = () => {
    if (messageStarted) return;
    messageStarted = true;
    event("message_start", {
      message: {
        id,
        type: "message",
        role: "assistant",
        model,
        content: [],
        stop_reason: null,
        usage: { input_tokens: 0, output_tokens: 0 },
      },
    });
  };
  const openThinking = () => {
    ensureMessage();
    if (thinkingOpen) return;
    closeText();
    blockIndex++;
    thinkingOpen = true;
    event("content_block_start", {
      index: blockIndex,
      content_block: { type: "thinking", thinking: "" },
    });
  };
  const closeThinking = () => {
    if (!thinkingOpen) return;
    thinkingOpen = false;
    event("content_block_stop", { index: blockIndex });
  };
  const openText = () => {
    ensureMessage();
    if (textOpen) return;
    closeThinking();
    blockIndex++;
    textOpen = true;
    event("content_block_start", { index: blockIndex, content_block: { type: "text", text: "" } });
  };
  const closeText = () => {
    if (!textOpen) return;
    textOpen = false;
    event("content_block_stop", { index: blockIndex });
  };
  const stop = () => {
    closeThinking();
    closeText();
    event("message_delta", { delta: { stop_reason: "end_turn" }, usage: { output_tokens: 0 } });
    event("message_stop", {});
    clearInterval(heartbeat);
    close();
  };

  return {
    response: sseResponse(stream),
    emitReasoning: (text) => {
      openThinking();
      event("content_block_delta", {
        index: blockIndex,
        delta: { type: "thinking_delta", thinking: text },
      });
    },
    emitContent: (text) => {
      openText();
      event("content_block_delta", {
        index: blockIndex,
        delta: { type: "text_delta", text },
      });
    },
    finish: stop,
    fail: (message) => {
      openText();
      event("content_block_delta", {
        index: blockIndex,
        delta: { type: "text_delta", text: `\n[fusion error] ${message}` },
      });
      stop();
    },
  };
}

function sseResponse(stream: ReadableStream<Uint8Array>): Response {
  return new Response(stream, {
    status: 200,
    headers: {
      "Content-Type": "text/event-stream",
      "Cache-Control": "no-cache",
      Connection: "keep-alive",
      "X-Accel-Buffering": "no",
    },
  });
}
