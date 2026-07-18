import fs from "node:fs/promises";
import path from "node:path";

const targetDirs = [
  "src/app/api/cli-tools",
  "src/app/api/version-manager"
];

async function scanAndRemove(dir) {
  const entries = await fs.readdir(dir, { withFileTypes: true });
  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      await scanAndRemove(fullPath);
    } else if (entry.isFile() && entry.name.endsWith(".ts")) {
      const content = await fs.readFile(fullPath, "utf8");
      if (content.startsWith('"use server";') || content.startsWith("'use server';")) {
        console.log(`Removing "use server" directive from: ${fullPath}`);
        const cleaned = content.replace(/^['"]use server['"];?\r?\n\r?\n?/, "");
        await fs.writeFile(fullPath, cleaned, "utf8");
      }
    }
  }
}

async function main() {
  for (const dir of targetDirs) {
    const fullPath = path.join(process.cwd(), dir);
    await scanAndRemove(fullPath);
  }
  console.log("Cleanup complete!");
}

main().catch(console.error);
