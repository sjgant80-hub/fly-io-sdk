/**
 * fly-io-sdk TypeScript declarations
 */
export interface FlyIoOptions {
  apiKey?: string;
  baseURL?: string;
  headers?: Record<string, string>;
}

export class FlyIo {
  constructor(options?: FlyIoOptions);
  request(path: string, opts?: RequestInit): Promise<any>;
}

export default FlyIo;

export const meta: {
  name: string;
  category: string;
  homepage: string;
  docs_url: string;
  endpoints_count: number;
};
