"use client";

import { ChatContainer } from "@/components/chat/ChatContainer";
import { ChatInput } from "@/components/chat/ChatInput";
import { EmergencyBanner } from "@/components/layout/EmergencyBanner";
import { Header } from "@/components/layout/Header";
import { useChat } from "@/hooks/useChat";
import { Service } from "@/lib/types";
import { useState } from "react";
export default function Home() {
  const { messages, isLoading, isConnected, sendMessage } = useChat();
  const [showServices, setShowServices] = useState(true);

  const handleSendMessage = async (message: string) => {
    setShowServices(false);
    await sendMessage(message);
  };

  const handleServiceSelect = async (service: Service) => {
    setShowServices(false);
    await sendMessage(`I'm interested in ${service.name}`);
  };

  const [openChat, setOpenChat] = useState(false);

  return (
    <div className="flex flex-col h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50">
      <Header isConnected={isConnected} />
      <div className="flex-1 overflow-hidden max-w-6xl mx-auto w-full">
        <div className="h-full flex flex-col items-center justify-center">
          {!openChat && (
            <>
              <div className="text-center text-gray-500 text-2xl mb-20">
                HealthSmart Assistant is your comprehensive healthcare
                companion, designed to help you navigate the complex world of
                healthcare with confidence and ease.
              </div>
              <button
                onClick={() => setOpenChat(true)}
                className="bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 transition-colors font-medium cursor-pointer"
              >
                Get Started
              </button>
            </>
          )}

          {openChat && (
            <ChatContainer
              messages={messages}
              isLoading={isLoading}
              showServices={showServices}
              onServiceSelect={handleServiceSelect}
            />
          )}
          {openChat && (
            <ChatInput onSendMessage={handleSendMessage} disabled={isLoading} />
          )}
        </div>
      </div>
      <EmergencyBanner />
    </div>
  );
}
