import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { StdioClientTransport } from "@modelcontextprotocol/sdk/client/stdio.js";
import { expect, it } from "vitest";

it("starts the bundled Apple Photos server from the Hermes package", async () => {
  const packageRoot = fileURLToPath(new URL("../plugin", import.meta.url));
  const { mcpServers } = JSON.parse(
    readFileSync(new URL("../plugin/mcp.json", import.meta.url), "utf8")
  );
  const { type, command, args } = mcpServers["apple-photos"];
  expect(type).toBe("stdio");
  expect(command).toBe("node");

  const transport = new StdioClientTransport({
    command,
    args: args.map((arg: string) => arg.replaceAll("${PLUGIN_ROOT}", packageRoot)),
    cwd: packageRoot,
    env: {
      PATH: process.env.PATH ?? "",
      APPLE_PHOTOS_MCP_NO_AUTO_SETUP: "1",
      APPLE_PHOTOS_MCP_ENABLE_WRITES: "0",
    },
  });
  const client = new Client({ name: "hermes-package-test", version: "0.0.0" });
  try {
    await client.connect(transport);
    const { tools } = await client.listTools();
    expect(tools.map(({ name }) => name)).toEqual(expect.arrayContaining(["doctor", "query"]));
  } finally {
    await client.close();
  }
});
