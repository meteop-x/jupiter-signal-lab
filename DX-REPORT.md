# Jupiter Developer Platform DX Report Draft

Status: keyed run completed. Needs public links before final Superteam submission.

## Project

Jupiter Signal Lab combines Tokens V2 and Price V3 into a read-only signal board. It ranks token candidates by organic score, liquidity, volume, audit flags, and price momentum, then produces human-review Trigger-style entry/TP/SL ideas.

## Why This Uses Jupiter

The project depends on Jupiter doing the hard Solana indexing work:

- Token search and categories from Tokens V2.
- Organic score and audit metadata for token quality filtering.
- Price V3 for a single USD price and 24h price-change field.
- Developer Platform API key for consistent access and usage analytics.

## Onboarding Notes

What was clear:

- The docs position Jupiter as a single-key developer platform.
- Tokens V2 and Price V3 examples are simple enough for direct `fetch` usage.
- API responses are JSON-first and easy for a CLI/agent to consume.

What needs live verification:

- Whether usage analytics appear immediately after CLI calls.
- Rate-limit behavior on the free tier.

## API Notes

### Price V3

Useful:

- Up to 50 mint addresses per request.
- `usdPrice` is simple to consume.
- `priceChange24h` is directly useful for signal routing.

Potential friction to verify:

- The null-price path should be documented with examples for agent builders.
- It would help to expose a reason code when a mint has no price.

### Tokens V2

Useful:

- Search accepts symbols, names, or mint addresses.
- Category endpoints make discovery easy.
- Organic score and audit flags reduce the need for external trust heuristics.

Potential friction to verify:

- Field stability across categories.
- Whether `audit` fields are always present or sometimes missing.
- Whether category endpoints need clearer examples for `toptrending`, `toptraded`, and `toporganicscore`.

## AI Stack Feedback

Draft feedback:

- The REST API shape is agent-friendly because every step is explicit JSON.
- A generated OpenAPI client or small official JS snippets for every endpoint would reduce hallucinated path names.
- A "read-only research agent" example would be useful: token search, price lookup, explainable scoring, no wallet.
- CLI examples should clearly separate read-only calls from transaction-building calls.

## What I Would Improve

1. Add a "first 10 minutes" path: create key, make a keyed Price request, make a keyed Tokens request, see usage logs.
2. Add reason codes for missing Price V3 responses.
3. Add stable TypeScript response types for Tokens V2 categories.
4. Add an official no-wallet analytics example for agents.
5. Add a docs page for safe Trigger/Swap idea generation that stops before transaction creation.

## Live Run Evidence

Developer Platform account:

- Organization/workspace shown in portal: `HMex`.
- Account email shown in portal: `time33@gmail.com`.
- API key name created for this project: `jupiter-signal-lab`.
- API key value is intentionally omitted from this report.

Keyed run:

- Time: 2026-04-29 08:14 Europe/Istanbul.
- Environment: local PowerShell process variable `JUPITER_API_KEY`.
- Tests: `npm test` -> 8 passed, 0 failed.
- Exact mint scan: `node bin\jup-signal-lab.js --mints "So11111111111111111111111111111111111111112,JUPyiwrYJFskUPiHa7hkeR8VUtAeFoSYbKedZNsDvCN"` -> `examples/keyed-smoke-exact-mints.md`.
- Trending scan: `node bin\jup-signal-lab.js --category toptrending --interval 5m --limit 10 --json` -> `examples/keyed-smoke-toptrending-5m.json`.
- Organic score scan: `node bin\jup-signal-lab.js --category toporganicscore --interval 1h --limit 20` -> `examples/keyed-smoke-toporganicscore-1h.md`.

Result:

- Keyed requests succeeded immediately after key creation.
- The CLI used Tokens V2 and Price V3 through the shared Jupiter API base URL.
- No wallet was connected.
- No transaction was built, signed, simulated, or submitted.

Developer Platform analytics:

- The portal was open after key creation. A later analytics screenshot or usage-counter note can be added if needed for judging evidence.

Current keyless smoke evidence:

- Exact mint smoke saved at `examples/keyless-smoke-exact-mints.md`.
- Top trending 5m smoke saved at `examples/keyless-smoke-toptrending-5m.json`.
- The CLI successfully combined Tokens V2 search/category data with Price V3 price data.
- The output stayed read-only and did not build or send transactions.

Remaining evidence to add if requested:

- Requests visible in Developer Platform analytics:
- Any rate-limit behavior:
