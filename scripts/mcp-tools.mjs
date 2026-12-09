// mcp-tools.mjs — list the tools exposed by Pluck's public MCP server.
// Free, no API key, no payment: POST https://plucklive.com/api/mcp (JSON-RPC 2.0).
// Usage:
//   node scripts/mcp-tools.mjs [--out examples/sample-mcp-tools.json]
//
// Requires Node.js 18+ (global fetch). Exit code 0 only on HTTP 200 + valid JSON-RPC result.

const MCP_URL = "https://plucklive.com/api/mcp";

async function rpc(id, method, params = {}) {
  const res = await fetch(MCP_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json, text/event-stream",
    },
    body: JSON.stringify({ jsonrpc: "2.0", id, method, params }),
  });
  const text = await res.text();
  if (!res.ok) throw new Error(`MCP ${method}: HTTP ${res.status}\n${text.slice(0, 500)}`);
  const data = JSON.parse(text);
  if (data.error) throw new Error(`MCP ${method}: ${JSON.stringify(data.error)}`);
  return data.result;
}

const out = process.argv.includes("--out")
  ? process.argv[process.argv.indexOf("--out") + 1]
  : null;

const init = await rpc(1, "initialize", {
  protocolVersion: "2024-11-05",
  capabilities: {},
  clientInfo: { name: "pluck-mcp-starter", version: "0.1.0" },
});
const { tools } = await rpc(2, "tools/list");
const data = {
  server: init.serverInfo,
  endpoint: MCP_URL,
  fetchedAtUtc: new Date().toISOString(),
  toolCount: tools.length,
  tools,
};
const pretty = JSON.stringify(data, null, 2);
console.log(pretty);
if (out) {
  const { writeFileSync } = await import("node:fs");
  writeFileSync(out, pretty + "\n");
  console.error(`Saved to ${out}`);
}
