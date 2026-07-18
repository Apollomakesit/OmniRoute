You are helping me set up OmniRoute (E:\Github Repos\OmniRoute) as a full production-grade AI orchestration layer fully integrated into my daily workflows from my dotfiles (E:\Github Repos\dotfiles). OmniRoute is a Next.js 16 + open-sse unified LLM proxy running at localhost:20128, supporting 250+ providers, 18 combo routing strategies, SQLite state, and a 94-tool MCP server.

## CONTEXT: Available Keys & Accounts

OPENROUTER_KEYS: 5 free keys, each pinned to one model (I only created and named them but they are not assigned to those specific models yet so you need to do that):
key1 → tencent/hy3:free
key2 → qwen/qwen3-coder:free
key3 → nvidia/nemotron-3-ultra-550b-a55b:free
key4 → poolside/laguna-m.1:free
key5 → cohere/north-mini-code:free

NOUS_RESEARCH:
key1 → nous/stepfun/step-3.7-flash:free

GOOGLE_AI_PRO (Antigravity OAuth):
account1, account2, account3 → separate google ai pro accounts, Google offers a separate quota for the Google Models and Claude Models with sepearate 5h quota
antigravity/claude-opus-4-6-thinking
Built-in
Claude Opus 4.6 (Thinking)

antigravity/claude-sonnet-4-6
Built-in
Claude Sonnet 4.6 (Thinking)

antigravity/gemini-3.5-flash-low
Built-in
Gemini 3.5 Flash (Low)

antigravity/gemini-3.5-flash-medium
Built-in
Gemini 3.5 Flash (Medium)

antigravity/gemini-3.5-flash-high
Built-in
Gemini 3.5 Flash (High)

antigravity/gemini-3-pro-preview
Built-in
Gemini 3.1 Pro

antigravity/gemini-3.1-pro-high
Built-in
Gemini 3.1 Pro (High)

antigravity/gemini-3.1-pro-low
Built-in
Gemini 3.1 Pro (Low)

antigravity/gemini-3.1-flash-lite
Built-in
Gemini 3.1 Flash Lite

antigravity/gemini-2.5-pro
Built-in
Gemini 2.5 Pro

antigravity/gemini-2.5-flash
Built-in
Gemini 2.5 Flash

antigravity/gemini-2.5-flash-lite
Built-in
Gemini 2.5 Flash Lite

antigravity/gemini-2.5-flash-thinking
Built-in
Gemini 2.5 Flash Thinking

antigravity/gemini-pro-agent
Built-in
Gemini 3.1 Pro (High)

antigravity/gpt-oss-120b-medium
Built-in
GPT-OSS 120B (Medium)

antigravity/gemini-3-pro-image-preview
Built-in
Gemini 3 Pro Image

antigravity/gemini-3.1-flash-image
Built-in
Gemini 3.1 Flash Image

antigravity/gemini-2.5-computer-use-preview-10-2025
Built-in
Gemini 2.5 Computer Use Preview (10/2025)

ANTHROPIC: claude-code-pro account
PERPLEXITY_PRO: perpelxity pro account
EXA_SEARCH: exa-search API key

## TASK

1. INSTALL & CONFIGURE: Provide the exact .env variable blocks needed to register all providers above in OmniRoute. Use OmniRoute's provider constants format (from src/shared/constants/providers.ts conventions). For each OpenRouter key, create a separate named connection with model_lock set to its specific free model so OmniRoute's model lockout mechanism applies per-key rather than triggering provider-wide circuit breaker.

2. COMBO ROUTING: Create multiple combo configurations (you decide)
   a) `fusion-free`: strategy=fusion, targets=[all 5 openrouter keys + nous key], judge_model=gemini-3.1-pro (antigravity account1). Use this for deep research & complex code tasks.

I have CC-Switch installed which will be used to redirect the local API from OmniRoute to them

3. CLAUDE CODE INTEGRATION: Generate the exact environment variable block and a CLAUDE.md snippet to:
   - Point ANTHROPIC_BASE_URL to http://localhost:20128/v1
   - Set the model to route through OmniRoute's combo routing
   - Add an MCP server entry pointing to OmniRoute's MCP server (stdio transport, port 20128) with scopes: memory, skills, agentSkill, pool
   - Needs a way to be able to call and use the free fusion calls
   - Token conservation: enable prompt caching, set max_tokens conservatively per combo, configure context_relay for long sessions

4. CODEX INTEGRATION: Generate the openai client config block to:
   - Point OPENAI_BASE_URL to http://localhost:20128/v1
   - Needs a way to be able to call and use the free fusion calls
   - Enable streaming

5. TOKEN CONSERVATION RULES (apply globally):
   - Enable OmniRoute's cache layer for repeated prompts
   - Use context_relay strategy for multi-turn sessions (sends only delta context)
   - For the free OpenRouter/NousResearch keys used for Fusion combos: set max_tokens=16384, temperature=0.7
   - For Gemini Pro: you decide, enable thinking mode for complex tasks, this model will use Gemini 3.1 Pro (High) to synthezise the research done by the 5 free fusion models from OpenRouter
   - Compress system prompts using OmniRoute's compression budget checks

- You need to make full use of OmniRoutes context saving methods listed below and configure them so that I get the absolute best performance while saving as many tokens as humanely possible:
  Compression Context
  Compression Settings
  Global defaults
  Engine Combos
  Combine compression engines
  Caveman
  Prompt compression
  RTK
  Output filtering
  Headroom
  Tabular compaction
  Session Dedup
  Cross-turn dedup
  CCR
  Retrieve markers
  LLMLingua
  Semantic pruning
  Lite
  Fast whitespace cleanup
  Aggressive
  Summary + aging
  Ultra
  Heuristic pruning
  OmniGlyph
  Context-as-image
  Compression Studio

6. DOTFILES INTEGRATION: Based on my dotfiles structure (shell/, global/, memories/, prompts/ dirs, install.sh + install.ps1, .windsurfrules), generate:
   - A shell/omniroute.sh env setup script (sourced from .bashrc/.zshrc)
   - A global/omniroute-config.json for OmniRoute's runtime settings
   - An update to .windsurfrules to make Windsurf IDE use the local OmniRoute endpoint
   - A memories/omniroute-context.md for persistent model memory via OmniRoute's FTS5+Qdrant memory system

Output each section as a labeled code block. Be maximally dense — no filler prose. Every config value must be correct for OmniRoute's actual .env.example format and combo service API. Do not hallucinate provider names — use only the exact model IDs listed above.
