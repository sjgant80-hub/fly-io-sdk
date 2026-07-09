/**
 * fly-io-sdk · sovereign wrapper for Fly.io
 * Serverless/Deploy
 *
 * Auto-generated from target docs · 2026-07-09
 * generic HTTP client
 *
 * Docs (upstream): https://fly.io/docs/machines/api/
 * Homepage: https://fly.io
 */

export class FlyIo {
  constructor({ apiKey, baseURL = 'https://fly.io', headers = {} } = {}) {
    this.apiKey = apiKey;
    this.baseURL = baseURL;
    this.headers = {
      
      
      ...headers
    };
  }

  /** Not yet implemented — this API's OpenAPI spec was not machine-parseable. Use fetch() directly against https://fly.io/docs/machines/api/. */
  async request(path, opts = {}) {
    const res = await fetch(this.baseURL + path, { ...opts, headers: { ...this.headers, ...opts.headers } });
    if (!res.ok) throw new Error('fly-io ' + res.status);
    return res.json();
  }
}

export default FlyIo;

// Metadata
export const meta = {
  "name": "Fly.io",
  "category": "Serverless/Deploy",
  "homepage": "https://fly.io",
  "docs_url": "https://fly.io/docs/machines/api/",
  "endpoints_count": 0
};
