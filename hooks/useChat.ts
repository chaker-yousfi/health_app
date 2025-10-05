import { api } from '@/lib/api';
import { WELCOME_MESSAGE } from '@/lib/constants';
import { Message } from '@/lib/types';
import { useCallback, useEffect, useState } from 'react';

export const useChat = () => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [sessionId, setSessionId] = useState<string>('');
  const [userId] = useState<string>(() => `user-${Math.random().toString(36).substr(2, 9)}`);
  const [isConnected, setIsConnected] = useState(false);

  useEffect(() => {
    const newSessionId = `session-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
    setSessionId(newSessionId);

    const welcomeMessage: Message = {
      id: '1',
      role: 'assistant',
      content: WELCOME_MESSAGE,
      timestamp: new Date(),
      type: 'text'
    };
    setMessages([welcomeMessage]);

    checkConnection();
  }, []);

  const checkConnection = async () => {
    const connected = await api.checkHealth();
    setIsConnected(connected);
  };

  const sendMessage = useCallback(
    async (content: string) => {
      if (!content.trim() || isLoading || !sessionId || !userId) return;

      const userMessage: Message = {
        id: Date.now().toString(),
        role: 'user',
        content,
        timestamp: new Date(),
        type: 'text'
      };

      setMessages(prev => [...prev, userMessage]);
      setIsLoading(true);

      try {
        // 🔹 Log pour vérifier la requête
        console.log('Sending to FastAPI:', {
          message: content,
          session_id: sessionId,
          user_id: userId
        });

        const response = await api.sendMessage({
          message: content,
          session_id: sessionId,
          user_id: userId // ✅ toujours une string
        });

        const assistantMessage: Message = {
          id: (Date.now() + 1).toString(),
          role: 'assistant',
          content: response.message,
          timestamp: new Date(response.timestamp),
          type: response.type as any,
          metadata: response.metadata
        };

        setMessages(prev => [...prev, assistantMessage]);
        setIsConnected(true);
      } catch (error) {
        console.error('Error sending message:', error);

        const errorMessage: Message = {
          id: (Date.now() + 1).toString(),
          role: 'assistant',
          content:
            "I'm having trouble connecting to the server. Please make sure the backend is running.",
          timestamp: new Date(),
          type: 'text'
        };

        setMessages(prev => [...prev, errorMessage]);
        setIsConnected(false);
      } finally {
        setIsLoading(false);
      }
    },
    [isLoading, sessionId, userId]
  );

  return {
    messages,
    isLoading,
    sessionId,
    userId,
    isConnected,
    sendMessage,
    checkConnection
  };
};
