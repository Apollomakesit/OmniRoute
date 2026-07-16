# Planner Brief — OmniRoute

**Generated:** 2026-07-16 01:01 UTC · **Commit:** 7ee5bbc64
**Regenerate:** `planner-brief /e/Github Repos/OmniRoute` (rerun after API changes)

> Bounded orientation for the Architect: repo shape + PUBLIC exported
> signatures + current project state. Plan against THESE contracts — do
> not invent APIs. Full symbol map: `memories/code-index.md`. Topology:
> `memories/graph-snapshot.md`.

## Repo map (code dirs by file count)

```
    148 open-sse/services
    102 src/lib/db
     81 bin/cli/commands
     79 open-sse/executors
     76 src/shared/components
     72 open-sse/utils
     71 open-sse/handlers/chatCore
     61 src/app/(dashboard)/dashboard/settings/components
     59 src/shared/utils
     55 scripts/check
     51 src/lib
     47 open-sse/config
     42 src/shared/constants
     38 open-sse/services/compression
     32 open-sse/services/combo
     32 bin/cli/api-commands
     31 src/app/(dashboard)/dashboard/providers/[id]/components
     27 scripts/ad-hoc
     26 src/lib/usage
     20 src/lib/oauth/providers
     20 src/app/(dashboard)/dashboard/cli-code/components
     20 open-sse/services/autoCombo
     19 src/lib/quota
     19 scripts/build
     18 scripts/i18n
     18 scripts/dev
     18 open-sse/handlers
     17 src/lib/plugins
     17 src/domain
     17 src/app/(dashboard)/dashboard/usage/components/ProviderLimits
     16 src/shared/validation/schemas
     16 bin/cli
     15 src/lib/skills
     15 src/app/(dashboard)/dashboard/playground/components
     15 src/app/(dashboard)/dashboard/media-providers/components
     15 open-sse/services/compression/engines/rtk
     14 src/shared/services
     14 src/shared/components/docs
     14 src/shared/components/analytics
     14 src/lib/providers/validation
```

## Entry points

```
package.json
-- package.json scripts --
dev
prebuild:docs
gen:provider-reference
bench:compression
eval:compression
release:sync-changelog-i18n
build
build:secure
build:backend
build:cli
build:release
build:native:tproxy
start
lint
lint:json
lint:md
lint:prose
electron:dev
electron:build
electron:build:win
```

## Public API surface (exported signatures)

> Signatures only — read the file before editing. Capped at 180 lines.

```
source.config.ts:3:export const docs = defineDocs({
src\types\provider.ts:1:export interface ModelCooldownErrorPayload {
src\types\index.ts:8:export type { ModelCooldownErrorPayload } from "./provider";
src\types\index.ts:9:export type { DatabaseSettings } from "./databaseSettings";
src\types\databaseSettings.ts:6:export interface DatabaseSettings {
src\types\databaseSettings.ts:81:export const DEFAULT_DATABASE_SETTINGS: Omit<DatabaseSettings, "location" | "stats"> = {
@omniroute\opencode-provider\src\index.ts:35:export const OMNIROUTE_PROVIDER_KEY = "omniroute" as const;
@omniroute\opencode-provider\src\index.ts:36:export const OMNIROUTE_PROVIDER_NPM = "@ai-sdk/openai-compatible" as const;
@omniroute\opencode-provider\src\index.ts:37:export const OPENCODE_CONFIG_SCHEMA = "https://opencode.ai/config.json" as const;
@omniroute\opencode-provider\src\index.ts:48:export const OMNIROUTE_DEFAULT_OPENCODE_MODELS = [
@omniroute\opencode-provider\src\index.ts:69:export interface ModelCapabilities {
@omniroute\opencode-provider\src\index.ts:86:export const OMNIROUTE_DEFAULT_MODEL_CONTEXT_LENGTHS: Record<string, number> = {
@omniroute\opencode-provider\src\index.ts:104:export const OMNIROUTE_DEFAULT_MODEL_CAPABILITIES: Record<string, ModelCapabilities> = {
@omniroute\opencode-provider\src\index.ts:125:export interface OmniRouteProviderOptions {
@omniroute\opencode-provider\src\index.ts:161:export interface OpenCodeModelEntry {
@omniroute\opencode-provider\src\index.ts:182:export interface OpenCodeProviderEntry {
@omniroute\opencode-provider\src\index.ts:196:export interface OpenCodeConfigDocument {
@omniroute\opencode-provider\src\index.ts:222:export function normalizeBaseURL(rawBaseURL: string): string {
@omniroute\opencode-provider\src\index.ts:243:export function createOmniRouteProvider(options: OmniRouteProviderOptions): OpenCodeProviderEntry {
@omniroute\opencode-provider\src\index.ts:314:export function buildOmniRouteOpenCodeConfig(
@omniroute\opencode-provider\src\index.ts:359:export function mergeIntoExistingConfig(
@omniroute\opencode-provider\src\index.ts:387:export const OMNIROUTE_MCP_DEFAULT_SCOPES = [
@omniroute\opencode-provider\src\index.ts:397:export type OmniRouteMCPScope = (typeof OMNIROUTE_MCP_DEFAULT_SCOPES)[number] | string;
@omniroute\opencode-provider\src\index.ts:399:export interface OmniRouteMCPOptions {
@omniroute\opencode-provider\src\index.ts:424:export interface OpenCodeMCPServerEntry {
@omniroute\opencode-provider\src\index.ts:444:export function createOmniRouteMCPEntry(options: OmniRouteMCPOptions): OpenCodeMCPServerEntry {
@omniroute\opencode-provider\src\index.ts:502:export interface OmniRouteLiveModel {
@omniroute\opencode-provider\src\index.ts:535:export async function fetchLiveModels(
@omniroute\opencode-provider\src\index.ts:597:export type OmniRouteCompressionOverride =
@omniroute\opencode-provider\src\index.ts:619:export interface OmniRouteCombo {
@omniroute\opencode-provider\src\index.ts:641:export async function listCombos(
@omniroute\opencode-provider\src\index.ts:685:export interface OmniRouteComboConfigOptions {
@omniroute\opencode-provider\src\index.ts:725:export function createOmniRouteComboConfig(
@omniroute\opencode-provider\src\index.ts:757:export interface OmniRouteRoleOverrides {
@omniroute\opencode-provider\src\index.ts:765:export interface OmniRouteAgentRole extends OmniRouteRoleOverrides {
@omniroute\opencode-provider\src\index.ts:775:export interface OmniRouteAgentBlockOptions {
@omniroute\opencode-provider\src\index.ts:781:export interface OpenCodeAgentEntry extends OmniRouteRoleOverrides {
@omniroute\opencode-provider\src\index.ts:835:export function createOmniRouteAgentBlock(
@omniroute\opencode-provider\src\index.ts:855:export interface OmniRouteMode extends OmniRouteAgentRole {}
@omniroute\opencode-provider\src\index.ts:862:export interface OmniRouteModesBlockOptions {
@omniroute\opencode-provider\src\index.ts:872:export interface OpenCodeModeEntry extends OpenCodeAgentEntry {}
@omniroute\opencode-provider\src\index.ts:896:export function createOmniRouteModesBlock(
src\store\themeStore.ts:60:export const COLOR_THEMES: Record<string, string> = {
src\store\notificationStore.ts:47:export const useNotificationStore = create<NotificationStore>((set, get) => ({
open-sse\utils\cursorAgentProtobuf\wire.ts:10:export const WT_VARINT = 0;
open-sse\utils\cursorAgentProtobuf\wire.ts:11:export const WT_LEN = 2;
open-sse\utils\cursorAgentProtobuf\wire.ts:15:export function encodeVarint(value: number | bigint): Buffer {
open-sse\utils\cursorAgentProtobuf\wire.ts:26:export function encodeTag(fieldNumber: number, wireType: number): Buffer {
open-sse\utils\cursorAgentProtobuf\wire.ts:30:export function encodeBytes(fieldNumber: number, value: Buffer | Uint8Array): Buffer {
open-sse\utils\cursorAgentProtobuf\wire.ts:35:export function encodeString(fieldNumber: number, value: string): Buffer {
open-sse\utils\cursorAgentProtobuf\wire.ts:39:export function encodeMessage(fieldNumber: number, parts: Buffer[]): Buffer {
open-sse\utils\cursorAgentProtobuf\wire.ts:44:export function encodeUInt32Field(fieldNumber: number, value: number): Buffer {
open-sse\utils\cursorAgentProtobuf\wire.ts:48:export function encodeBoolField(fieldNumber: number, value: boolean): Buffer {
open-sse\utils\cursorAgentProtobuf\wire.ts:52:export function encodeDoubleField(fieldNumber: number, value: number): Buffer {
open-sse\utils\cursorAgentProtobuf\wire.ts:61:export function decodeVarint(buf: Buffer, offset: number): [bigint, number] {
open-sse\utils\cursorAgentProtobuf\wire.ts:74:export type Field =
open-sse\utils\cursorAgentProtobuf\wire.ts:89:export function checkedLen(len: bigint, pos: number, buf: Buffer): number {
open-sse\utils\cursorAgentProtobuf\wire.ts:98:export function decodeFields(buf: Buffer): Field[] {
open-sse\utils\cursorAgentProtobuf\wire.ts:127:export function findField(fields: Field[], fieldNumber: number): Field | undefined {
open-sse\utils\cursorAgentProtobuf\wire.ts:131:export function decodeStringField(buf: Buffer, fieldNumber: number): string {
open-sse\utils\cursorAgentProtobuf\wire.ts:138:export function decodeVarintField(buf: Buffer, fieldNumber: number): number {
bin\cli\runtime\trayRuntime.ts:15:export const SYSTRAY_PACKAGE = "systray2";
bin\cli\runtime\trayRuntime.ts:16:export const SYSTRAY_VERSION = "2.1.4";
bin\cli\runtime\trayRuntime.ts:19:export function resolveSystrayBinName(platform: NodeJS.Platform): string | null {
bin\cli\runtime\trayRuntime.ts:25:export interface ChmodResult {
bin\cli\runtime\trayRuntime.ts:34:export function chmodSystrayBinAt(runtimeRoot: string, platform: NodeJS.Platform): ChmodResult {
bin\cli\runtime\trayRuntime.ts:47:export async function loadSystray(): Promise<(new (...args: unknown[]) => unknown) | null> {
open-sse\utils\cursorAgentCliVersion.ts:18:export const CURSOR_AGENT_CLI_VERSION = "2026.07.08-0c04a8a";
open-sse\utils\cursorAgentCliVersion.ts:26:export function isCursorAgentCliVersionId(value: string): boolean {
open-sse\utils\cursorAgentCliVersion.ts:30:export function formatCursorAgentClientVersion(id: string): string {
open-sse\utils\cursorAgentCliVersion.ts:35:export function extractVersionIdFromResolvedPath(resolvedPath: string): string | null {
open-sse\utils\cursorAgentCliVersion.ts:43:export function newestVersionInDir(versionsDir: string): string | null {
open-sse\utils\cursorAgentCliVersion.ts:84:export function detectCursorAgentCliVersionFromFs(home: string = homedir()): string | null {
open-sse\utils\cursorAgentCliVersion.ts:96:export function getCursorAgentCliVersion(): string {
open-sse\utils\cursorAgentCliVersion.ts:121:export function resetCursorAgentCliVersionCache(): void {
src\sse\utils\logger.ts:11:export function debug(tag: string, message: string, data?: unknown) {
src\sse\utils\logger.ts:15:export function info(tag: string, message: string, data?: unknown) {
src\sse\utils\logger.ts:19:export function warn(tag: string, message: string, data?: unknown) {
src\sse\utils\logger.ts:23:export function error(tag: string, message: string, data?: unknown) {
src\sse\utils\logger.ts:27:export function request(method: string, path: string, extra?: unknown) {
open-sse\utils\cors.ts:9:export const CORS_HEADERS: Record<string, string> = {
src\sse\utils\backpressure.ts:17:export type CapacityResult = CapacityOk | CapacityExceeded;
src\sse\utils\backpressure.ts:25:export function evalCapacity(active: number, cap: number): CapacityResult {
src\sse\utils\backpressure.ts:65:export function checkConnectionCapacity(): CapacityResult {
open-sse\utils\composerToolCalls.ts:58:export interface ComposerToolCall {
open-sse\utils\composerToolCalls.ts:67:export interface ParseComposerResult {
open-sse\utils\composerToolCalls.ts:72:export interface StreamingState {
open-sse\utils\composerToolCalls.ts:77:export interface FeedChunkResult {
open-sse\utils\composerToolCalls.ts:85:export function hasComposerToolCalls(text: string): boolean {
open-sse\utils\composerToolCalls.ts:190:export function parseComposerToolCalls(text: string): ParseComposerResult {
open-sse\utils\composerToolCalls.ts:243:export function createStreamingState(): StreamingState {
open-sse\utils\composerToolCalls.ts:250:export function feedStreamingChunk(state: StreamingState, accumulated: string): FeedChunkResult {
open-sse\utils\comfyuiClient.ts:34:export async function submitComfyWorkflow(baseUrl: string, workflow: object): Promise<string> {
open-sse\utils\comfyuiClient.ts:58:export async function pollComfyResult(
open-sse\utils\comfyuiClient.ts:86:export async function fetchComfyOutput(
open-sse\utils\comfyuiClient.ts:109:export function extractComfyOutputFiles(
open-sse\utils\clinepassEnvelope.ts:5:export interface ClinepassEnvelopeError {
open-sse\utils\clinepassEnvelope.ts:10:export interface ClinepassEnvelopeResult {
open-sse\utils\clinepassEnvelope.ts:25:export function unwrapClinepassEnvelope(
open-sse\utils\claudeCodeMetaRequests.ts:31:export function extractCommandPrefix(command: string): string {
open-sse\utils\claudeCodeMetaRequests.ts:55:export function extractFilepathsFromCommand(command: string, _output = ""): string[] {
bin\cli\tray\trayWin.ts:8:export interface WinTrayEvent {
bin\cli\tray\trayWin.ts:14:export interface WinTrayOptions {
bin\cli\tray\trayWin.ts:20:export interface WinTrayHandle {
bin\cli\tray\trayWin.ts:26:export function initWindowsTray(opts: WinTrayOptions): WinTrayHandle | null {
@omniroute\opencode-plugin\src\naming.ts:16:export const PROVIDER_TAG_SEPARATOR = " - ";
@omniroute\opencode-plugin\src\naming.ts:26:export type AutoVariant =
@omniroute\opencode-plugin\src\naming.ts:34:export const AUTO_VARIANTS: AutoVariant[] = [
@omniroute\opencode-plugin\src\naming.ts:43:export const AUTO_VARIANT_DESCRIPTIONS: Record<
@omniroute\opencode-plugin\src\naming.ts:58:export type FreeModelFreeType =
@omniroute\opencode-plugin\src\naming.ts:85:export function shortProviderLabel(
@omniroute\opencode-plugin\src\naming.ts:119:export function normaliseFreeLabel(name: string): string {
@omniroute\opencode-plugin\src\naming.ts:151:export function formatFreeBudget(params: {
@omniroute\opencode-plugin\src\naming.ts:185:export function formatAutoComboName(
@omniroute\opencode-plugin\src\naming.ts:203:export function autoComboModelId(variant: AutoVariant | undefined): string {
@omniroute\opencode-plugin\src\naming.ts:209:export interface ModelDisplayNameParams {
@omniroute\opencode-plugin\src\naming.ts:249:export function buildModelDisplayName(params: ModelDisplayNameParams): string {
open-sse\utils\cacheControlPolicy.ts:18:export type CacheControlMode = "auto" | "always" | "never";
open-sse\utils\cacheControlPolicy.ts:23:export interface CacheControlSettings {
open-sse\utils\cacheControlPolicy.ts:30:export interface CacheControlMetrics {
open-sse\utils\cacheControlPolicy.ts:131:export function providerHonorsOpenAIFormatCacheControl(
open-sse\utils\cacheControlPolicy.ts:141:export function isClaudeCodeClient(userAgent: string | null | undefined): boolean {
open-sse\utils\cacheControlPolicy.ts:160:export function providerSupportsCaching(
open-sse\utils\cacheControlPolicy.ts:174:export function isDeterministicStrategy(
open-sse\utils\cacheControlPolicy.ts:191:export function shouldPreserveCacheControl({
open-sse\utils\cacheControlPolicy.ts:237:export function trackCacheMetrics({
open-sse\utils\cacheControlPolicy.ts:331:export function updateCacheTokenMetrics({
bin\cli\tray\tray.ts:9:export interface MenuItem {
bin\cli\tray\tray.ts:14:export interface TrayOptions {
bin\cli\tray\tray.ts:20:export interface TrayInstance {
bin\cli\tray\tray.ts:30:export function getIconPath(): string {
bin\cli\tray\tray.ts:41:export function getIconBase64(): string {
bin\cli\tray\tray.ts:53:export function isTraySupported(): boolean {
bin\cli\tray\tray.ts:60:export function buildMenuItems(args: { port: number; autostartEnabled: boolean }): MenuItem[] {
bin\cli\tray\tray.ts:76:export async function initTray(options: TrayOptions): Promise<TrayInstance | null> {
@omniroute\opencode-plugin\src\logger.ts:9:export type LogLevel = "error" | "warn" | "info" | "debug";
@omniroute\opencode-plugin\src\logger.ts:26:export function setLogLevel(level: LogLevel): void {
@omniroute\opencode-plugin\src\logger.ts:30:export function getLogLevel(): LogLevel {
@omniroute\opencode-plugin\src\logger.ts:39:export const logger = {
open-sse\utils\bypassHandler.ts:22:export function handleBypassRequest(body, model, userAgent = "") {
bin\cli\tray\autostart.ts:6:export async function enableAutoStart(): Promise<boolean> {
bin\cli\tray\autostart.ts:10:export async function disableAutoStart(): Promise<boolean> {
bin\cli\tray\autostart.ts:14:export async function isAutoStartEnabled(): Promise<boolean> {
open-sse\utils\awsSigV4.ts:3:export interface AwsSigV4Credentials {
open-sse\utils\awsSigV4.ts:9:export interface AwsSigV4Request {
open-sse\utils\awsSigV4.ts:80:export function signAwsRequest({
@omniroute\opencode-plugin\src\index.ts:200:export type OmniRoutePluginOptions = z.infer<typeof optionsSchema>;
@omniroute\opencode-plugin\src\index.ts:202:export const OMNIROUTE_PROVIDER_KEY = "omniroute" as const;
@omniroute\opencode-plugin\src\index.ts:205:export const PLUGIN_VERSION: string =
@omniroute\opencode-plugin\src\index.ts:209:export const PLUGIN_GIT_HASH: string =
@omniroute\opencode-plugin\src\index.ts:212:export const DEFAULT_MODEL_CACHE_TTL_MS = 300_000 as const;
@omniroute\opencode-plugin\src\index.ts:239:export function resolveOmniRoutePluginOptions(
@omniroute\opencode-plugin\src\index.ts:315:export function parseOmniRoutePluginOptions(opts: unknown): OmniRoutePluginOptions {
@omniroute\opencode-plugin\src\index.ts:351:export const DEFAULT_ANTHROPIC_PREFIXES = ["cc", "claude", "anthropic", "kiro", "kr"];
@omniroute\opencode-plugin\src\index.ts:359:export function ensureV1Suffix(url: string): string {
@omniroute\opencode-plugin\src\index.ts:379:export function resolveApiBlock(
@omniroute\opencode-plugin\src\index.ts:425:export function createOmniRouteAuthHook(opts?: OmniRoutePluginOptions): AuthHook {
@omniroute\opencode-plugin\src\index.ts:519:export const OmniRoutePlugin: Plugin = async (_input, options) => {
@omniroute\opencode-plugin\src\index.ts:585:export interface OmniRouteRawModelEntry {
@omniroute\opencode-plugin\src\index.ts:624:export type OmniRouteModelsFetcher = (
@omniroute\opencode-plugin\src\index.ts:637:export const defaultOmniRouteModelsFetcher: OmniRouteModelsFetcher = async (
@omniroute\opencode-plugin\src\index.ts:740:export function mapRawModelToModelV2(
@omniroute\opencode-plugin\src\index.ts:834:export interface OmniRouteRawComboMemberRef {
@omniroute\opencode-plugin\src\index.ts:847:export interface OmniRouteRawCombo {
@omniroute\opencode-plugin\src\index.ts:865:export type OmniRouteCombosFetcher = (
@omniroute\opencode-plugin\src\index.ts:889:export const defaultOmniRouteCombosFetcher: OmniRouteCombosFetcher = async (
@omniroute\opencode-plugin\src\index.ts:977:export function mapComboToModelV2(
@omniroute\opencode-plugin\src\index.ts:1082:export interface OmniRouteRawAutoCombo {
@omniroute\opencode-plugin\src\index.ts:1114:export type OmniRouteAutoCombosFetcher = (
@omniroute\opencode-plugin\src\index.ts:1126:export const defaultOmniRouteAutoCombosFetcher: OmniRouteAutoCombosFetcher = async (
@omniroute\opencode-plugin\src\index.ts:1201:export function mapAutoComboToStaticEntry(
@omniroute\opencode-plugin\src\index.ts:1247:export interface OmniRouteEnrichmentEntry {
@omniroute\opencode-plugin\src\index.ts:1288:export type OmniRouteEnrichmentMap = Map<string, OmniRouteEnrichmentEntry>;
@omniroute\opencode-plugin\src\index.ts:1290:export type OmniRouteEnrichmentFetcher = (
@omniroute\opencode-plugin\src\index.ts:1317:export const defaultOmniRouteEnrichmentFetcher: OmniRouteEnrichmentFetcher = async (
@omniroute\opencode-plugin\src\index.ts:1618:export const PROVIDER_TAG_SEPARATOR = _PROVIDER_TAG_SEPARATOR;
@omniroute\opencode-plugin\src\index.ts:1621:export function shortProviderLabel(
@omniroute\opencode-plugin\src\index.ts:1652:export function applyProviderTag(
@omniroute\opencode-plugin\src\index.ts:1684:export function buildCanonicalToAliasMap(
@omniroute\opencode-plugin\src\index.ts:1716:export function lookupEnrichment(
scripts\i18n\validate_translation.py:46:def get_target_lang() -> str:
scripts\i18n\validate_translation.py:71:def print_header(msg: str) -> None:
scripts\i18n\validate_translation.py:77:def print_success(msg: str) -> None:
scripts\i18n\validate_translation.py:81:def print_warning(msg: str) -> None:
scripts\i18n\validate_translation.py:85:def print_error(msg: str) -> None:
scripts\i18n\validate_translation.py:89:def load_json(path: Path) -> Dict:
scripts\i18n\validate_translation.py:99:def get_all_keys(obj: Any, prefix: str = "") -> Set[str]:
scripts\i18n\validate_translation.py:119:def find_missing_keys(source: Dict, trans: Dict) -> Set[str]:
scripts\i18n\validate_translation.py:126:def find_extra_keys(source: Dict, trans: Dict) -> Set[str]:
scripts\i18n\validate_translation.py:133:def get_value_by_path(obj: Dict, path: str) -> Any:
scripts\i18n\validate_translation.py:152:def find_untranslated(source: Dict, trans: Dict) -> Set[str]:
scripts\i18n\validate_translation.py:171:def find_placeholder_issues(source: Dict, trans: Dict) -> List[Tuple[str, str, str]]:
scripts\i18n\validate_translation.py:207:def compare_category(
scripts\i18n\validate_translation.py:224:def get_translation_file() -> Path:
scripts\i18n\validate_translation.py:230:def generate_report():
scripts\i18n\validate_translation.py:318:def quick_check() -> int:
scripts\i18n\validate_translation.py:346:def show_diff(category: str) -> int:
scripts\i18n\validate_translation.py:386:def export_csv(output_file: str) -> int:
scripts\i18n\validate_translation.py:420:def export_markdown(output_file: str) -> int:
scripts\i18n\validate_translation.py:494:def usage():
scripts\i18n\validate_translation.py:524:def fix_missing_keys() -> int:
scripts\i18n\validate_translation.py:533:    def get_all_keys(obj, prefix=''):
scripts\i18n\validate_translation.py:581:def main():
scripts\i18n\check_translations.py:19:def get_namespaces_in_code(src_dir='src'):
scripts\i18n\check_translations.py:35:def get_keys_in_json(json_path):
scripts\i18n\check_translations.py:42:    def traverse(obj, prefix=''):
scripts\i18n\check_translations.py:57:def check_translations(src_dir='src', en_json_path='src/i18n/messages/en.json', verbose=False):
scripts\i18n\check_translations.py:90:    def is_likely_file_path(key: str) -> bool:
scripts\i18n\check_translations.py:136:def main():
scripts\i18n\i18n_autotranslate.py:37:def get_language_name(lang_code):
scripts\i18n\i18n_autotranslate.py:51:def translate_block(text, target_language, api_url, api_key, model):
scripts\i18n\i18n_autotranslate.py:95:def process_file(file_path, target_language, api_url, api_key, model):
scripts\i18n\i18n_autotranslate.py:133:def main():
```

## Current state (from PROJECT_CONTEXT.md)

## 2. Current Sprint Goal

Core integration (fusion, combos, compression, dotfiles, cc-switch) is COMPLETE
and verified live. Session 3 is mid-`/project-sync`: thinned `AGENTS.md`/`CLAUDE.md`,
migrated deep docs to `docs/architecture/AGENT_GUIDELINES.md`, but **broke
`memories/graph-snapshot.md`** while trying to regenerate it (see Pitfalls) —
this must be fixed before /project-sync can be reported as done.
- Free fusion mode (6-panel + Gemini 3.1 Pro judge), full 6/6 panel verified live
- Per-key model pinning (OpenRouter keys), tiered compression, prod auto-start
- Dotfiles integration (bash + PowerShell helpers, Codex profiles, global loaders)
- cc-switch profiles installed (OmniRoute Coding, Opus, Fusion for Claude; Coding + Fusion for Codex)
- OmniRoute key set cleaned to 3 keys
- Antigravity priority reordered: contdeclash3→1, apollomakesit→2, ionutstefan2014→3 (last/most-protected)
- `routing-coding`/`routing-opus`/`routing-fast` rebuilt to try `antigravity/claude-sonnet-5` (works despite not being officially listed) before falling back

## 4. Known Pitfalls

- **Live data dir is `%APPDATA%\omniroute`** — NOT `~/.omniroute`. DB inspect and API calls go here.
- **Combo model steps**: schema is `{kind:"model", model:"provider/model", connectionId?, weight}`. Legacy `{modelStr}` silently dropped by `normalizeComboRecord`.
- **Old ad-hoc seed scripts** contain MOCK credentials — never rerun. Idempotent reconfig: `scripts/ad-hoc/apply-fable5-config.mjs` (needs `OMNIROUTE_ADMIN_KEY`).
- **/api/mcp/stream** needs manage-scope key even from loopback — the `dotfiles-mcp` key handles this.
- **PowerShell denies** tool calls through Bash — use cmd/wmic/taskkill/netstat equivalents.
- **Nous model name in response** is `stepfun/step-3.7-flash:free` (no `nous-research/` prefix) — response.model is the upstream name, not the OmniRoute model slug.
- **qwen/qwen3-coder:free hits 429 often** — fusion degrades gracefully (3-of-6 quorum), but worth noting.
- **cc-switch DB backup** lives at `~/.cc-switch/backups/cc-switch.db.bak-fable5-<ts>` before our edits.
- **`tllm/*`, `aug/*`, `oc/*` free "Claude" providers are broken live** (403 Forbidden / exec-not-found / 401 unsupported) — do not route to them. `antigravity/claude-sonnet-5` DOES work despite not being officially listed for Antigravity.
- **`graphify` has no top-level `-o` flag** and no-subcommand invocation just prints help text — piping that into a file corrupts it (see Pitfall below). Real usage: `graphify extract <path> [--backend ... --model ...]`.
- **`graphify extract .` semantic-LLM pass can time out** over a local combo backend (`routing-coding`) on a large repo — AST-only phase (7007 files) completed in well under a minute; the LLM chunking/synthesis phase is what times out and can emit "invalid JSON, skipping chunk" warnings. Consider `--no-cluster` or a longer timeout, or accept AST-only.
- **⚠️ `memories/graph-snapshot.md` is currently CORRUPTED** (contains `graphify` usage/help text, not a real snapshot) — introduced 2026-07-16 while regenerating it. Must restore from git history or properly regenerate before trusting section 5 below.

## 8. Open Tasks

- [x] All fusion-free / routing-* combos live and verified
- [x] Per-key pinning confirmed in call_logs (nvidia, cohere, poolside, tencent, nous all 200)
- [x] cc-switch profiles installed for Claude (3) and Codex (2)
- [x] PowerShell companion installed to `$PROFILE` 
- [x] API keys cleaned: 3 keys remain (inference, admin, mcp)
- [x] Dotfiles tree committed via `dotfiles-sync` (commit `acdf456`), incl. omni-explain/omni-fix macros
- [x] Antigravity priority reordered (ionutstefan2014 last); routing-coding/opus/fast rebuilt with antigravity/claude-sonnet-5 first
- [ ] **`/project-sync` IN PROGRESS, NOT COMPLETE** — loaders thinned, docs migrated, `.github/copilot-instructions.md` deleted, but `memories/graph-snapshot.md` got corrupted mid-fix (see Pitfalls) and Phase 4 (Report) was never presented to Apollo
- [ ] **Fix `memories/graph-snapshot.md`** — restore from git history (2026-07-14 Antigravity version) or properly regenerate via `graphify extract .`
- [ ] **Verify `memories/code-index.md`** — a `code-index` run this session was backgrounded (task id `bi75l7hr9`) and later reported "stopped, no completion record"; unclear if it succeeded or if the older 05:38 version is what's still on disk
- [ ] **Verify `docs/architecture/AGENT_GUIDELINES.md`** for truncation — it was created via a blind `head -n 297`/`tail -n +337` bash split of the old `CLAUDE.md`, never read back afterward
- [ ] **Decide OmniRoute-repo commit strategy** — AGENTS.md/CLAUDE.md rewrite, new docs file, and copilot-instructions.md deletion are uncommitted local changes in a fork of `diegosouzapw/OmniRoute`; confirm with Apollo whether/where to commit (not upstream/main, per the fork workflow note that used to live in the old CLAUDE.md — now in `docs/architecture/AGENT_GUIDELINES.md`)
- [ ] The earlier claim that `.windsurfrules`/`code-index.md` were "missing" was **wrong** — `new-project-init` reported them as already existing. Don't repeat that claim.
- [ ] qwen/qwen3-coder:free key hits 429 frequently — consider rotating or removing from panel if Nous proves reliable
- [ ] Gitleaks warning during `dotfiles-sync` ("present but failed to run, exit 126, committed WITHOUT a secret scan") — diagnose why gitleaks isn't executable on this box

