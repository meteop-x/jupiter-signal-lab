import test from 'node:test';
import assert from 'node:assert/strict';
import { renderMarkdown, shortMint } from '../src/render.js';

test('shortMint compacts long mint addresses', () => {
  assert.equal(shortMint('So11111111111111111111111111111111111111112'), 'So11...1112');
});

test('renderMarkdown includes safety disclaimer', () => {
  const markdown = renderMarkdown([
    {
      symbol: 'SOL',
      mint: 'So11111111111111111111111111111111111111112',
      lane: 'research-only',
      score: 91,
      priceChange24h: 1.25,
      organicScore: 98.5,
      liquidity: 1000000,
      triggerIdea: { suggestedEntry: 100, takeProfit: 106, stopLoss: 97 }
    }
  ], { source: 'test' });

  assert.match(markdown, /Source: test/);
  assert.match(markdown, /read-only/);
  assert.match(markdown, /does not build, sign, or submit transactions/);
});
