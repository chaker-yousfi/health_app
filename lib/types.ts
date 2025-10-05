export interface Message {
  id: string;
  role: 'user' | 'assistant' | 'system';
  content: string;
  timestamp: Date;
  type?: 'text' | 'emergency' | 'service-card' | 'question' | 'assessment_complete';
  metadata?: Record<string, any>;
}

export interface Service {
  id: string;
  name: string;
  icon: string;
  description: string;
  category: string;
  active?: boolean;
}

export interface ChatResponse {
  message: string;
  type: string;
  metadata?: Record<string, any>;
  session_id: string;
  timestamp: string;
}

export interface ChatRequest {
  message: string;
  session_id: string;
  user_id?: string;
  metadata?: Record<string, any>;
}