// score-hook.mjs — score a 3-second TikTok Shop hook live against Pluck.
// Free endpoint, no API key, no payment: POST https://plucklive.com/api/tools/score-hook
// Usage:
//   node scripts/score-hook.mjs "Stop scrolling — this serum sold out 3 times" "vitamin C serum"
//   node scripts/score-hook.mjs --hook "..." --product "..." [--out examples/sample-score-hook.json]
//
// Requires Node.js 18+ (global fetch). Exit code 0 only on HTTP 200 + valid JSON.

const API_URL = "https://plucklive.com/api/tools/score-hook";

function parseArgs(argv) {
  const args = { hook: null, product: null, out: null };
  const positional = [];
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === "--hook") args.hook = argv[++i];
    else if (a === "--product") args.product = argv[++i];
    else if (a === "--out") args.out = argv[++i];
    else if (!a.startsWith("--")) positional.push(a);
  }
  if (!args.hook && positional[0]) args.hook = positional[0];
  if (!args.product && positional[1]) args.product = positional[1];
  return args;
}

const { hook, product, out } = parseArgs(process.argv.slice(2));
if (!hook || !product) {
  console.error('Usage: node scripts/score-hook.mjs "<hook>" "<product>" [--out <file>]');
  process.exit(2);
}

const res = await fetch(API_URL, {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ hook, product }),
});
const text = await res.text();
if (!res.ok) {
  console.error(`Pluck API error: HTTP ${res.status}\n${text.slice(0, 500)}`);
  process.exit(1);
}
const data = JSON.parse(text);
data._meta = {
  endpoint: API_URL,
  hook,
  product,
  fetchedAtUtc: new Date().toISOString(),
  note: "Live response from plucklive.com — free /api/tools/score-hook endpoint, no key, no payment.",
};
const pretty = JSON.stringify(data, null, 2);
console.log(pretty);
if (out) {
  const { writeFileSync } = await import("node:fs");
  writeFileSync(out, pretty + "\n");
  console.error(`Saved to ${out}`);
}
