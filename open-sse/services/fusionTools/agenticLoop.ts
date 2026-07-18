/**
 * fusionTools/agenticLoop.ts — server-side tool-execution loop for fusion.
 *
 * Wraps a single-model call with built-in tools (web_search / fetch_url /
 * read_file / list_dir / grep): injects the tool definitions, executes any tool
 * calls the model emits, appends the results to the conversation as prose turns
 * (dialect-agnostic — works for OpenAI/Claude/Gemini message arrays alike), and
 * loops until the model answers or the iteration budget runs out. Every call is
 * non-streaming; callers that need streaming synthesize their own SSE from the
 * returned text (see fusion progress streaming).
 */
import { extractPanelText, appendUserTurn } from "../fusion.ts";
import { parseToolCallsFromText, type OpenAIToolCall } from "../../translator/webTools.ts";
import { executeBuiltinTool, type BuiltinToolsConfig } from "./builtinTools.ts";
import type { HandleSingleModel } from "../combo/types.ts";

type Body = Record<string, unknown>;

export interface FusionProgressEvent {
  type: "call_start" | "tool_call" | "tool_result" | "answer" | "fail";
  role: "panel" | "judge";
  model: string;
  tool?: string;
  args?: string;
  detail?: string;
  text?: string;
  iteration?: number;
}

export interface AgenticCallOptions {
  body: Body;
  model: string;
  role: "panel" | "judge";
  handleSingleModel: HandleSingleModel;
  tools: Body[];
  toolsConfig: BuiltinToolsConfig;
  maxIterations?: number;
  onEvent?: (evt: FusionProgressEvent) => void;
  signal?: AbortSignal | null;
}

export interface AgenticCallResult {
  ok: boolean;
  text: string;
  status?: number;
  iterations: number;
  /** The upstream Response that carried the final answer (client dialect). */
  finalResponse?: Response;
}

const MAX_TOOL_RESULT_CHARS = 20_000;

/** Extract tool calls from a non-stream completion in any client dialect. */
export function extractToolCalls(json: unknown, requestedTools: unknown): OpenAIToolCall[] {
  if (!json || typeof json !== "object") return [];
  const j = json as Body;

  // OpenAI chat: choices[0].message.tool_calls
  const choices = j.choices as Array<Body> | undefined;
  const message = choices?.[0]?.message as Body | undefined;
  const native = message?.tool_calls;
  if (Array.isArray(native) && native.length > 0) {
    return native
      .map((c): OpenAIToolCall | null => {
        const fn = (c as Body)?.function as Body | undefined;
        if (typeof fn?.name !== "string") return null;
        return {
          id:
            typeof (c as Body).id === "string" ? ((c as Body).id as string) : `call_${Date.now()}`,
          type: "function",
          function: {
            name: fn.name,
            arguments:
              typeof fn.arguments === "string" ? fn.arguments : JSON.stringify(fn.arguments ?? {}),
          },
        };
      })
      .filter((c): c is OpenAIToolCall => c !== null);
  }

  // Claude messages: content blocks with type "tool_use"
  const content = j.content;
  if (Array.isArray(content)) {
    const uses = (content as Body[]).filter((b) => b?.type === "tool_use");
    if (uses.length > 0) {
      return uses.map((u, i) => ({
        id: typeof u.id === "string" ? (u.id as string) : `call_${i}`,
        type: "function" as const,
        function: {
          name: String(u.name ?? ""),
          arguments: JSON.stringify(u.input ?? {}),
        },
      }));
    }
  }

  // Prompt-bridge fallback: <tool>{...}</tool> blocks in the text.
  const text = extractPanelText(json);
  if (text) {
    const { toolCalls } = parseToolCallsFromText(text, "fusion", requestedTools);
    if (toolCalls) return toolCalls;
  }
  return [];
}

function appendAssistantTurn(body: Body, text: string): Body {
  const next: Body = { ...body };
  if (Array.isArray(body.messages)) {
    next.messages = [...(body.messages as unknown[]), { role: "assistant", content: text }];
  } else if (Array.isArray(body.input)) {
    next.input = [...(body.input as unknown[]), { role: "assistant", content: text }];
  } else if (Array.isArray(body.contents)) {
    next.contents = [...(body.contents as unknown[]), { role: "model", parts: [{ text }] }];
  }
  return next;
}

/**
 * Run one model with built-in tools until it produces a final answer.
 * Returns the answer text (tool blocks stripped); never throws.
 */
export async function runAgenticCall(options: AgenticCallOptions): Promise<AgenticCallResult> {
  const { model, role, handleSingleModel, tools, toolsConfig, onEvent, signal } = options;
  const maxIterations = Math.max(1, options.maxIterations ?? 6);
  const emit = (evt: FusionProgressEvent) => {
    try {
      onEvent?.(evt);
    } catch {
      // progress sinks must never break the call
    }
  };

  let body: Body = { ...options.body, stream: false, tools, tool_choice: "auto" };
  emit({ type: "call_start", role, model });

  let lastText = "";
  for (let iteration = 1; iteration <= maxIterations; iteration++) {
    let res: Response;
    try {
      res = await handleSingleModel(
        body,
        model,
        signal ? { modelAbortSignal: signal } : undefined
      );
    } catch (e) {
      emit({ type: "fail", role, model, detail: e instanceof Error ? e.message : "threw" });
      return { ok: false, text: lastText, iterations: iteration };
    }
    if (!res.ok) {
      emit({ type: "fail", role, model, detail: `status_${res.status}` });
      return { ok: false, text: lastText, status: res.status, iterations: iteration };
    }

    let json: unknown;
    try {
      json = await res.clone().json();
    } catch {
      emit({ type: "fail", role, model, detail: "unparseable" });
      return { ok: false, text: lastText, iterations: iteration };
    }

    const toolCalls = extractToolCalls(json, tools);
    const rawText = extractPanelText(json);
    const { content: cleanText } = parseToolCallsFromText(rawText, "strip", tools);

    if (toolCalls.length === 0) {
      emit({ type: "answer", role, model, text: cleanText || rawText, iteration });
      return { ok: true, text: cleanText || rawText, iterations: iteration, finalResponse: res };
    }
    lastText = cleanText || lastText;

    // Execute each tool call and feed the results back as a user turn.
    const resultLines: string[] = [];
    for (const call of toolCalls) {
      emit({
        type: "tool_call",
        role,
        model,
        tool: call.function.name,
        args: call.function.arguments.slice(0, 500),
        iteration,
      });
      console.log(`\x1b[36m[TOOL]\x1b[0m [${model}] -> ${call.function.name}(${call.function.arguments.slice(0, 200)})`);
      const result = await executeBuiltinTool(
        call.function.name,
        call.function.arguments,
        toolsConfig
      );
      const clipped =
        result.length > MAX_TOOL_RESULT_CHARS
          ? result.slice(0, MAX_TOOL_RESULT_CHARS) + "…(truncated)"
          : result;
      emit({
        type: "tool_result",
        role,
        model,
        tool: call.function.name,
        detail: `${clipped.length} chars`,
        iteration,
      });
      resultLines.push(`[${call.function.name}] ${clipped}`);
    }

    const assistantEcho =
      (cleanText ? cleanText + "\n" : "") +
      toolCalls
        .map(
          (c) => `<tool>{"name":"${c.function.name}","arguments":${c.function.arguments}}</tool>`
        )
        .join("\n");
    body = appendUserTurn(
      appendAssistantTurn(body, assistantEcho),
      (iteration === maxIterations - 1
        ? "Tool results below. This was your last tool call — now write your final answer without calling tools.\n\n"
        : "Tool results:\n\n") + resultLines.join("\n\n")
    );
  }

  // Budget exhausted with the model still asking for tools — force an answer.
  const finalBody = appendUserTurn(
    { ...body, tools: undefined, tool_choice: undefined },
    "Answer now using what you have. Do not call any more tools."
  );
  try {
    const res = await handleSingleModel(finalBody, model);
    if (res.ok) {
      const json = await res.clone().json();
      const text = extractPanelText(json);
      emit({ type: "answer", role, model, text, iteration: maxIterations + 1 });
      return { ok: Boolean(text), text, iterations: maxIterations + 1, finalResponse: res };
    }
    emit({ type: "fail", role, model, detail: `status_${res.status}` });
    return { ok: false, text: lastText, status: res.status, iterations: maxIterations + 1 };
  } catch (e) {
    emit({ type: "fail", role, model, detail: e instanceof Error ? e.message : "threw" });
    return { ok: false, text: lastText, iterations: maxIterations + 1 };
  }
}
