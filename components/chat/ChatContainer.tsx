import { Message, Service } from '@/lib/types';
import { useEffect, useRef } from 'react';
import { ServiceGrid } from '../services/ServiceGrid';
import { ChatMessage } from './ChatMessage';
import { TypingIndicator } from './TypingIndicator';

interface ChatContainerProps {
  messages: Message[];
  isLoading: boolean;
  showServices: boolean;
  onServiceSelect: (service: Service) => void;
}

export const ChatContainer = ({ messages, isLoading, showServices, onServiceSelect }: ChatContainerProps) => {
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="flex-1 overflow-y-auto py-6 px-4 space-y-4">
      {messages.map((message) => (
        <ChatMessage key={message.id} message={message} />
      ))}
      {showServices && messages.length <= 2 && (
        <ServiceGrid onServiceSelect={onServiceSelect} />
      )}
      {isLoading && <TypingIndicator />}
      <div ref={messagesEndRef} />
    </div>
  );
};