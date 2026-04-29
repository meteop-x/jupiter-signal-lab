import test from 'node:test';
import assert from 'node:assert/strict';
import { buildSignal, buildSignals, pickLane } from '../src/scoring.js';

test('buildSignal rewards organic score, liquidity, and controlled momentum', () => {
  const signal = buildSignal({
    id: 'Mint111111111111111111111111111111111111111',
    symbol: 'TEST',
    name: 'Test Token',
    organicScore: 88,
    liquidity: 2_500_000,
    stats24h: { buyVolume: 100_000, sellVolume: 120_000 }
  }, {
    usdPrice: 1.25,
    priceChange24h: 4.5
  });

  assert.equal(signal.lane, 'momentum-watch');
  assert.ok(signal.score >= 70);
  assert.equal(signal.triggerIdea.referencePrice, 1.25);
});

test('suspicious tokens are rejected even with strong metrics', () => {
  const signal = buildSignal({
    id: 'Mint222222222222222222222222222222222222222',
    symbol: 'SUS',
    organicScore: 99,
    liquidity: 10_000_000,
    audit: { isSus: true },
    stats24h: { buyVolume: 1_000_000, sellVolume: 1_000_000 }
  }, {
    usdPrice: 0.05,
    priceChange24h: 3
  });

  assert.equal(signal.lane, 'reject-suspicious');
});

test('buildSignals sorts by score descending', () => {
  const signals = buildSignals([
    { id: 'a', symbol: 'A', organicScore: 25, liquidity: 100 },
    { id: 'b', symbol: 'B', organicScore: 90, liquidity: 1_000_000 }
  ], {
    a: { usdPrice: 1, priceChange24h: 0 },
    b: { usdPrice: 2, priceChange24h: 5 }
  });

  assert.equal(signals[0].symbol, 'B');
});

test('pickLane identifies overextended strong tokens', () => {
  assert.equal(pickLane({ score: 80, priceChange24h: 22, verification: 'clean' }), 'overextended-wait');
});
