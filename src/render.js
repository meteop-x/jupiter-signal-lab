export function renderMarkdown(signals, meta = {}) {
  const lines = [
    '# Jupiter Signal Lab Run',
    '',
    `Generated: ${new Date().toISOString()}`,
    `Source: ${meta.source || 'unknown'}`,
    '',
    '| Rank | Token | Lane | Score | 24h Change | Organic | Liquidity | Trigger Idea |',
    '| --- | --- | --- | ---: | ---: | ---: | ---: | --- |'
  ];

  signals.forEach((signal, index) => {
    const trigger = signal.triggerIdea
      ? `entry ${signal.triggerIdea.suggestedEntry}, TP ${signal.triggerIdea.takeProfit}, SL ${signal.triggerIdea.stopLoss}`
      : 'n/a';
    lines.push([
      index + 1,
      `${signal.symbol || '?'} (${shortMint(signal.mint)})`,
      signal.lane,
      signal.score,
      `${signal.priceChange24h.toFixed(2)}%`,
      signal.organicScore.toFixed(1),
      `$${Math.round(signal.liquidity).toLocaleString('en-US')}`,
      trigger
    ].join(' | ').replace(/^/, '| ').replace(/$/, ' |'));
  });

  lines.push('', 'This report is read-only. It does not build, sign, or submit transactions.');
  return lines.join('\n');
}

export function shortMint(mint = '') {
  return mint.length > 10 ? `${mint.slice(0, 4)}...${mint.slice(-4)}` : mint;
}
