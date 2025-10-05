import { AlertCircle } from 'lucide-react';
import { Message } from '@/lib/types';

interface ChatMessageProps {
  message: Message;
}

export const ChatMessage = ({ message }: ChatMessageProps) => {
  const isUser = message.role === 'user';
  const isEmergency = message.type === 'emergency';

  return (
    <div className={`flex ${isUser ? 'justify-end' : 'justify-start'} animate-fade-in`}>
      <div
        className={`max-w-[85%] rounded-2xl px-5 py-3 shadow-sm ${
          isUser
            ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white'
            : isEmergency
            ? 'bg-red-50 border-2 border-red-500 text-red-900'
            : 'bg-white text-gray-900 border border-gray-200'
        }`}
      >
        {isEmergency && (
          <div className="flex items-center space-x-2 mb-3 pb-3 border-b-2 border-red-300">
            <AlertCircle className="w-6 h-6 text-red-600 animate-pulse" />
            <span className="font-bold text-red-600 text-lg">EMERGENCY ALERT</span>
          </div>
        )}
        <p className="whitespace-pre-line text-sm leading-relaxed">
          {message.content}
        </p>
        <span className={`text-xs mt-2 block ${isUser ? 'text-blue-100' : 'text-gray-500'}`}>
          {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
        </span>
      </div>
    </div>
  );
};