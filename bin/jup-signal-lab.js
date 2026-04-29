#!/usr/bin/env node
import { JupiterClient } from '../src/jupiterClient.js';
import { buildSignals } from '../src/scoring.js';
import { renderMarkdown } from '../src/render.js';

const args = parseArgs(process.argv.slice(2));

async function main() {
  const client = new JupiterClient();
  let tokens;
  let source;

  if (args.mints) {
    const mints = args.mints.split(',').map((item) => item.trim()).filter(Boolean);
    const batches = await Promise.all(mints.map((mint) => client.searchTokens(mint)));
    tokens = mints.map((mint, index) => {
      const match = batches[index].find((token) => token.id === mint);
      return match || { id: mint, symbol: mint.slice(0, 4), name: `Mint ${mint}` };
    });
    source = `mints:${mints.join(',')}`;
  } else if (args.symbols) {
    const queries = args.symbols.split(',').map((item) => item.trim()).filter(Boolean);
    const batches = await Promise.all(queries.map((query) => client.searchTokens(query)));
    tokens = batches.flat().filter((token, index, arr) => arr.findIndex((other) => other.id === token.id) === index);
    source = `search:${queries.join(',')}`;
  } else {
    const category = args.category || 'toporganicscore';
    const interval = args.interval || '1h';
    tokens = await client.getTokenCategory(category, interval, args.limit || 20);
    source = `${category}/${interval}`;
  }

  const limit = Number(args.limit || 20);
  const selected = tokens.slice(0, Math.min(limit, 50));
  const prices = await client.getPrices(selected.map((token) => token.id));
  const signals = buildSignals(selected, prices, { maxRows: limit });

  if (args.json) {
    console.log(JSON.stringify({ source, signals }, null, 2));
  } else {
    console.log(renderMarkdown(signals, { source }));
  }
}

function parseArgs(argv) {
  const out = {};
  const positionals = [];
  for (let index = 0; index < argv.length; index += 1) {
    const arg = argv[index];
    if (arg === '--json') out.json = true;
    else if (arg.startsWith('--')) {
      out[arg.slice(2)] = argv[index + 1];
      index += 1;
    } else {
      positionals.push(arg);
    }
  }
  if (!out.symbols && !out.mints && positionals.length) out.symbols = positionals.join(',');
  return out;
}

main().catch((error) => {
  console.error(error.stack || error.message || String(error));
  process.exitCode = 1;
});
