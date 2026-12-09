# Pluck MCP Starter

A minimal, runnable starter kit for [Pluck](https://plucklive.com) — the AI shopping
host & TikTok Shop hook API. Connect any MCP client (Claude Code, Cursor, …) to
Pluck's public MCP server, or call Pluck's free live hook-scoring endpoint from
plain Node.js. No API key, no payment, no signup needed for the examples below.

> Built as an open-source example for a Pluck Taskmarket bounty.

## Links

- Pluck: <https://plucklive.com>
- Pluck Agents: <https://plucklive.com/agents>
- MCP server: `https://plucklive.com/api/mcp`
- API docs (OpenAPI): <https://plucklive.com/openapi.json>

## 1. MCP starter (Claude Code / Cursor)

One command — copy, paste, run:

```bash
claude mcp add --transport http pluck https://plucklive.com/api/mcp
```

Then ask your agent, for example:

> "Score this TikTok hook with Pluck: 'Stop scrolling — this serum sold out
> 3 times' for a vitamin C serum."

The server exposes 16 tools, including `score_tiktok_hook`,
`extract_url_markdown`, `extract_shopify_product`, `audit_seo_geo_meta`,
`generate_tiktok_script`, `check_tiktok_compliance`, and `list_live_drops`.
See [`examples/sample-mcp-tools.json`](examples/sample-mcp-tools.json) for the
full live tool list captured 2026-12-09.

## 2. Runnable Node.js example — score a hook live (free)

Requires Node.js 18+.

```bash
node scripts/score-hook.mjs "Stop scrolling — this serum sold out 3 times" "vitamin C serum"
```

Real output captured live from <https://plucklive.com> on 2026-12-09
(see [`examples/sample-score-hook.json`](examples/sample-score-hook.json)):

```json
{
  "score": 1.75,
  "verdict": "strong",
  "probabilities": { "0": 0.078, "1": 0.291, "2": 0.433, "3": 0.198 },
  "engine": "gemini-decision-1",
  "latencyMs": 177
}
```

Score is on a 0–3 scale; `verdict` is one of `weak` / `ok` / `strong` / `viral`.

List the MCP tools live:

```bash
node scripts/mcp-tools.mjs --out examples/sample-mcp-tools.json
```

## 3. Paid x402 endpoints (optional, not used by the examples)

Pluck also offers pay-per-call endpoints under `/api/x402/*` (Base USDC via
x402 v2, or Tempo OUSD/USDC.e via MPP) — e.g. URL-to-Markdown ($0.002),
Shopify extract ($0.005), hook scoring ($0.01), product pack ($0.05).
These need a payment or an `x-pluck-key` header and are **not** required for
anything in this repo. See the OpenAPI spec for the full list.

## Repo layout

```
├── README.md
├── LICENSE                     # MIT
├── package.json
├── scripts/
│   ├── score-hook.mjs          # POST /api/tools/score-hook (free, live)
│   └── mcp-tools.mjs           # MCP initialize + tools/list (free, live)
└── examples/
    ├── sample-score-hook.json  # real live response, 2026-12-09
    └── sample-mcp-tools.json   # real live MCP tools/list, 2026-12-09
```

## License

MIT — see [LICENSE](LICENSE).
