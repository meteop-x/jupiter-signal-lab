const DEFAULT_BASE_URL = 'https://api.jup.ag';

export class JupiterClient {
  constructor({ apiKey = process.env.JUPITER_API_KEY, baseUrl = DEFAULT_BASE_URL, fetchImpl = globalThis.fetch } = {}) {
    if (!fetchImpl) throw new Error('fetch is required');
    this.apiKey = apiKey;
    this.baseUrl = baseUrl.replace(/\/$/, '');
    this.fetch = fetchImpl;
  }

  async searchTokens(query) {
    if (!query) throw new Error('query is required');
    return this.getJson(`/tokens/v2/search?query=${encodeURIComponent(query)}`);
  }

  async getTokenCategory(category = 'toporganicscore', interval = '1h', limit = 20) {
    const safeCategory = assertOneOf(category, ['toporganicscore', 'toptraded', 'toptrending'], 'category');
    const safeInterval = assertOneOf(interval, ['5m', '1h', '6h', '24h'], 'interval');
    const safeLimit = Math.max(1, Math.min(Number(limit) || 20, 100));
    return this.getJson(`/tokens/v2/${safeCategory}/${safeInterval}?limit=${safeLimit}`);
  }

  async getPrices(mints) {
    const ids = Array.from(new Set((mints || []).filter(Boolean)));
    if (!ids.length) throw new Error('at least one mint is required');
    if (ids.length > 50) throw new Error('Price API accepts up to 50 mints per request');
    return this.getJson(`/price/v3?ids=${ids.map(encodeURIComponent).join(',')}`);
  }

  async getJson(path) {
    const response = await this.fetch(`${this.baseUrl}${path}`, {
      headers: this.apiKey ? { 'x-api-key': this.apiKey } : {}
    });
    const text = await response.text();
    let data;
    try {
      data = text ? JSON.parse(text) : null;
    } catch {
      data = text;
    }
    if (!response.ok) {
      const message = typeof data === 'string' ? data : JSON.stringify(data);
      throw new Error(`Jupiter API ${response.status}: ${message.slice(0, 500)}`);
    }
    return data;
  }
}

function assertOneOf(value, allowed, name) {
  if (!allowed.includes(value)) {
    throw new Error(`${name} must be one of: ${allowed.join(', ')}`);
  }
  return value;
}
