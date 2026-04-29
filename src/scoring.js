export function buildSignals(tokens, prices, { maxRows = 20 } = {}) {
  return tokens
    .map((token) => buildSignal(token, prices[token.id] || prices[token.mint] || {}))
    .sort((a, b) => b.score - a.score)
    .slice(0, maxRows);
}

export function buildSignal(token, price = {}) {
  const stats24h = token.stats24h || {};
  const liquidity = numberOrZero(token.liquidity);
  const organicScore = numberOrZero(token.organicScore ?? token.organic_score);
  const priceChange24h = numberOrZero(price.priceChange24h ?? stats24h.priceChange ?? token.priceChange24h);
  const volume24h = numberOrZero(stats24h.buyVolume) + numberOrZero(stats24h.sellVolume);
  const verification = token.audit?.isSus ? 'suspicious' : token.audit?.mintAuthorityDisabled === false ? 'mint-authority-live' : 'clean';

  const trust = clamp(organicScore / 100, 0, 1);
  const liquidityScore = clamp(Math.log10(liquidity + 1) / 8, 0, 1);
  const volumeScore = clamp(Math.log10(volume24h + 1) / 8, 0, 1);
  const momentumScore = clamp((priceChange24h + 20) / 40, 0, 1);
  const penalty = verification === 'suspicious' ? 0.35 : verification === 'mint-authority-live' ? 0.1 : 0;
  const score = Math.round(100 * clamp(0.42 * trust + 0.24 * liquidityScore + 0.18 * volumeScore + 0.16 * momentumScore - penalty, 0, 1));

  return {
    symbol: token.symbol,
    name: token.name,
    mint: token.id || token.mint,
    usdPrice: price.usdPrice ?? token.usdPrice ?? null,
    priceChange24h,
    organicScore,
    liquidity,
    volume24h,
    verification,
    score,
    lane: pickLane({ score, priceChange24h, verification }),
    triggerIdea: buildTriggerIdea(price.usdPrice ?? token.usdPrice, priceChange24h)
  };
}

export function pickLane({ score, priceChange24h, verification }) {
  if (verification === 'suspicious') return 'reject-suspicious';
  if (score >= 70 && priceChange24h >= 1 && priceChange24h <= 12) return 'momentum-watch';
  if (score >= 65 && priceChange24h < -5) return 'dip-watch';
  if (score >= 55 && priceChange24h > 12) return 'overextended-wait';
  if (score >= 50) return 'research-only';
  return 'ignore';
}

export function buildTriggerIdea(usdPrice, priceChange24h) {
  const price = Number(usdPrice);
  if (!Number.isFinite(price) || price <= 0) return null;
  const entryOffset = priceChange24h > 12 ? -0.04 : priceChange24h < -5 ? -0.02 : 0;
  const entry = price * (1 + entryOffset);
  return {
    referencePrice: round(price),
    suggestedEntry: round(entry),
    takeProfit: round(entry * 1.06),
    stopLoss: round(entry * 0.97),
    note: 'Human review required before any Trigger/Swap execution.'
  };
}

function numberOrZero(value) {
  const number = Number(value);
  return Number.isFinite(number) ? number : 0;
}

function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value));
}

function round(value) {
  return Number(value.toPrecision(8));
}
