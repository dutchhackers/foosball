import { GoogleGenerativeAI } from '@google/generative-ai';

export function initializeClient(apiKey: string): GeminiClient {
  const client = new GeminiClient(apiKey);
  return client;
}

export class GeminiClient {
  #genAI: GoogleGenerativeAI = null;

  constructor(apiKey: string) {
    this.#genAI = new GoogleGenerativeAI(apiKey);
  }

  get genAI() {
    if (this.#genAI == null) {
      throw new Error('GeminiClient not initialized');
    }

    return this.#genAI;
  }
}
