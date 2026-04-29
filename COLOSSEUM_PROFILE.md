# Colosseum Project Profile Draft

## Project Name

Jupiter Signal Lab

## One-Liner

Read-only Jupiter API signal board for AI-agent research workflows.

## Problem

AI agents can inspect token data quickly, but they often jump from raw market lists to trade suggestions without a transparent safety layer. Builders need a reproducible way to combine token metadata, trust signals, price movement, and execution ideas while keeping transaction creation under human control.

## Solution

Jupiter Signal Lab is a CLI that combines Jupiter Tokens V2 and Price V3 into an explainable signal board. It discovers tokens, enriches them with live price data, scores them with transparent heuristics, routes them into review lanes, and produces Trigger-style ideas without building or signing any transaction.

## Why Jupiter

The project uses Jupiter as the core data layer:

- Tokens V2 for search, token categories, liquidity, audit metadata, and organic score.
- Price V3 for USD pricing and 24h price movement.
- Developer Platform API key support for keyed usage and analytics.

The project is intentionally read-only. Future versions could use Jupiter Trigger only after explicit human review.

## Core Features

- Exact mint scans for deterministic SOL/JUP checks.
- Symbol search for quick research.
- Category scans for `toporganicscore`, `toptrending`, and `toptraded`.
- Explainable watch lanes: `momentum-watch`, `dip-watch`, `overextended-wait`, `research-only`, `reject-suspicious`, and `ignore`.
- Markdown and JSON outputs for humans and agents.
- No wallet, no transaction building, no signing.

## Target Users

- Solana builders testing Jupiter Developer Platform APIs.
- AI-agent developers who need read-only DeFi research tools.
- Analysts who want explainable token triage before any execution step.

## Demo Flow

1. Run tests.
2. Run exact mint scan for SOL and JUP.
3. Run top trending scan.
4. Show generated Markdown/JSON reports.
5. Explain how a human would review any Trigger-style idea before execution.

## Current Status

- Local CLI implemented.
- Unit tests passing.
- Keyless smoke runs saved in `examples/`.
- Keyed Developer Platform smoke runs saved in `examples/`.
- DX report updated with keyed run notes.

## Links To Add

- GitHub:
- Demo video:
- Superteam submission:
