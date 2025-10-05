import { API_BASE_URL } from './constants';
import { ChatRequest, ChatResponse } from './types';

export class APIError extends Error {
  constructor(public status: number, message: string) {
    super(message);
    this.name = 'APIError';
  }
}

export const api = {
  async checkHealth(): Promise<boolean> {
    try {
      const response = await fetch(`${API_BASE_URL}/api/health`);
      return response.ok;
    } catch {
      return false;
    }
  },

  async sendMessage(request: ChatRequest): Promise<ChatResponse> {
    const response = await fetch(`${API_BASE_URL}/api/chat`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(request),
    });

    if (!response.ok) {
      throw new APIError(response.status, `API returned ${response.status}`);
    }

    return response.json();
  },

  async getServices() {
    const response = await fetch(`${API_BASE_URL}/api/services`);
    if (!response.ok) {
      throw new APIError(response.status, 'Failed to fetch services');
    }
    return response.json();
  },

  async getSession(sessionId: string) {
    const response = await fetch(`${API_BASE_URL}/api/session/${sessionId}`);
    if (!response.ok) {
      throw new APIError(response.status, 'Failed to fetch session');
    }
    return response.json();
  },
};