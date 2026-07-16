# Code Index

**Generated:** 2026-07-15 04:38 UTC  
**Commit:** 7ee5bbc64  
**Regenerate:** `code-index /e/Github Repos/OmniRoute` (rerun after structural changes)

> Structural map only — read the actual file before editing. Pair with
> `memories/graph-snapshot.md` for cross-module dependencies.

## Python (3 files)

```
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
scripts\i18n\i18n_autotranslate.py:37:def get_language_name(lang_code):
scripts\i18n\i18n_autotranslate.py:51:def translate_block(text, target_language, api_url, api_key, model):
scripts\i18n\i18n_autotranslate.py:95:def process_file(file_path, target_language, api_url, api_key, model):
scripts\i18n\i18n_autotranslate.py:133:def main():
scripts\i18n\check_translations.py:19:def get_namespaces_in_code(src_dir='src'):
scripts\i18n\check_translations.py:35:def get_keys_in_json(json_path):
scripts\i18n\check_translations.py:42:    def traverse(obj, prefix=''):
scripts\i18n\check_translations.py:57:def check_translations(src_dir='src', en_json_path='src/i18n/messages/en.json', verbose=False):
scripts\i18n\check_translations.py:90:    def is_likely_file_path(key: str) -> bool:
scripts\i18n\check_translations.py:136:def main():
```

## TypeScript (6616 files)

```
@omniroute\opencode-provider\tests\index.test.ts:205:  const omniroute = (result.provider as Record<string, unknown>).omniroute as { name: string };
@omniroute\opencode-provider\tests\index.test.ts:282:function startMockServer(
@omniroute\opencode-provider\tests\index.test.ts:406:      typeof ctx === "number" && ctx > 0,
@omniroute\opencode-provider\src\index.ts:69:export interface ModelCapabilities {
@omniroute\opencode-provider\src\index.ts:125:export interface OmniRouteProviderOptions {
@omniroute\opencode-provider\src\index.ts:161:export interface OpenCodeModelEntry {
@omniroute\opencode-provider\src\index.ts:182:export interface OpenCodeProviderEntry {
@omniroute\opencode-provider\src\index.ts:196:export interface OpenCodeConfigDocument {
@omniroute\opencode-provider\src\index.ts:207:function requireNonEmpty(value: unknown, field: string): string {
@omniroute\opencode-provider\src\index.ts:222:export function normalizeBaseURL(rawBaseURL: string): string {
@omniroute\opencode-provider\src\index.ts:243:export function createOmniRouteProvider(options: OmniRouteProviderOptions): OpenCodeProviderEntry {
@omniroute\opencode-provider\src\index.ts:258:      typeof raw === "object" && raw !== null && "id" in raw && typeof (raw as any).id === "string"
@omniroute\opencode-provider\src\index.ts:269:      typeof merged.label === "string" && merged.label.trim()
@omniroute\opencode-provider\src\index.ts:282:      typeof raw === "object" && raw !== null
@omniroute\opencode-provider\src\index.ts:290:      typeof rawContextLength === "string" ? parseInt(rawContextLength, 10) : rawContextLength;
@omniroute\opencode-provider\src\index.ts:314:export function buildOmniRouteOpenCodeConfig(
@omniroute\opencode-provider\src\index.ts:359:export function mergeIntoExistingConfig(
@omniroute\opencode-provider\src\index.ts:371:    typeof existing.provider === "object" && existing.provider !== null
@omniroute\opencode-provider\src\index.ts:397:export type OmniRouteMCPScope = (typeof OMNIROUTE_MCP_DEFAULT_SCOPES)[number] | string;
@omniroute\opencode-provider\src\index.ts:399:export interface OmniRouteMCPOptions {
@omniroute\opencode-provider\src\index.ts:424:export interface OpenCodeMCPServerEntry {
@omniroute\opencode-provider\src\index.ts:444:export function createOmniRouteMCPEntry(options: OmniRouteMCPOptions): OpenCodeMCPServerEntry {
@omniroute\opencode-provider\src\index.ts:470:async function fetchJSON<T>(url: string, apiKey: string, timeoutMs: number): Promise<T> {
@omniroute\opencode-provider\src\index.ts:502:export interface OmniRouteLiveModel {
@omniroute\opencode-provider\src\index.ts:535:export async function fetchLiveModels(
@omniroute\opencode-provider\src\index.ts:557:      typeof r.id === "string"
@omniroute\opencode-provider\src\index.ts:568:      typeof r.name === "string"
@omniroute\opencode-provider\src\index.ts:581:      typeof r.context_length === "number" && r.context_length > 0
@omniroute\opencode-provider\src\index.ts:597:export type OmniRouteCompressionOverride =
@omniroute\opencode-provider\src\index.ts:619:export interface OmniRouteCombo {
@omniroute\opencode-provider\src\index.ts:641:export async function listCombos(
@omniroute\opencode-provider\src\index.ts:685:export interface OmniRouteComboConfigOptions {
@omniroute\opencode-provider\src\index.ts:725:export function createOmniRouteComboConfig(
@omniroute\opencode-provider\src\index.ts:757:export interface OmniRouteRoleOverrides {
@omniroute\opencode-provider\src\index.ts:765:export interface OmniRouteAgentRole extends OmniRouteRoleOverrides {
@omniroute\opencode-provider\src\index.ts:775:export interface OmniRouteAgentBlockOptions {
@omniroute\opencode-provider\src\index.ts:781:export interface OpenCodeAgentEntry extends OmniRouteRoleOverrides {
@omniroute\opencode-provider\src\index.ts:790:function buildAgentEntry(role: OmniRouteAgentRole): OpenCodeAgentEntry | undefined {
@omniroute\opencode-provider\src\index.ts:835:export function createOmniRouteAgentBlock(
@omniroute\opencode-provider\src\index.ts:855:export interface OmniRouteMode extends OmniRouteAgentRole {}
@omniroute\opencode-provider\src\index.ts:862:export interface OmniRouteModesBlockOptions {
@omniroute\opencode-provider\src\index.ts:872:export interface OpenCodeModeEntry extends OpenCodeAgentEntry {}
@omniroute\opencode-provider\src\index.ts:896:export function createOmniRouteModesBlock(
electron\types.d.ts:11:export interface AppInfo {
electron\types.d.ts:19:export interface ServerStatus {
electron\types.d.ts:24:export interface ElectronAPI {
electron\types.d.ts:46:  interface Window {
src\types\sqljs.d.ts:2:  export interface SqlJsStatement {
src\types\sqljs.d.ts:9:  export interface SqlJsResult {
src\types\sqljs.d.ts:14:  export interface SqlJsDatabase {
src\types\sqljs.d.ts:23:  export interface SqlJsStatic {
src\types\sqljs.d.ts:27:  export interface SqlJsInitOptions {
src\types\provider.ts:1:export interface ModelCooldownErrorPayload {
src\types\provider.ts:4:    type: "rate_limit_error";
src\types\index.ts:8:export type { ModelCooldownErrorPayload } from "./provider";
src\types\index.ts:9:export type { DatabaseSettings } from "./databaseSettings";
src\types\global.d.ts:9:  interface ProcessEnv {
src\types\global.d.ts:37:  export function machineIdSync(original?: boolean): string;
src\types\global.d.ts:38:  export function machineId(original?: boolean): Promise<string>;
src\types\global.d.ts:42:  export function socksDispatcher(
src\types\global.d.ts:53:  export function textSync(text: string, options?: Record<string, unknown>): string;
src\types\global.d.ts:57:  interface GradientFunction {
src\types\global.d.ts:73:  interface Animation {
src\types\global.d.ts:90:  interface ChalkInstance {
src\types\global.d.ts:116:  export class ZipFile {
@omniroute\opencode-plugin\tests\usable-combo.test.ts:19:function buildUsable(opts: { aliases?: string[]; canonicals?: string[]; known?: string[] }): {
@omniroute\opencode-plugin\tests\usable-combo.test.ts:33:function combo(models: OmniRouteRawCombo["models"]): OmniRouteRawCombo {
src\types\databaseSettings.ts:6:export interface DatabaseSettings {
@omniroute\opencode-plugin\tests\scaffold.test.ts:12:    typeof OmniRoutePlugin,
@omniroute\opencode-plugin\tests\provider.test.ts:21:  type OmniRouteRawModelEntry,
@omniroute\opencode-plugin\tests\provider.test.ts:22:  type OmniRouteModelsFetcher,
@omniroute\opencode-plugin\tests\provider.test.ts:58:function stubFetcher(payload: OmniRouteRawModelEntry[]): OmniRouteModelsFetcher & {
@omniroute\opencode-plugin\tests\provider.test.ts:73:const apiAuth = (key: string, baseURL?: string): unknown =>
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
@omniroute\opencode-plugin\tests\provider-id-routing.test.ts:38:function splitProviderFromDispatchedModel(modelStr: string): string {
@omniroute\opencode-plugin\tests\provider-id-routing.test.ts:43:const apiAuth = (key: string) => ({ type: "api" as const, key });
open-sse\utils\bypassHandler.ts:22:export function handleBypassRequest(body, model, userAgent = "") {
open-sse\utils\bypassHandler.ts:28:  const getText = (content) => {
open-sse\utils\bypassHandler.ts:97:function createOpenAIResponse(model) {
open-sse\utils\bypassHandler.ts:129:function createNonStreamingResponse(sourceFormat, model) {
open-sse\utils\bypassHandler.ts:181:function createStreamingResponse(sourceFormat, model) {
open-sse\utils\bypassHandler.ts:228:function mergeChunksToResponse(chunks, sourceFormat) {
open-sse\utils\bypassHandler.ts:262:function createOpenAIStreamingChunks(completeResponse) {
@omniroute\opencode-plugin\tests\options-schema.test.ts:93:    const msg = (err as Error).message;
open-sse\utils\awsSigV4.ts:3:export interface AwsSigV4Credentials {
open-sse\utils\awsSigV4.ts:9:export interface AwsSigV4Request {
open-sse\utils\awsSigV4.ts:20:function sha256Hex(value: string | Uint8Array) {
open-sse\utils\awsSigV4.ts:24:function hmac(key: string | Buffer, value: string) {
open-sse\utils\awsSigV4.ts:28:function hmacHex(key: string | Buffer, value: string) {
open-sse\utils\awsSigV4.ts:32:function awsEncode(value: string) {
open-sse\utils\awsSigV4.ts:39:function canonicalUri(pathname: string) {
open-sse\utils\awsSigV4.ts:47:function canonicalQuery(searchParams: URLSearchParams) {
open-sse\utils\awsSigV4.ts:56:function amzDateParts(now: Date) {
open-sse\utils\awsSigV4.ts:64:function normalizeHeaders(headers: Record<string, string>) {
open-sse\utils\awsSigV4.ts:73:function signingKey(secretAccessKey: string, dateStamp: string, region: string, service: string) {
open-sse\utils\awsSigV4.ts:80:export function signAwsRequest({
open-sse\utils\anthropicHost.ts:12:export function isOfficialAnthropicBaseUrl(baseUrl: string): boolean {
@omniroute\opencode-plugin\tests\multi-instance.test.ts:111:  const getAuthA = async () => ({ type: "api", key: "sk-prod" }) as never;
@omniroute\opencode-plugin\tests\multi-instance.test.ts:112:  const getAuthB = async () => ({ type: "api", key: "sk-preprod" }) as never;
@omniroute\opencode-plugin\tests\multi-instance.test.ts:114:  const rA = (await a.auth!.loader!(getAuthA, {} as never)) as Record<string, unknown>;
@omniroute\opencode-plugin\tests\multi-instance.test.ts:115:  const rB = (await b.auth!.loader!(getAuthB, {} as never)) as Record<string, unknown>;
open-sse\utils\aiSdkCompat.ts:5:export type StreamDefaultMode = "legacy" | "json";
open-sse\utils\aiSdkCompat.ts:7:export interface ResolveStreamFlagOptions {
open-sse\utils\aiSdkCompat.ts:19:function normalizeResolveStreamFlagOptions(optionsOrUserAgent?: unknown): ResolveStreamFlagOptions {
open-sse\utils\aiSdkCompat.ts:22:    typeof optionsOrUserAgent === "object" &&
open-sse\utils\aiSdkCompat.ts:30:export function normalizeStreamDefaultMode(value: unknown): StreamDefaultMode {
open-sse\utils\aiSdkCompat.ts:37:export function clientWantsJsonResponse(acceptHeader: unknown): boolean {
open-sse\utils\aiSdkCompat.ts:52:export function acceptHeaderForcesStream(acceptHeader: unknown, bodyStream: unknown): boolean {
open-sse\utils\aiSdkCompat.ts:75:export function resolveStreamFlag(
open-sse\utils\aiSdkCompat.ts:96:    typeof acceptHeader === "string" && /text\/event-stream/i.test(acceptHeader);
open-sse\utils\aiSdkCompat.ts:138:export function isKnownJsonOnlyClient(userAgent: unknown): boolean {
open-sse\utils\aiSdkCompat.ts:150:export function resolveExplicitStreamAlias(body: unknown): boolean | undefined {
open-sse\utils\aiSdkCompat.ts:166:export function hasExplicitNoStreamParam(body: unknown): boolean {
open-sse\utils\aiSdkCompat.ts:174:export function stripMarkdownCodeFence(text: unknown): unknown {
src\store\themeStore.ts:7:interface ThemeState {
src\store\themeStore.ts:71:function applyTheme(theme: string) {
src\store\themeStore.ts:85:function applyColorTheme(colorTheme: string, customColor: string) {
src\store\themeStore.ts:99:function normalizeHexColor(color: string) {
src\store\themeStore.ts:100:  const value = (color || "").trim();
src\store\themeStore.ts:106:function shadeHexColor(hex: string, percent: number) {
src\store\themeStore.ts:112:  const shade = (channel: number) => {
src\store\themeStore.ts:119:  const toHex = (channel: number) => channel.toString(16).padStart(2, "0");
@omniroute\opencode-plugin\tests\gemini-sanitize.test.ts:30:type FetchCall = { input: Parameters<typeof fetch>[0]; init?: RequestInit };
@omniroute\opencode-plugin\tests\gemini-sanitize.test.ts:32:function recorder(response: Response = new Response("ok")): {
@omniroute\opencode-plugin\tests\gemini-sanitize.test.ts:37:  const fn = (async (input: any, init?: any) => {
@omniroute\opencode-plugin\tests\gemini-sanitize.test.ts:44:function bodyAsRecord(init: RequestInit | undefined): Record<string, unknown> {
@omniroute\opencode-plugin\tests\gemini-sanitize.test.ts:55:function chatCompletionsWithDollarSchema(): Record<string, unknown> {
@omniroute\opencode-plugin\tests\gemini-sanitize.test.ts:60:        type: "function",
@omniroute\opencode-plugin\tests\gemini-sanitize.test.ts:61:        function: {
@omniroute\opencode-plugin\tests\gemini-sanitize.test.ts:65:            type: "object",
@omniroute\opencode-plugin\tests\gemini-sanitize.test.ts:78:function responsesApiWithRef(): Record<string, unknown> {
@omniroute\opencode-plugin\tests\gemini-sanitize.test.ts:83:        type: "function",
@omniroute\opencode-plugin\tests\gemini-sanitize.test.ts:86:          type: "object",
@omniroute\opencode-plugin\tests\gemini-sanitize.test.ts:97:function nestedPropertiesPayload(): Record<string, unknown> {
@omniroute\opencode-plugin\tests\gemini-sanitize.test.ts:102:        type: "function",
@omniroute\opencode-plugin\tests\gemini-sanitize.test.ts:103:        function: {
@omniroute\opencode-plugin\tests\gemini-sanitize.test.ts:106:            type: "object",
@omniroute\opencode-plugin\tests\gemini-sanitize.test.ts:109:                type: "object",
@omniroute\opencode-plugin\tests\gemini-sanitize.test.ts:113:                    type: "object",
@omniroute\opencode-plugin\tests\gemini-sanitize.test.ts:148:  const params = (out.tools as Array<{ function: { parameters: Record<string, unknown> } }>)[0]!
@omniroute\opencode-plugin\tests\gemini-sanitize.test.ts:160:  const params = (out.tools as Array<{ function: { parameters: Record<string, unknown> } }>)[0]!
@omniroute\opencode-plugin\tests\gemini-sanitize.test.ts:162:  const outer = (params.properties as Record<string, Record<string, unknown>>).outer!;
@omniroute\opencode-plugin\tests\gemini-sanitize.test.ts:163:  const inner = (outer.properties as Record<string, Record<string, unknown>>).inner!;
@omniroute\opencode-plugin\tests\gemini-sanitize.test.ts:174:  const inputSchema = (out.tools as Array<{ input_schema: Record<string, unknown> }>)[0]!
@omniroute\opencode-plugin\tests\gemini-sanitize.test.ts:252:  const params = (
@omniroute\opencode-plugin\tests\gemini-sanitize.test.ts:266:        type: "function",
@omniroute\opencode-plugin\tests\gemini-sanitize.test.ts:267:        function: {
@omniroute\opencode-plugin\tests\gemini-sanitize.test.ts:298:  const schema = (forwarded.tools as Array<{ input_schema: Record<string, unknown> }>)[0]!
@omniroute\opencode-plugin\tests\gemini-sanitize.test.ts:313:  const params = (
@omniroute\opencode-plugin\tests\gemini-sanitize.test.ts:402:    const params = (
open-sse\utils\agentGoalPolicy.ts:1:type EnvSource = Record<string, string | undefined>;
open-sse\utils\agentGoalPolicy.ts:2:type HeaderLike = Headers | Record<string, string | string[] | undefined> | null | undefined;
open-sse\utils\agentGoalPolicy.ts:4:export type AgentGoalPolicy = {
open-sse\utils\agentGoalPolicy.ts:16:function readHeader(headers: HeaderLike, name: string): string | null {
open-sse\utils\agentGoalPolicy.ts:30:function parseBoolean(value: string | undefined | null, fallback: boolean): boolean {
open-sse\utils\agentGoalPolicy.ts:38:function readPositiveMs(env: EnvSource, name: string, fallback: number): number {
open-sse\utils\agentGoalPolicy.ts:45:function hasGoalCommandText(value: string): boolean {
open-sse\utils\agentGoalPolicy.ts:50:export function isAgentGoalRequestBody(body: unknown): boolean {
open-sse\utils\agentGoalPolicy.ts:54:  const visit = (value: unknown, depth: number): boolean => {
open-sse\utils\agentGoalPolicy.ts:78:export function resolveAgentGoalPolicy(
src\store\notificationStore.ts:16:type NotificationType = "success" | "error" | "warning" | "info";
src\store\notificationStore.ts:18:interface Notification {
src\store\notificationStore.ts:20:  type: NotificationType;
src\store\notificationStore.ts:29:interface NotificationStore {
src\store\notificationStore.ts:32:    type?: NotificationType;
src\store\notificationStore.ts:54:      type: notification.type || "info",
open-sse\types.d.ts:13:export interface ProviderCredentials {
open-sse\types.d.ts:32:export interface ModelInfo {
open-sse\types.d.ts:43:export interface ExecutorResult {
open-sse\types.d.ts:58:export interface ChatCoreParams {
open-sse\types.d.ts:83:export interface Logger {
open-sse\types.d.ts:90:export interface TaggedLogger {
open-sse\types.d.ts:99:export interface ProviderConfig {
open-sse\types.d.ts:120:export interface TranslationState {
open-sse\types.d.ts:135:export interface UsageData {
@omniroute\opencode-plugin\tests\fetch-interceptor.test.ts:18:type FetchCall = { input: Parameters<typeof fetch>[0]; init?: RequestInit };
@omniroute\opencode-plugin\tests\fetch-interceptor.test.ts:20:function installFetchRecorder(response: Response = new Response("ok")) {
@omniroute\opencode-plugin\tests\fetch-interceptor.test.ts:27:  const restore = () => {
@omniroute\opencode-plugin\tests\fetch-interceptor.test.ts:225:    typeof (result as { fetch?: unknown }).fetch,
@omniroute\opencode-plugin\tests\fetch-interceptor.test.ts:261:    const wiredFetch = (result as { fetch: typeof fetch }).fetch;
src\store\emailPrivacyStore.ts:6:interface EmailPrivacyState {
@omniroute\opencode-plugin\tests\features.test.ts:46:  type OmniRouteEnrichmentMap,
@omniroute\opencode-plugin\tests\features.test.ts:47:  type OmniRouteCompressionCombo,
@omniroute\opencode-plugin\tests\features.test.ts:48:  type OmniRouteRawModelEntry,
@omniroute\opencode-plugin\tests\features.test.ts:115:const baseModel = () => ({
@omniroute\opencode-plugin\tests\features.test.ts:359:const apiAuth = (key: string) => ({ type: "api" as const, key });
@omniroute\opencode-plugin\tests\features.test.ts:480:const stubAuthJson = (apiKey: string) => async () => ({
@omniroute\opencode-plugin\tests\features.test.ts:762:function makeEnrichmentMap(
@omniroute\opencode-plugin\tests\disk-snapshot-perms.test.ts:18:  type OmniRouteFetchCacheEntry,
@omniroute\opencode-plugin\tests\disk-snapshot-perms.test.ts:21:function makeEntry(): Omit<OmniRouteFetchCacheEntry, "expiresAt"> {
bin\cli\tray\trayWin.ts:8:export interface WinTrayEvent {
bin\cli\tray\trayWin.ts:9:  type: "click" | "ready" | "error";
bin\cli\tray\trayWin.ts:14:export interface WinTrayOptions {
bin\cli\tray\trayWin.ts:20:export interface WinTrayHandle {
bin\cli\tray\trayWin.ts:26:export function initWindowsTray(opts: WinTrayOptions): WinTrayHandle | null {
bin\cli\tray\trayWin.ts:70:  function send(cmd: object): void {
bin\cli\tray\tray.ts:9:export interface MenuItem {
bin\cli\tray\tray.ts:14:export interface TrayOptions {
bin\cli\tray\tray.ts:20:export interface TrayInstance {
bin\cli\tray\tray.ts:30:export function getIconPath(): string {
bin\cli\tray\tray.ts:41:export function getIconBase64(): string {
bin\cli\tray\tray.ts:53:export function isTraySupported(): boolean {
bin\cli\tray\tray.ts:60:export function buildMenuItems(args: { port: number; autostartEnabled: boolean }): MenuItem[] {
bin\cli\tray\tray.ts:76:export async function initTray(options: TrayOptions): Promise<TrayInstance | null> {
bin\cli\tray\tray.ts:82:async function initWindowsTrayInstance(options: TrayOptions): Promise<TrayInstance | null> {
bin\cli\tray\tray.ts:118:async function initUnixTray(options: TrayOptions): Promise<TrayInstance | null> {
bin\cli\tray\tray.ts:153:          type: "update-item",
bin\cli\tray\tray.ts:173:          type: "update-item",
@omniroute\opencode-plugin\tests\config-shim.test.ts:36:  type OmniRouteCombosFetcher,
@omniroute\opencode-plugin\tests\config-shim.test.ts:37:  type OmniRouteEnrichmentEntry,
@omniroute\opencode-plugin\tests\config-shim.test.ts:38:  type OmniRouteEnrichmentFetcher,
@omniroute\opencode-plugin\tests\config-shim.test.ts:39:  type OmniRouteEnrichmentMap,
@omniroute\opencode-plugin\tests\config-shim.test.ts:40:  type OmniRouteFetchCache,
@omniroute\opencode-plugin\tests\config-shim.test.ts:41:  type OmniRouteModelsFetcher,
@omniroute\opencode-plugin\tests\config-shim.test.ts:42:  type OmniRouteProviderConnection,
@omniroute\opencode-plugin\tests\config-shim.test.ts:43:  type OmniRouteProvidersFetcher,
@omniroute\opencode-plugin\tests\config-shim.test.ts:44:  type OmniRouteRawCombo,
@omniroute\opencode-plugin\tests\config-shim.test.ts:45:  type OmniRouteRawModelEntry,
@omniroute\opencode-plugin\tests\config-shim.test.ts:46:  type OmniRouteReadAuthJson,
@omniroute\opencode-plugin\tests\config-shim.test.ts:47:  type OmniRouteStaticProviderEntry,
@omniroute\opencode-plugin\tests\config-shim.test.ts:92:function stubReadAuthJson(
@omniroute\opencode-plugin\tests\config-shim.test.ts:103:function throwingReadAuthJson(): OmniRouteReadAuthJson & { callCount: () => number } {
@omniroute\opencode-plugin\tests\config-shim.test.ts:112:function stubModelsFetcher(
@omniroute\opencode-plugin\tests\config-shim.test.ts:125:function stubCombosFetcher(
@omniroute\opencode-plugin\tests\config-shim.test.ts:138:function throwingModelsFetcher(): OmniRouteModelsFetcher & { callCount: () => number } {
@omniroute\opencode-plugin\tests\config-shim.test.ts:147:function throwingCombosFetcher(): OmniRouteCombosFetcher & { callCount: () => number } {
@omniroute\opencode-plugin\tests\config-shim.test.ts:156:function stubEnrichmentFetcher(payload: OmniRouteEnrichmentMap): OmniRouteEnrichmentFetcher & {
@omniroute\opencode-plugin\tests\config-shim.test.ts:170:function throwingEnrichmentFetcher(): OmniRouteEnrichmentFetcher & { callCount: () => number } {
@omniroute\opencode-plugin\tests\config-shim.test.ts:179:interface WarnCapture {
@omniroute\opencode-plugin\tests\config-shim.test.ts:184:function captureWarn(): WarnCapture {
@omniroute\opencode-plugin\tests\config-shim.test.ts:194:function makeInput(initialProvider: Record<string, unknown> = {}): Config {
@omniroute\opencode-plugin\tests\config-shim.test.ts:219:  const provider = (input as { provider: Record<string, OmniRouteStaticProviderEntry> }).provider;
@omniroute\opencode-plugin\tests\config-shim.test.ts:283:  const provider = (input as { provider: Record<string, OmniRouteStaticProviderEntry> }).provider;
@omniroute\opencode-plugin\tests\config-shim.test.ts:306:  const entry = (input as { provider: Record<string, OmniRouteStaticProviderEntry> }).provider[
@omniroute\opencode-plugin\tests\config-shim.test.ts:398:  const provider = (input as { provider: Record<string, unknown> }).provider;
@omniroute\opencode-plugin\tests\config-shim.test.ts:430:  const entry = (input as { provider: Record<string, OmniRouteStaticProviderEntry> }).provider[
@omniroute\opencode-plugin\tests\config-shim.test.ts:468:  const entry = (input as { provider: Record<string, OmniRouteStaticProviderEntry> }).provider[
@omniroute\opencode-plugin\tests\config-shim.test.ts:504:  const entry = (input as { provider: Record<string, OmniRouteStaticProviderEntry> }).provider[
@omniroute\opencode-plugin\tests\config-shim.test.ts:526:  const entry = (input as { provider: Record<string, OmniRouteStaticProviderEntry> }).provider[
@omniroute\opencode-plugin\tests\config-shim.test.ts:563:      type: "api",
@omniroute\opencode-plugin\tests\config-shim.test.ts:568:      type: "api",
@omniroute\opencode-plugin\tests\config-shim.test.ts:590:  const provider = (input as { provider: Record<string, OmniRouteStaticProviderEntry> }).provider;
@omniroute\opencode-plugin\tests\config-shim.test.ts:935:  const provider = (input as { provider?: Record<string, unknown> }).provider;
@omniroute\opencode-plugin\tests\config-shim.test.ts:966:  const entry = (input as { provider: Record<string, OmniRouteStaticProviderEntry> }).provider[
@omniroute\opencode-plugin\tests\config-shim.test.ts:997:  const entry = (input as { provider: Record<string, OmniRouteStaticProviderEntry> }).provider[
@omniroute\opencode-plugin\tests\config-shim.test.ts:1025:  const entry = (input as { provider: Record<string, OmniRouteStaticProviderEntry> }).provider[
@omniroute\opencode-plugin\tests\config-shim.test.ts:1041:function stubProvidersFetcher(payload: OmniRouteProviderConnection[]): OmniRouteProvidersFetcher & {
@omniroute\opencode-plugin\tests\config-shim.test.ts:1052:function throwingProvidersFetcher(): OmniRouteProvidersFetcher & { callCount: () => number } {
@omniroute\opencode-plugin\tests\config-shim.test.ts:1096:  const entry = (input as { provider: Record<string, OmniRouteStaticProviderEntry> }).provider[
@omniroute\opencode-plugin\tests\config-shim.test.ts:1146:  const entry = (input as { provider: Record<string, OmniRouteStaticProviderEntry> }).provider[
@omniroute\opencode-plugin\tests\config-shim.test.ts:1178:  const entry = (input as { provider: Record<string, OmniRouteStaticProviderEntry> }).provider[
@omniroute\opencode-plugin\tests\config-shim.test.ts:1228:  const entry = (input as { provider: Record<string, OmniRouteStaticProviderEntry> }).provider[
@omniroute\opencode-plugin\tests\config-shim.test.ts:1281:  const entry = (input as { provider: Record<string, OmniRouteStaticProviderEntry> }).provider[
@omniroute\opencode-plugin\tests\config-shim.test.ts:1330:  const entry = (input as { provider: Record<string, OmniRouteStaticProviderEntry> }).provider[
@omniroute\opencode-plugin\tests\config-shim.test.ts:1363:  const entry = (input as { provider: Record<string, OmniRouteStaticProviderEntry> }).provider[
@omniroute\opencode-plugin\tests\config-shim.test.ts:1396:  const entry = (input as { provider: Record<string, OmniRouteStaticProviderEntry> }).provider[
@omniroute\opencode-plugin\tests\config-shim.test.ts:1423:  const entry = (input as { provider: Record<string, OmniRouteStaticProviderEntry> }).provider[
@omniroute\opencode-plugin\tests\config-shim.test.ts:1450:  const entryA = (inputA as { provider: Record<string, OmniRouteStaticProviderEntry> }).provider[
@omniroute\opencode-plugin\tests\config-shim.test.ts:1461:  const entryB = (inputB as { provider: Record<string, OmniRouteStaticProviderEntry> }).provider[
bin\cli\tray\autostart.ts:6:export async function enableAutoStart(): Promise<boolean> {
bin\cli\tray\autostart.ts:10:export async function disableAutoStart(): Promise<boolean> {
bin\cli\tray\autostart.ts:14:export async function isAutoStartEnabled(): Promise<boolean> {
@omniroute\opencode-plugin\tests\combos.test.ts:25:  type OmniRouteCombosFetcher,
@omniroute\opencode-plugin\tests\combos.test.ts:26:  type OmniRouteModelsFetcher,
@omniroute\opencode-plugin\tests\combos.test.ts:27:  type OmniRouteRawCombo,
@omniroute\opencode-plugin\tests\combos.test.ts:28:  type OmniRouteRawModelEntry,
@omniroute\opencode-plugin\tests\combos.test.ts:90:function stubModelsFetcher(
@omniroute\opencode-plugin\tests\combos.test.ts:101:function stubCombosFetcher(
@omniroute\opencode-plugin\tests\combos.test.ts:117:function failingCombosFetcher(
@omniroute\opencode-plugin\tests\combos.test.ts:128:const apiAuth = (key: string): unknown => ({ type: "api", key });
@omniroute\opencode-plugin\tests\combos.test.ts:133:async function withWarnCapture<T>(
@omniroute\opencode-plugin\tests\auto-combo-context.test.ts:49:    typeof entry.limit?.context === "number" && entry.limit.context > 0,
@omniroute\opencode-plugin\tests\auto-combo-context.test.ts:53:    typeof entry.limit?.output === "number" && entry.limit.output > 0,
@omniroute\opencode-plugin\tests\auto-combo-context.test.ts:70:    typeof entry.limit?.context === "number" && entry.limit.context > 0,
@omniroute\opencode-plugin\tests\auth.test.ts:50:    typeof (p as { message: string }).message === "string" &&
@omniroute\opencode-plugin\tests\auth.test.ts:79:    typeof (result as { fetch?: unknown }).fetch,
@omniroute\opencode-plugin\tests\auth.test.ts:114:    typeof (result as { fetch?: unknown }).fetch,
@omniroute\opencode-plugin\tests\auth.test.ts:133:        type: "oauth",
src\sse\utils\logger.ts:11:export function debug(tag: string, message: string, data?: unknown) {
src\sse\utils\logger.ts:15:export function info(tag: string, message: string, data?: unknown) {
src\sse\utils\logger.ts:19:export function warn(tag: string, message: string, data?: unknown) {
src\sse\utils\logger.ts:23:export function error(tag: string, message: string, data?: unknown) {
src\sse\utils\logger.ts:27:export function request(method: string, path: string, extra?: unknown) {
src\sse\utils\logger.ts:32:function spreadData(data: unknown): Record<string, unknown> {
open-sse\translator\webTools.ts:9:export interface OpenAIToolCall {
open-sse\translator\webTools.ts:11:  type: "function";
open-sse\translator\webTools.ts:12:  function: { name: string; arguments: string };
open-sse\translator\webTools.ts:15:interface OpenAIToolDef {
open-sse\translator\webTools.ts:16:  type?: string;
open-sse\translator\webTools.ts:17:  function?: {
open-sse\translator\webTools.ts:30:interface ToolParseCandidate {
open-sse\translator\webTools.ts:37:export interface RequestedToolName {
open-sse\translator\webTools.ts:42:function toRecord(value: unknown): Record<string, unknown> | null {
open-sse\translator\webTools.ts:48:export function getRequestedToolNames(tools: unknown): RequestedToolName[] {
open-sse\translator\webTools.ts:63:function normalizeToolName(name: string): string {
open-sse\translator\webTools.ts:67:function levenshteinDistance(a: string, b: string): number {
open-sse\translator\webTools.ts:86:function scoreToolName(emitted: string, requested: RequestedToolName): number {
open-sse\translator\webTools.ts:105:export function resolveRequestedToolName(
open-sse\translator\webTools.ts:129:function stripCodeFence(value: string): string {
open-sse\translator\webTools.ts:137:function convertSingleQuotedStrings(value: string): string {
open-sse\translator\webTools.ts:178:function replacePythonLiterals(value: string): string {
open-sse\translator\webTools.ts:184:  const flushToken = () => {
open-sse\translator\webTools.ts:227:function normalizeLooseJson(value: string): string {
open-sse\translator\webTools.ts:233:export function parseLooseJsonObject(raw: string): Record<string, unknown> | null {
open-sse\translator\webTools.ts:245:function findBareJsonCandidates(text: string): ToolParseCandidate[] {
open-sse\translator\webTools.ts:302:function rangesOverlap(
open-sse\translator\webTools.ts:309:export function stripRanges(text: string, ranges: Array<{ start: number; end: number }>): string {
open-sse\translator\webTools.ts:331:export function toArgumentsString(value: unknown): string {
open-sse\translator\webTools.ts:349:export function serializeToolsToPrompt(tools: unknown): string {
open-sse\translator\webTools.ts:390:export function parseToolCallsFromText(
open-sse\translator\webTools.ts:398:    typeof text !== "string" ||
open-sse\translator\webTools.ts:460:      type: "function",
open-sse\translator\webTools.ts:461:      function: { name, arguments: args },
open-sse\translator\webTools.ts:476:interface ToolPrepResult {
open-sse\translator\webTools.ts:488:export function prepareToolMessages(
open-sse\translator\webTools.ts:504:interface ToolCompletionResult {
open-sse\translator\webTools.ts:516:export function buildToolAwareResult(
src\sse\utils\backpressure.ts:15:type CapacityOk = { shouldReject: false };
src\sse\utils\backpressure.ts:16:type CapacityExceeded = { shouldReject: true; response: Response };
src\sse\utils\backpressure.ts:17:export type CapacityResult = CapacityOk | CapacityExceeded;
src\sse\utils\backpressure.ts:25:export function evalCapacity(active: number, cap: number): CapacityResult {
src\sse\utils\backpressure.ts:36:          type: "rate_limit",
src\sse\utils\backpressure.ts:54:function readCap(): number {
src\sse\utils\backpressure.ts:65:export function checkConnectionCapacity(): CapacityResult {
@omniroute\opencode-plugin\src\naming.ts:26:export type AutoVariant =
@omniroute\opencode-plugin\src\naming.ts:58:export type FreeModelFreeType =
@omniroute\opencode-plugin\src\naming.ts:72:function titleCaseAlias(alias: string): string {
@omniroute\opencode-plugin\src\naming.ts:85:export function shortProviderLabel(
@omniroute\opencode-plugin\src\naming.ts:92:    typeof enrichment.providerDisplayName === "string"
@omniroute\opencode-plugin\src\naming.ts:97:    typeof enrichment.providerAlias === "string"
@omniroute\opencode-plugin\src\naming.ts:119:export function normaliseFreeLabel(name: string): string {
@omniroute\opencode-plugin\src\naming.ts:134:function fmtTokens(n: number): string {
@omniroute\opencode-plugin\src\naming.ts:151:export function formatFreeBudget(params: {
@omniroute\opencode-plugin\src\naming.ts:185:export function formatAutoComboName(
@omniroute\opencode-plugin\src\naming.ts:193:    typeof candidateCount === "number" && candidateCount > 0
@omniroute\opencode-plugin\src\naming.ts:203:export function autoComboModelId(variant: AutoVariant | undefined): string {
@omniroute\opencode-plugin\src\naming.ts:209:export interface ModelDisplayNameParams {
@omniroute\opencode-plugin\src\naming.ts:249:export function buildModelDisplayName(params: ModelDisplayNameParams): string {
bin\cli\runtime\trayRuntime.ts:19:export function resolveSystrayBinName(platform: NodeJS.Platform): string | null {
bin\cli\runtime\trayRuntime.ts:25:export interface ChmodResult {
bin\cli\runtime\trayRuntime.ts:34:export function chmodSystrayBinAt(runtimeRoot: string, platform: NodeJS.Platform): ChmodResult {
bin\cli\runtime\trayRuntime.ts:47:export async function loadSystray(): Promise<(new (...args: unknown[]) => unknown) | null> {
bin\cli\runtime\trayRuntime.ts:73:function ensureRuntimeDir(): void {
bin\cli\runtime\trayRuntime.ts:81:function isInstalled(): boolean {
bin\cli\runtime\trayRuntime.ts:85:function installSystray(): void {
@omniroute\opencode-plugin\src\logger.ts:9:export type LogLevel = "error" | "warn" | "info" | "debug";
@omniroute\opencode-plugin\src\logger.ts:20:function shouldLog(current: LogLevel, target: LogLevel): boolean {
@omniroute\opencode-plugin\src\logger.ts:26:export function setLogLevel(level: LogLevel): void {
@omniroute\opencode-plugin\src\logger.ts:30:export function getLogLevel(): LogLevel {
@omniroute\opencode-plugin\src\logger.ts:34:function fmt(level: LogLevel, msg: string, tag?: string): string {
@omniroute\opencode-plugin\src\index.ts:67:  type AutoVariant,
@omniroute\opencode-plugin\src\index.ts:70:  type FreeModelFreeType,
@omniroute\opencode-plugin\src\index.ts:200:export type OmniRoutePluginOptions = z.infer<typeof optionsSchema>;
@omniroute\opencode-plugin\src\index.ts:217:function trimTrailingSlashes(value: string): string {
@omniroute\opencode-plugin\src\index.ts:223:function trimTrailingDashes(value: string): string {
@omniroute\opencode-plugin\src\index.ts:228:function trimLeadingDashes(value: string): string {
@omniroute\opencode-plugin\src\index.ts:239:export function resolveOmniRoutePluginOptions(
@omniroute\opencode-plugin\src\index.ts:273:    typeof opts?.modelCacheTtl === "number" && opts.modelCacheTtl > 0
@omniroute\opencode-plugin\src\index.ts:294:function trimLeadingOpencodePrefix(rawProviderId: string): string {
@omniroute\opencode-plugin\src\index.ts:315:export function parseOmniRoutePluginOptions(opts: unknown): OmniRoutePluginOptions {
@omniroute\opencode-plugin\src\index.ts:337:function coercePluginOptions(opts?: PluginOptions): OmniRoutePluginOptions {
@omniroute\opencode-plugin\src\index.ts:359:export function ensureV1Suffix(url: string): string {
@omniroute\opencode-plugin\src\index.ts:379:export function resolveApiBlock(
@omniroute\opencode-plugin\src\index.ts:425:export function createOmniRouteAuthHook(opts?: OmniRoutePluginOptions): AuthHook {
@omniroute\opencode-plugin\src\index.ts:431:  const wantFetchInterceptor = (features ?? {}).fetchInterceptor !== false;
@omniroute\opencode-plugin\src\index.ts:432:  const wantGeminiSanitization = (features ?? {}).geminiSanitization !== false;
@omniroute\opencode-plugin\src\index.ts:433:  const wantDebugLog = (features ?? {}).debugLog === true;
@omniroute\opencode-plugin\src\index.ts:439:        type: "api",
@omniroute\opencode-plugin\src\index.ts:443:            type: "text",
@omniroute\opencode-plugin\src\index.ts:454:        typeof auth === "object" &&
@omniroute\opencode-plugin\src\index.ts:456:        typeof (auth as { key?: unknown }).key === "string" &&
@omniroute\opencode-plugin\src\index.ts:459:        const apiKey = (auth as { key: string }).key;
@omniroute\opencode-plugin\src\index.ts:467:        const authBaseURL = (auth as unknown as { baseURL?: unknown }).baseURL;
@omniroute\opencode-plugin\src\index.ts:585:export interface OmniRouteRawModelEntry {
@omniroute\opencode-plugin\src\index.ts:624:export type OmniRouteModelsFetcher = (
@omniroute\opencode-plugin\src\index.ts:666:    const body = (await res.json()) as unknown;
@omniroute\opencode-plugin\src\index.ts:740:export function mapRawModelToModelV2(
@omniroute\opencode-plugin\src\index.ts:834:export interface OmniRouteRawComboMemberRef {
@omniroute\opencode-plugin\src\index.ts:847:export interface OmniRouteRawCombo {
@omniroute\opencode-plugin\src\index.ts:865:export type OmniRouteCombosFetcher = (
@omniroute\opencode-plugin\src\index.ts:921:    const body = (await res.json()) as unknown;
@omniroute\opencode-plugin\src\index.ts:977:export function mapComboToModelV2(
@omniroute\opencode-plugin\src\index.ts:991:  const modalityAllHave = (sets: Array<Set<string>>, key: string): boolean =>
@omniroute\opencode-plugin\src\index.ts:1036:  const comboApiBlock = (() => {
@omniroute\opencode-plugin\src\index.ts:1082:export interface OmniRouteRawAutoCombo {
@omniroute\opencode-plugin\src\index.ts:1114:export type OmniRouteAutoCombosFetcher = (
@omniroute\opencode-plugin\src\index.ts:1161:    const body = (await res.json()) as unknown;
@omniroute\opencode-plugin\src\index.ts:1201:export function mapAutoComboToStaticEntry(
@omniroute\opencode-plugin\src\index.ts:1207:    typeof autoCombo.context_length === "number" && autoCombo.context_length > 0
@omniroute\opencode-plugin\src\index.ts:1211:    typeof autoCombo.max_output_tokens === "number" && autoCombo.max_output_tokens > 0
@omniroute\opencode-plugin\src\index.ts:1247:export interface OmniRouteEnrichmentEntry {
```

## JavaScript (377 files)

```
next.config.mjs:60:function isNextIntlExtractorDynamicImportWarning(warning) {
next.config.mjs:86:function readTimeoutMs(...values) {
public\sw.js:46:function extractBuildId(url) {
public\sw.js:118:async function navigationFallback(request) {
electron\sqlite-inspection.js:3:function formatLoadError(error) {
electron\sqlite-inspection.js:7:function openBetterSqliteReadOnly(dbPath) {
electron\sqlite-inspection.js:12:function openNodeSqliteReadOnly(dbPath) {
electron\sqlite-inspection.js:17:function openReadOnlySqliteDatabase(dbPath) {
electron\sqlite-inspection.js:35:function hasEncryptedCredentials(dbPath, openDatabase = openReadOnlySqliteDatabase) {
bin\reset-password.mjs:32:function readAllStdin() {
bin\reset-password.mjs:60:async function collectPassword() {
bin\reset-password.mjs:77:    const ask = (question) => new Promise((resolve) => rl.question(question, resolve));
bin\reset-password.mjs:88:async function main() {
electron\processTree.js:21:function killProcessTree(proc, options = {}) {
bin\omniroute.mjs:43:function loadEnvFile() {
bin\omniroute.mjs:47:  const addEnvPath = (envPath) => {
examples\plugins\welcome-banner\index.mjs:17:export function onRequest(ctx) {
examples\plugins\welcome-banner\index.mjs:34:export function onResponse() {
electron\preload.js:18:function installMacDragRegion() {
electron\preload.js:21:  const attach = () => {
electron\preload.js:67:    const syncDragFallback = () => {
electron\preload.js:115:function safeInvoke(channel, ...args) {
electron\preload.js:122:function safeSend(channel, ...args) {
electron\preload.js:129:function safeOn(channel, callback) {
electron\preload.js:131:  const handler = (_event, data) => callback(data);
bin\nodeRuntimeSupport.mjs:15:function formatVersion(version) {
bin\nodeRuntimeSupport.mjs:19:export function parseNodeVersion(version = process.versions.node) {
bin\nodeRuntimeSupport.mjs:36:export function compareNodeVersions(a, b) {
bin\nodeRuntimeSupport.mjs:42:export function getSecureFloorForMajor(major) {
bin\nodeRuntimeSupport.mjs:46:export function getNodeRuntimeSupport(version = process.versions.node) {
bin\nodeRuntimeSupport.mjs:71:export function getNodeRuntimeWarning(version = process.versions.node) {
bin\mcp-server.mjs:18:export function resolveMcpEntry(rootDir = ROOT, existsSyncFn = existsSync) {
bin\mcp-server.mjs:32:function formatSpawnError(exitCode, signal) {
bin\mcp-server.mjs:37:export async function startMcpCli(rootDir = ROOT) {
electron\main.js:70:const getServerUrl = () => `http://localhost:${serverPort}`;
electron\main.js:72:function resolveNodeExecutable(env = process.env) {
electron\main.js:104:function resolveServerNodePath(env = process.env) {
electron\main.js:108:  const addEntry = (entry) => {
electron\main.js:135:function resolveDataDir(overridePath, env = process.env) {
electron\main.js:152:function getPreferredEnvFilePath(env = process.env) {
electron\main.js:171:function sendToRenderer(channel, data) {
electron\main.js:182:async function waitForServer(url, timeoutMs = 180000) {
electron\main.js:198:async function waitForServerExit(proc, timeoutMs = 5000) {
electron\main.js:218:function setupAutoUpdater() {
electron\main.js:265:async function checkForUpdates(silent = false) {
electron\main.js:287:async function downloadUpdate() {
electron\main.js:291:function installUpdate() {
electron\main.js:302:function setupContentSecurityPolicy() {
electron\main.js:344:function createWindow() {
electron\main.js:419:function createTray() {
electron\main.js:493:async function changePort(newPort) {
electron\main.js:522:function startNextServer() {
electron\main.js:549:  function parseEnvFile(filePath) {
electron\main.js:623:  const serverNodeOptions = (() => {
electron\main.js:702:function stopNextServer() {
electron\main.js:713:function enableLinuxDesktopAutostart() {
electron\main.js:744:function disableLinuxDesktopAutostart() {
electron\main.js:765:function isLinuxDesktopAutostartEnabled() {
electron\main.js:779:function setupIpcHandlers() {
electron\loginManager.js:19:function getConfigs() {
electron\loginManager.js:34:class LoginManager extends EventEmitter {
electron\loginManager.js:218:    const poll = () => {
examples\plugins\langfuse\index.mjs:16:async function getClient(config) {
examples\plugins\langfuse\index.mjs:35:function shouldSample(rate) {
examples\plugins\langfuse\index.mjs:41:function truncateBody(body, redact) {
examples\plugins\langfuse\index.mjs:50:export async function onRequest(ctx) {
examples\plugins\langfuse\index.mjs:63:export async function onResponse(ctx) {
examples\plugins\langfuse\index.mjs:113:export async function onError(ctx) {
examples\plugins\langfuse\index.mjs:151:export async function onShutdown() {
examples\plugins\theme-manager\index.mjs:29:function resolveThemeMode(darkMode, header) {
examples\plugins\theme-manager\index.mjs:35:function buildCssVariables(mode, config) {
examples\plugins\theme-manager\index.mjs:44:function varsToCss(vars) {
examples\plugins\theme-manager\index.mjs:53:export function onRequest(ctx) {
examples\plugins\theme-manager\index.mjs:65:export function onResponse(ctx, response) {
examples\plugins\theme-manager\index.mjs:87:export function onInstall(ctx) {
examples\plugins\theme-manager\index.mjs:94:export function onActivate(ctx) {
examples\plugins\theme-manager\index.mjs:101:export function onDeactivate(ctx) {
electron\lib\resolveServerEntry.js:20:function resolveServerEntry(serverDir, existsSyncFn) {
examples\plugins\request-logger\index.mjs:9:function shouldLog(configLevel, messageLevel) {
examples\plugins\request-logger\index.mjs:13:function truncate(str, max) {
examples\plugins\request-logger\index.mjs:18:function formatBody(body, maxLen) {
examples\plugins\request-logger\index.mjs:31:export function onRequest(ctx) {
examples\plugins\request-logger\index.mjs:59:export function onResponse(ctx, response) {
examples\plugins\request-logger\index.mjs:87:export function onError(ctx, error) {
examples\omniroute-cmd-hello\index.mjs:14:export function register(program, ctx) {
bin\cli\api.mjs:24:export function getBaseUrl(opts = {}) {
bin\cli\api.mjs:43:function stripTrailingSlash(value) {
bin\cli\api.mjs:50:function resolveUrl(path, opts) {
bin\cli\api.mjs:55:export async function buildHeaders(opts) {
bin\cli\api.mjs:101:function serializeBody(body, headers) {
bin\cli\api.mjs:111:export function computeBackoff(attempt, retryAfterHeader, defaults = RETRY_DEFAULTS) {
bin\cli\api.mjs:124:export function shouldRetryStatus(status, method, opts = {}) {
bin\cli\api.mjs:134:export function shouldRetryError(err, opts = {}) {
bin\cli\api.mjs:142:export function statusToExitCode(status) {
bin\cli\api.mjs:152:export class ApiError extends Error {
bin\cli\api.mjs:162:async function readResponseBody(res) {
bin\cli\api.mjs:172:function fetchOnce(url, init, timeoutMs) {
bin\cli\api.mjs:180:export async function apiFetch(path, opts = {}) {
bin\cli\api.mjs:224:function enrichResponse(res, opts) {
bin\cli\api.mjs:240:function extractErrorMessage(payload, status) {
bin\cli\api.mjs:250:function normalizeNetworkError(err) {
bin\cli\api.mjs:257:export async function isServerUp(opts = {}) {
bin\cli\encryption.mjs:16:function getEncryptionKey() {
bin\cli\encryption.mjs:28:export function encryptCredential(value) {
bin\cli\encryption.mjs:43:export function decryptCredential(value) {
bin\cli\api-commands\agent-skills.mjs:6:export function register_agent_skills(parent) {
bin\cli\data-dir.mjs:7:function normalizeConfiguredPath(value) {
bin\cli\data-dir.mjs:13:function safeHomeDir() {
bin\cli\data-dir.mjs:21:export function getLegacyDotDataDir(homeDir = safeHomeDir()) {
bin\cli\data-dir.mjs:25:export function getDefaultDataDir() {
bin\cli\data-dir.mjs:50:export function resolveDataDir() {
bin\cli\data-dir.mjs:57:export function resolveStoragePath(dataDir = resolveDataDir()) {
bin\cli\contexts.mjs:7:export function configPath() {
bin\cli\contexts.mjs:11:function defaultConfig() {
bin\cli\contexts.mjs:21:export function loadContexts() {
bin\cli\contexts.mjs:30:export function saveContexts(cfg) {
bin\cli\contexts.mjs:52:export function resolveActiveContext(overrideName) {
bin\cli\commands\a2a.mjs:15:function fmtTs(v) {
bin\cli\commands\a2a.mjs:24:function randomId() {
bin\cli\commands\a2a.mjs:28:async function confirm(q) {
bin\cli\commands\a2a.mjs:45:export function registerA2a(program) {
bin\cli\commands\a2a.mjs:125:        const task = (await taskRes.json()).result ?? (await taskRes.clone().json());
bin\cli\commands\a2a.mjs:256:export async function runA2aStatusCommand(opts = {}) {
bin\cli\commands\a2a.mjs:299:export async function runA2aCardCommand(opts = {}) {
scripts\test\_vpsClient.mjs:39:export function nonce() {
scripts\test\_vpsClient.mjs:46:function authHeaders() {
scripts\test\_vpsClient.mjs:52:async function fetchJson(path, options = {}) {
scripts\test\_vpsClient.mjs:67:export async function health() {
scripts\test\_vpsClient.mjs:80:export async function chat(model, { maxTokens = 16, content } = {}) {
scripts\test\_vpsClient.mjs:106:function sshSqlite(sql) {
scripts\test\_vpsClient.mjs:129:export function createCombo(def) {
scripts\test\_vpsClient.mjs:158:    const slugModel = (model ?? "").toLowerCase().replace(/[^a-z0-9]/g, "-");
scripts\test\_vpsClient.mjs:192:export function deleteCombo(nameOrId) {
scripts\test\_vpsClient.mjs:211:export async function listHealthyProviders(candidates) {
bin\cli\commands\audit.mjs:7:function truncate(v, len = 40) {
bin\cli\commands\audit.mjs:13:function fmtTs(v) {
bin\cli\commands\audit.mjs:22:function maskActor(v) {
bin\cli\commands\audit.mjs:39:function endpointFor(source) {
bin\cli\commands\audit.mjs:43:async function fetchAuditEntries(sources, params) {
bin\cli\commands\audit.mjs:57:function resolveSources(source) {
bin\cli\commands\audit.mjs:62:export async function runAuditTail(opts, cmd) {
bin\cli\commands\audit.mjs:73:    const loop = async () => {
bin\cli\commands\audit.mjs:81:          const newEntries = (data.items ?? data)
bin\cli\commands\audit.mjs:96:export async function runAuditSearch(query, opts, cmd) {
bin\cli\commands\audit.mjs:109:export async function runAuditExport(file, opts, cmd) {
bin\cli\commands\audit.mjs:133:export async function runAuditStats(opts, cmd) {
bin\cli\commands\audit.mjs:147:export async function runAuditGet(id, opts, cmd) {
bin\cli\commands\audit.mjs:160:export function registerAudit(program) {
scripts\test\combo-live-vps.mjs:72:function pass(name, detail = "") {
scripts\test\combo-live-vps.mjs:77:function skip(name, reason) {
scripts\test\combo-live-vps.mjs:82:function fail(name, reason, err = null) {
scripts\test\combo-live-vps.mjs:89:async function runScenario(name, fn) {
scripts\test\combo-live-vps.mjs:103:function splitProviderModel(full) {
scripts\test\combo-live-vps.mjs:116:async function step0CacheProbe(healthy) {
scripts\test\combo-live-vps.mjs:175:async function scenarioPriority(healthy) {
scripts\test\combo-live-vps.mjs:205:async function scenarioRoundRobin(healthy) {
scripts\test\combo-live-vps.mjs:242:async function scenarioWeighted(healthy) {
scripts\test\combo-live-vps.mjs:294:async function scenarioCostOptimized(healthy) {
scripts\test\combo-live-vps.mjs:337:    const servedModel = (r.model ?? "").toLowerCase();
scripts\test\combo-live-vps.mjs:366:async function scenarioFusion(healthy) {
scripts\test\combo-live-vps.mjs:412:async function scenarioAuto() {
scripts\test\combo-live-vps.mjs:472:async function scenarioFailover(healthy) {
scripts\test\combo-live-vps.mjs:551:    const servedModel = (r.model ?? "").toLowerCase();
scripts\test\combo-live-vps.mjs:596:async function main() {
bin\cli\commands\backup.mjs:23:function getBackupDir() {
bin\cli\commands\backup.mjs:34:export function registerBackup(program) {
bin\cli\commands\backup.mjs:95:export function registerRestore(program) {
bin\cli\commands\backup.mjs:107:function matchesGlob(fileName, pattern) {
bin\cli\commands\backup.mjs:129:function shouldExclude(fileName, patterns) {
bin\cli\commands\backup.mjs:134:async function encryptFile(srcPath, destPath, passphrase) {
bin\cli\commands\backup.mjs:159:async function promptPassphrase() {
bin\cli\commands\backup.mjs:170:async function pruneBackups(backupDir, retention) {
bin\cli\commands\backup.mjs:184:export async function runBackupCommand(opts = {}) {
bin\cli\commands\backup.mjs:279:async function _uploadBackupToCloud(backupPath, info) {
bin\cli\commands\backup.mjs:316:async function* createBackupMultipartStream(backupPath, info, boundary) {
bin\cli\commands\backup.mjs:318:  const encode = (value) => encoder.encode(value);
bin\cli\commands\backup.mjs:336:function getSchedulePath() {
bin\cli\commands\backup.mjs:340:export async function runBackupAutoEnableCommand(opts = {}) {
bin\cli\commands\backup.mjs:357:export async function runBackupAutoDisableCommand() {
bin\cli\commands\backup.mjs:369:export async function runBackupAutoStatusCommand() {
bin\cli\commands\backup.mjs:385:export async function runRestoreCommand(backupId, opts = {}) {
scripts\start-ws-server.mjs:27:export function resolvePackageRoot(scriptUrl) {
scripts\start-ws-server.mjs:40:export function buildSidecarSpawn(scriptUrl, env = process.env) {
scripts\start-ws-server.mjs:61:async function main() {
bin\cli\commands\autostart.mjs:4:export function registerAutostart(program) {
bin\cli\commands\chat.mjs:8:function resolveHistoryPath() {
bin\cli\commands\chat.mjs:12:export function registerChat(program) {
bin\cli\commands\chat.mjs:32:export async function runChatCommand(promptArg, opts, cmd) {
bin\cli\commands\chat.mjs:102:async function resolvePrompt(arg, opts) {
bin\cli\commands\chat.mjs:108:function readStdin() {
bin\cli\commands\chat.mjs:117:function extractText(data, isResponses) {
bin\cli\commands\chat.mjs:124:async function streamHandle(response, isResponses) {
bin\cli\commands\chat.mjs:153:function appendHistory(entry) {
bin\cli\commands\cache.mjs:4:export function registerCache(program) {
bin\cli\commands\cache.mjs:29:export async function runCacheStatusCommand(opts = {}) {
bin\cli\commands\cache.mjs:65:export async function runCacheClearCommand(opts = {}) {
bin\cli\commands\batches.mjs:8:function fmtTs(v) {
bin\cli\commands\batches.mjs:13:async function confirm(q) {
bin\cli\commands\batches.mjs:23:function authHeaders(opts) {
bin\cli\commands\batches.mjs:41:async function uploadFile(filePath, purpose) {
bin\cli\commands\batches.mjs:61:async function fetchFile(fileId, globalOpts = {}) {
bin\cli\commands\batches.mjs:72:async function waitBatch(id, opts, timeout = 3600000) {
bin\cli\commands\batches.mjs:94:export function registerBatches(program) {
bin\cli\commands\completion.mjs:10:function cachePath() {
bin\cli\commands\completion.mjs:14:function readCache() {
bin\cli\commands\completion.mjs:26:async function refreshCache(opts = {}) {
bin\cli\commands\completion.mjs:65:function detectShell() {
bin\cli\commands\completion.mjs:72:function installPath(shell) {
bin\cli\commands\completion.mjs:79:function generateZshScript() {
bin\cli\commands\completion.mjs:187:function generateBashScript() {
bin\cli\commands\completion.mjs:241:function generateFishScript() {
bin\cli\commands\completion.mjs:260:function __omniroute_cache_get
bin\cli\commands\completion.mjs:282:export function registerCompletion(program) {
bin\cli\commands\completion.mjs:350:export async function runCompletionCommand(shell) {
scripts\sre\redact-logs.mjs:139:export function redactString(input) {
scripts\sre\redact-logs.mjs:161:export function redact(line) {
scripts\sre\redact-logs.mjs:173:export class RedactTransform extends TransformStream {
scripts\sre\redact-logs.mjs:198:function parseArgs(argv) {
scripts\sre\redact-logs.mjs:218:function printHelp() {
scripts\sre\redact-logs.mjs:232:async function main() {
bin\cli\commands\combo.mjs:44:export function extendComboSuggest(combo) {
bin\cli\commands\combo.mjs:75:      const rows = (Array.isArray(candidates) ? candidates : []).map((c, i) => ({
bin\cli\commands\combo.mjs:98:export function registerCombo(program) {
bin\cli\commands\combo.mjs:150:export async function runComboListCommand(opts = {}) {
bin\cli\commands\combo.mjs:190:        const strategy = (combo.strategy ?? "priority").padEnd(12);
bin\cli\commands\combo.mjs:202:export async function runComboSwitchCommand(name, opts = {}) {
bin\cli\commands\combo.mjs:255:export async function runComboCreateCommand(name, strategy = "priority", opts = {}) {
bin\cli\commands\combo.mjs:299:export async function runComboDeleteCommand(name, opts = {}) {
scripts\sre\oncall-rotation.mjs:56:export function formatInTimezone(date, timezone) {
scripts\sre\oncall-rotation.mjs:69:  const get = (type) => parts.find((p) => p.type === type)?.value ?? "";
scripts\sre\oncall-rotation.mjs:90:export function utcForTimezone(utc, timezone) {
scripts\sre\oncall-rotation.mjs:102:  const get = (type) => parts.find((p) => p.type === type)?.value ?? "";
scripts\sre\oncall-rotation.mjs:137:export function rotationIndex(utcMs, rotation) {
scripts\sre\oncall-rotation.mjs:153:export function shiftFor(utcMs, rotation) {
scripts\sre\oncall-rotation.mjs:160:  const memberIndex = ((shiftIndex % rotation.members.length) + rotation.members.length) % rotation.members.length;
scripts\sre\oncall-rotation.mjs:178:export function shiftsInRange(fromIso, toIso, rotation) {
scripts\sre\oncall-rotation.mjs:212:    const memberIndex = ((i % len) + len) % len;
scripts\sre\oncall-rotation.mjs:226:function loadRotation(path) {
scripts\sre\oncall-rotation.mjs:257:function printHelp() {
scripts\sre\oncall-rotation.mjs:276:function parseCommandArgs(argv) {
scripts\sre\oncall-rotation.mjs:292:function main() {
bin\cli\commands\cloud.mjs:8:function truncate(v, len = 35) {
bin\cli\commands\cloud.mjs:14:function fmtTs(v) {
bin\cli\commands\cloud.mjs:23:function fmtStatus(v) {
bin\cli\commands\cloud.mjs:44:async function confirm(q) {
bin\cli\commands\cloud.mjs:52:function registerTaskCommands(parent, agent) {
bin\cli\commands\cloud.mjs:198:export function registerCloud(program) {
bin\cli\commands\connect.mjs:17:export function normalizeBaseUrl(host, port) {
bin\cli\commands\connect.mjs:33:export function hostLabel(host) {
bin\cli\commands\connect.mjs:39:async function readErrorMessage(res) {
bin\cli\commands\connect.mjs:48:export async function runConnectCommand(host, opts = {}) {
bin\cli\commands\connect.mjs:118:export function registerConnect(program) {
bin\cli\commands\configure.mjs:23:export function profileNameFromModel(modelId) {
bin\cli\commands\configure.mjs:31:function providerOf(entry) {
bin\cli\commands\configure.mjs:37:function contextWindowOf(entry) {
bin\cli\commands\configure.mjs:44:async function fetchModels(globalOpts) {
bin\cli\commands\configure.mjs:61:function buildCodexProfile(modelId, ctx) {
bin\cli\commands\configure.mjs:76:async function configureCodex(modelId, ctxWindow, opts) {
bin\cli\commands\configure.mjs:91:export async function runConfigureCommand(cli, opts = {}, cmd) {
bin\cli\commands\configure.mjs:157:function byId(models, id) {
bin\cli\commands\configure.mjs:165:export function registerConfigure(program) {
bin\cli\commands\config.mjs:9:function ensureBackup(configPath) {
bin\cli\commands\config.mjs:18:async function runConfigListCommand(opts = {}) {
bin\cli\commands\config.mjs:40:async function runConfigGetCommand(toolId, opts = {}) {
bin\cli\commands\config.mjs:67:async function runConfigSetCommand(toolId, opts = {}) {
bin\cli\commands\config.mjs:120:async function runConfigValidateCommand(toolId, opts = {}) {
bin\cli\commands\config.mjs:145:function loadI18nLocales() {
bin\cli\commands\config.mjs:158:function getCliEnvPath() {
bin\cli\commands\config.mjs:162:function upsertEnvLine(envPath, key, value) {
bin\cli\commands\config.mjs:181:export async function runConfigLangGetCommand(opts = {}) {
bin\cli\commands\config.mjs:195:export async function runConfigLangSetCommand(code, opts = {}) {
bin\cli\commands\config.mjs:220:export async function runConfigLangListCommand(opts = {}) {
bin\cli\commands\config.mjs:245:export function registerConfig(program) {
bin\cli\utils\storageKeyProvision.mjs:24:export function shouldProvisionStorageKey(argv) {
bin\cli\commands\compression.mjs:11:function normalizeEngine(name) {
bin\cli\commands\compression.mjs:17:async function restCompressionStatus() {
bin\cli\commands\compression.mjs:34:async function restCompressionConfigure(config) {
bin\cli\commands\compression.mjs:48:async function restSetEngine(name) {
bin\cli\commands\compression.mjs:61:async function restListCombos() {
bin\cli\commands\compression.mjs:71:async function restComboStats(period) {
bin\cli\commands\compression.mjs:80:async function mcpCall(name, args, restFallback) {
bin\cli\commands\compression.mjs:95:async function confirm(q) {
bin\cli\commands\compression.mjs:103:export async function runCompressionStatus(opts, cmd) {
bin\cli\commands\compression.mjs:108:export async function runCompressionConfigure(opts, cmd) {
bin\cli\commands\compression.mjs:125:export async function runCompressionEngineSet(name, opts, cmd) {
bin\cli\commands\compression.mjs:137:export async function runCompressionPreview(opts, cmd) {
bin\cli\commands\compression.mjs:153:export function registerCompression(program) {
scripts\skills\generate-agent-skills.mjs:37:function hasFlag(flag) {
scripts\skills\generate-agent-skills.mjs:41:function getFlagValue(flag) {
scripts\skills\generate-agent-skills.mjs:56:function printTable(report) {
scripts\skills\generate-agent-skills.mjs:101:async function main() {
bin\cli\api-commands\usage.mjs:6:export function register_usage(parent) {
bin\cli\utils\pid.mjs:7:function getServicePidPath(service) {
bin\cli\utils\pid.mjs:11:export function writePidFile(service, pid) {
bin\cli\utils\pid.mjs:22:export function readPidFile(service) {
bin\cli\utils\pid.mjs:33:export function cleanupPidFile(service) {
bin\cli\utils\pid.mjs:39:export function killAllSubprocesses() {
bin\cli\utils\pid.mjs:50:export function isPidRunning(pid) {
bin\cli\utils\pid.mjs:60:export function sleep(ms) {
bin\cli\utils\pid.mjs:74:export async function waitForServer(port, timeout = 60000) {
bin\cli\utils\pid.mjs:101:async function pollHealthOnce(port) {
bin\cli\utils\pid.mjs:114:async function isPortListening(port) {
bin\cli\utils\pid.mjs:118:    const finish = (ok) => {
bin\cli\commands\env.mjs:25:export function registerEnv(program) {
bin\cli\commands\env.mjs:53:export async function runEnvShowCommand(opts = {}) {
bin\cli\commands\env.mjs:83:export async function runEnvGetCommand(key) {
bin\cli\commands\env.mjs:92:export async function runEnvSetCommand(key, value) {
bin\cli\api-commands\translator.mjs:6:export function register_translator(parent) {
bin\cli\utils\environment.mjs:3:export function detectRestrictedEnvironment() {
bin\cli\utils\environment.mjs:46:export function getEnvBanner() {
bin\cli\api-commands\traffic-inspector.mjs:6:export function register_traffic_inspector(parent) {
bin\cli\commands\doctor.mjs:16:function ok(name, message, details = {}) {
bin\cli\commands\doctor.mjs:20:function warn(name, message, details = {}) {
bin\cli\commands\doctor.mjs:24:function fail(name, message, details = {}) {
bin\cli\commands\doctor.mjs:28:function parsePort(value, fallback) {
bin\cli\commands\doctor.mjs:33:function parseConfiguredPort(value) {
bin\cli\commands\doctor.mjs:42:function formatBytes(bytes) {
bin\cli\commands\doctor.mjs:47:function findEnvFileCandidates(dataDir) {
bin\cli\commands\doctor.mjs:55:function checkConfig(dataDir) {
bin\cli\commands\doctor.mjs:82:function resolveMigrationsDir(rootDir) {
bin\cli\commands\doctor.mjs:94:function readMigrationFiles(migrationsDir) {
bin\cli\commands\doctor.mjs:106:async function checkDatabase(dbPath, rootDir) {
bin\cli\commands\doctor.mjs:147:function deriveStorageKey() {
bin\cli\commands\doctor.mjs:153:function decryptCredentialSample(value, key) {
bin\cli\commands\doctor.mjs:169:async function checkStorageEncryption(dbPath) {
bin\cli\commands\doctor.mjs:221:function checkPort(port, label) {
bin\cli\commands\doctor.mjs:248:async function checkPorts() {
bin\cli\commands\doctor.mjs:270:async function checkNodeRuntime(rootDir) {
bin\cli\commands\doctor.mjs:291:async function checkNativeBinary(rootDir) {
bin\cli\commands\doctor.mjs:326:function checkMemory() {
bin\cli\commands\doctor.mjs:355:async function fetchWithTimeout(url) {
bin\cli\commands\doctor.mjs:365:function formatHostForUrl(host) {
bin\cli\commands\doctor.mjs:369:function resolveLivenessUrl(options = {}) {
bin\cli\commands\doctor.mjs:383:async function probeUrl(url) {
bin\cli\commands\doctor.mjs:392:async function checkServerLiveness(options = {}) {
bin\cli\commands\doctor.mjs:440:export async function collectDoctorChecks(context = {}, options = {}) {
bin\cli\commands\doctor.mjs:481:function printCheck(check) {
bin\cli\commands\doctor.mjs:488:export function registerDoctor(program) {
bin\cli\commands\doctor.mjs:502:export async function runDoctorCommand(opts = {}, context = {}) {
bin\cli\commands\doctor.mjs:503:  const isJson = (opts.output ?? "table") === "json";
bin\cli\utils\cliToken.mjs:8:export async function getCliToken() {
bin\cli\api-commands\telemetry.mjs:6:export function register_telemetry(parent) {
bin\cli\commands\dashboard.mjs:4:export function registerDashboard(program) {
bin\cli\commands\dashboard.mjs:26:export async function runDashboardCommand(opts = {}) {
bin\cli\commands\dashboard.mjs:47:function openFallback(url) {
bin\cli\utils\clipboard.mjs:3:export function copyToClipboard(text) {
bin\cli\utils\clipboard.mjs:27:export function isClipboardSupported() {
bin\cli\api-commands\system.mjs:6:export function register_system(parent) {
bin\cli\commands\cost.mjs:18:function fmtTokens(v) {
bin\cli\commands\cost.mjs:25:export function registerCost(program) {
bin\cli\commands\cost.mjs:38:export async function runCostCommand(opts, cmd) {
bin\cli\commands\cost.mjs:71:function buildParams(opts) {
bin\cli\commands\cost.mjs:83:function aggregateByGroup(data, groupBy, limit) {
bin\cli\commands\cost.mjs:105:function pickSource(data, groupBy) {
bin\cli\commands\cost.mjs:121:function groupLabel(row, groupBy) {
bin\cli\commands\cost.mjs:137:function toNum(v) {
scripts\research\gen-budget-card-svg.mjs:21:const fmt = (n) =>
scripts\research\gen-budget-card-svg.mjs:49:const color = (i) => PAL[i % PAL.length];
scripts\research\gen-budget-card-svg.mjs:50:const cleanName = (r) => (r.displayName || r.provider).replace(/\s*\(.*$/, "").replace(/ —.*$/, "").slice(0, 24);
scripts\research\gen-budget-card-svg.mjs:68:const stat = (sx, label, val, vc) => {
bin\cli\api-commands\settings.mjs:6:export function register_settings(parent) {
bin\cli\commands\contexts.mjs:6:function authLabel(c) {
bin\cli\commands\contexts.mjs:12:export async function confirm(msg) {
bin\cli\commands\contexts.mjs:28:function maskKey(k) {
bin\cli\commands\contexts.mjs:34:export function registerContexts(program) {
bin\cli\api-commands\responses.mjs:6:export function register_responses(parent) {
bin\cli\commands\context-eng.mjs:7:async function confirm(q) {
bin\cli\commands\context-eng.mjs:17:export function registerContextEng(program) {
bin\cli\api-commands\rerank.mjs:6:export function register_rerank(parent) {
bin\cli\commands\logs.mjs:5:export function registerLogs(program) {
bin\cli\commands\logs.mjs:35:function buildLogFilter(opts) {
bin\cli\commands\logs.mjs:77:export async function runLogsCommand(opts = {}) {
bin\cli\commands\logs.mjs:116:  const processLine = (line) => {
bin\cli\api-commands\registry.mjs:36:export function registerApiCommands(program) {
bin\cli\commands\login.mjs:27:async function defaultOpenBrowser(url) {
bin\cli\commands\login.mjs:40:function defaultStartServer(preferredPort) {
bin\cli\commands\login.mjs:77:async function loadDeps() {
bin\cli\commands\login.mjs:88:export async function buildAntigravityAuthRequest(port, makeState = randomUUID) {
bin\cli\commands\login.mjs:97:export async function exchangeAntigravityCode(code, redirectUri) {
bin\cli\commands\login.mjs:107:export async function runAntigravityLogin(opts = {}, deps = {}) {
bin\cli\commands\login.mjs:167:async function runLoginAntigravity(opts) {
bin\cli\commands\login.mjs:180:export function registerLogin(program) {
bin\cli\api-commands\quota.mjs:6:export function register_quota(parent) {
bin\cli\commands\launch.mjs:7:function stripTrailingSlash(value) {
bin\cli\commands\launch.mjs:26:export function buildClaudeEnv(baseEnv, baseUrlOrPort, authToken, opts = {}) {
bin\cli\commands\launch.mjs:62:export function resolveLaunchTarget(opts = {}) {
bin\cli\commands\launch.mjs:98:export async function runLaunchCommand(opts = {}, claudeArgs = []) {
bin\cli\commands\launch.mjs:137:export function registerLaunch(program) {
bin\cli\api-commands\providers.mjs:6:export function register_providers(parent) {
bin\cli\commands\launch-codex.mjs:25:export function resolveCodexSpawn(platform) {
bin\cli\commands\launch-codex.mjs:32:function stripTrailingSlash(value) {
bin\cli\commands\launch-codex.mjs:40:function tomlAssign(key, value) {
bin\cli\commands\launch-codex.mjs:50:export function resolveCodexTarget(opts = {}) {
bin\cli\commands\launch-codex.mjs:81:async function healthCheck(baseUrl, timeoutMs = 3000) {
bin\cli\commands\launch-codex.mjs:99:export function buildCodexEnv(baseEnv, authToken) {
bin\cli\commands\launch-codex.mjs:112:export function buildCodexProviderArgs(baseUrl) {
bin\cli\commands\launch-codex.mjs:134:export async function runLaunchCodexCommand(opts = {}, codexArgs = []) {
bin\cli\commands\launch-codex.mjs:176:export function registerLaunchCodex(program) {
bin\cli\api-commands\provider-nodes.mjs:6:export function register_provider_nodes(parent) {
bin\cli\api-commands\pricing.mjs:6:export function register_pricing(parent) {
```

## Shell (19 files)

```
bin\_ops-common.sh:14:ops_set_data_dir() {
bin\_ops-common.sh:21:ops_log() { printf '[%s] %s\n' "${SCRIPT_NAME:-ops}" "$*" >&2; }
bin\_ops-common.sh:22:ops_die() {
bin\_ops-common.sh:27:ops_require_cmd() {
bin\_ops-common.sh:34:ops_confirm() {
bin\_ops-common.sh:50:ops_find_snapshot() {
bin\snapshot-data.sh:14:usage() {
bin\rollback.sh:19:usage() {
bin\restore-policies.sh:14:usage() {
bin\restore-data.sh:12:usage() {
scripts\vps\release-runner-up.sh:22:fallback() {
bin\cold-start-bench.sh:10:usage() {
bin\cold-start-bench.sh:44:now_ms() { date +%s%3N; } # ms since epoch (GNU date / Linux)
bin\cold-start-bench.sh:45:ping_ok() { curl -fsS -o /dev/null --max-time 2 "$1/api/health/ping" 2>/dev/null; }
bin\cold-start-bench.sh:48:cleanup() { [ -n "$SERVER_PID" ] && kill "$SERVER_PID" 2>/dev/null || true; }
scripts\release\merge-train.sh:80:cleanup() {
tests\e2e-tool-calls.sh:14:require_tool() {
tests\e2e-tool-calls.sh:21:check_corruption() {
tests\security\test-docker-hardening.sh:16:cleanup() {
tests\security\test-docker-hardening.sh:47:assert_status() {
tests\security\test-docker-hardening.sh:59:assert_contains() {
tests\security\test-cloud-sync-and-call.sh:54:build_payload() {
tests\security\test-cli-runtime.sh:25:cleanup() {
tests\security\test-cli-runtime.sh:39:assert_equals() {
tests\security\test-cli-runtime.sh:51:wait_ready() {
tests\security\test-cli-runtime.sh:62:read_json_field() {
```

## Syntax errors (tree-sitter)

```
vitest.mcp.config.ts
vitest.config.ts
source.config.ts
tests\_setup\isolateDataDir.ts
tests\unitctive-request-stream-chunks-lifecycle.test.ts
tests\unitcp-registry.test.ts
tests\unitcp-agents-route.test.ts
tests\unitccountSemaphore.test.ts
tests\unitgent-bridge-cert-route-validation.test.ts
tests\unitccountfallback-ratelimit-400-4976.test.ts
tests\unitccount-selector.test.ts
tests\unitgent-bridge-cert-install-fallback-4546.test.ts
tests\unitccount-fallback-service.test.ts
tests\unitdversarialPii.test.ts
tests\unitccount-fallback-route-restriction-403.test.ts
tests\unitccount-fallback-retry-after-json.test.ts
tests\unitccount-fallback-anthropic-quota.test.ts
tests\unitccount-concurrency-cap.test.ts
tests\unitccess-tokens-db.test.ts
tests\unitccess-token-scopes.test.ts
tests\unitccess-scopes-infer.test.ts
tests\unit2a-routing-logger.test.ts
tests\unit2a-enabled-route.test.ts
tests\unitdvanced-fase07-09.test.ts
tests\unitdmin-audit-events.test.ts
tests\unitgentSkills-routes.test.ts
tests\unitgentSkills-openapiParser.test.ts
tests\unitgentSkills-generator.test.ts
tests\unitgentSkills-cliRegistryParser.test.ts
tests\unitgentSkills-catalog.test.ts
tests\unitnthropic-compat-validation-v1-messages.test.ts
tests\unitnthropic-cache-fingerprint.test.ts
tests\unitirforce-v1-double-prefix-5899.test.ts
tests\unitgy-usage-quota.test.ts
tests\unitgy-provider.test.ts
tests\unitgy-projectid-ui.test.ts
tests\unitgy-pro-fallback-chain-3786.test.ts
tests\unitgy-gemini-400-3229.test.ts
tests\unitgy-gemini-3696-tier-passthrough.test.ts
tests\unitgy-auth-import.test.ts
tests\unitgentSkillTools-mcp.test.ts
tests\unitgentSkills-schemas.test.ts
tests\unitgent-bridge-state-normalize-3318.test.ts
tests\unitgent-bridge-server-route-dynamic-import.test.ts
tests\unitgent-bridge-repair-route-validation.test.ts
tests\unitgent-bridge-maintenance-api.test.ts
tests\unitgent-bridge-dns-route-validation.test.ts
tests\unitgent-bridge-config-portability.test.ts
tests\unitgent-goal-policy.test.ts
tests\unitgent-card-route.test.ts
tests\unitgent-bridge-targets-serializable.test.ts
tests\unitgentbridge-antigravity-cert-hosts-6494.test.ts
tests\unitgent-skills-page.test.tsx
tests\unitgentbridge-mitm-router-key-6403.test.ts
tests\unitntigravity-local-usage-fallback-3821.test.ts
tests\unitntigravity-headers.test.ts
tests\unitntigravity-format-detection.test.ts
tests\unitntigravity-finish-reason-normalization.test.ts
tests\unitntigravity-executor-split.test.ts
tests\unitntigravity-discovery-bootstrap.test.ts
tests\unitntigravity-oauth-no-pkce-no-openid.test.ts
tests\unitntigravity-model-aliases.test.ts
tests\unitntigravity-mitm-model-resolution.test.ts
tests\unitntigravity-orphan-toolresult-6026.test.ts
tests\unitntigravity-oauth-postexchange-nonblocking.test.ts
tests\unitntigravity-projectid.test.ts
tests\unitgentrouter-cc-wire-image.test.ts
tests\unitntigravity-refresh-empty-token-3850.test.ts
tests\unitntigravity-credits.test.ts
tests\unitntigravity-client-profile.test.ts
tests\unitntigravity-claude-prefill-strip.test.ts
tests\unitntigravity-429-quota-tdd.test.ts
tests\unitntigravity-429-quota-cooldown.test.ts
tests\unitnthropic-toolcall-args-6459.test.ts
tests\unitnthropic-stream-thinking-close-marker.test.ts
tests\unitnthropic-official-baseurl-host.test.ts
tests\unitnthropic-header-dedupe-1475.test.ts
tests	ranslator	estFromFile.ts
tests	heoldllm-stress.test.ts
electron	ypes.d.ts
electron\sqlite-inspection.js
electron\processTree.js
electron\preload.js
electron\main.js
electron\loginManager.js
public\sw.js
electron\libesolveServerEntry.js
open-sse\utils\usageTracking.ts
open-sse\utils\urlSanitize.ts
open-sse\utils\upstreamResponseHeaders.ts
open-sse\utils	oolSources.ts
open-sse\utils	oolCallArguments.ts
open-sse\utils	lsClient.ts
open-sse\utils	hinkTagParser.ts
open-sse\utils	hinkCloseMarker.ts
open-sse\utils	extualToolCall.ts
open-sse\utils\streamReadinessPolicy.ts
open-sse\utils\streamReadiness.ts
open-sse\utils\streamPayloadCollector.ts
open-sse\utils\streamHelpers.ts
open-sse\utils\streamHandler.ts
open-sse\utils\streamFailureFinalization.ts
open-sse\utils\stream.ts
open-sse\utils\sseHeartbeat.ts
open-sse\utils\socksConnectorWithFamily.ts
open-sse\utils\sleep.ts
open-sse\utils\sha3-512.ts
open-sse\utils\setupPolyfill.ts
open-sse\utilsesponsesStreamHelpers.ts
open-sse\utilsesponsesStatePolicy.ts
open-sse\utilsesponsesInputNormalization.ts
open-sse\utilsesponsesCommentaryDrop.ts
open-sse\utilsequestLogger.ts
open-sse\utilseasoningFields.ts
open-sse\utilseasoningContentInjector.ts
open-sse\utils\publicCreds.ts
open-sse\utils\proxyFetch.ts
open-sse\utils\proxyFamilyResolve.ts
open-sse\utils\proxyFamily.ts
open-sse\utils\proxyFallback.ts
open-sse\utils\proxyDispatcherCache.ts
open-sse\utils\proxyDispatcher.ts
open-sse\utils\providerRequestLogging.ts
open-sse\utils\progressTracker.ts
open-sse\utils\passthroughTailProcessor.ts
open-sse\utils\opencodeHeaders.ts
open-sse\utils\ollamaTransform.ts
open-sse\utils
umber.ts
open-sse\utils
oThinkingAlias.ts
open-sse\utils
etworkProxy.ts
open-sse\utils\logger.ts
open-sse\utils\kiroSanitizer.ts
open-sse\utils\kieTask.ts
open-sse\utils\keepaliveThreshold.ts
open-sse\utils\jsonToSse.ts
open-sse\utils\heapPressure.ts
open-sse\utils\headers.ts
open-sse\utilslattenToolHistory.ts
open-sse\utilsinishReason.ts
open-sse\utilsstimateSize.ts
open-sse\utilsrror.ts
open-sse\utilsarlyStreamKeepalive.ts
open-sse\utils\diagnostics.ts
open-sse\utils```
