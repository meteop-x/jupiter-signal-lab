import test from 'node:test';
import assert from 'node:assert/strict';
import { JupiterClient } from '../src/jupiterClient.js';

test('getPrices builds Price V3 request with optional API key', async () => {
  const calls = [];
  const client = new JupiterClient({
    apiKey: 'test-key',
    baseUrl: 'https://example.test',
    fetchImpl: async (url, options) => {
      calls.push({ url, options });
      return new Response(JSON.stringify({ A: { usdPrice: 1 } }), { status: 200 });
    }
  });

  const result = await client.getPrices(['A', 'B']);
  assert.equal(calls[0].url, 'https://example.test/price/v3?ids=A,B');
  assert.equal(calls[0].options.headers['x-api-key'], 'test-key');
  assert.equal(result.A.usdPrice, 1);
});

test('getTokenCategory validates category and interval', async () => {
  const client = new JupiterClient({ fetchImpl: async () => new Response('[]', { status: 200 }) });
  await assert.rejects(() => client.getTokenCategory('bad', '1h'), /category must be/);
  await assert.rejects(() => client.getTokenCategory('toptraded', 'bad'), /interval must be/);
});
