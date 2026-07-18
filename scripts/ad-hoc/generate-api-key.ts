import { createApiKey } from "../../src/lib/db/apiKeys.ts";

async function main() {
  const apiKey = await createApiKey("cc-switch-routing-key", "local-machine", ["manage"]);
  console.log(`\n✅ Generated new OmniRoute API Key: ${apiKey.key}`);
  console.log("Save this! You will use it in your cc-switch configuration.");
}

main().catch(console.error);
