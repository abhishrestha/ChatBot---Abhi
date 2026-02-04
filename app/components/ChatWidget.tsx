'use client';

import { useState, useRef, useEffect } from 'react';
import { Message, QuickReply } from '@/app/types';
import { getBotResponse } from '@/app/lib/conversationFlow';

interface ChatWidgetProps {
  position?: 'bottom-right' | 'bottom-left';
  title?: string;
  botName?: string;
  initialMessage?: string;
  theme?: {
    primaryColor?: string;
    backgroundColor?: string;
  };
}

export default function ChatWidget({
  position = 'bottom-right',
  title = 'Abhi',
  botName = 'Abhi',
  initialMessage = undefined,
  theme = {},
}: ChatWidgetProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [inputValue, setInputValue] = useState('');
  const [currentQuickReplies, setCurrentQuickReplies] = useState<QuickReply[]>([]);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const primaryColor = theme.primaryColor || '#06b6d4';
  const backgroundColor = theme.backgroundColor || '#0f172a';

  // Initialize chat with greeting
  useEffect(() => {
    if (isOpen && messages.length === 0) {
      const response = getBotResponse('hello');
      const botMessage: Message = {
        id: `msg-${Date.now()}`,
        role: 'bot',
        content: response.message,
        timestamp: Date.now(),
      };
      setMessages([botMessage]);
      setCurrentQuickReplies(response.quickReplies || []);
    }
  }, [isOpen]);

  // Auto-scroll to latest message
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  // Focus input when opened
  useEffect(() => {
    if (isOpen) {
      inputRef.current?.focus();
    }
  }, [isOpen]);

  const addMessage = (content: string, role: 'user' | 'bot') => {
    const message: Message = {
      id: `msg-${Date.now()}`,
      role,
      content,
      timestamp: Date.now(),
    };
    setMessages((prev) => [...prev, message]);
    return message;
  };

  const handleSendMessage = async (messageText: string) => {
    if (!messageText.trim()) return;

    // Add user message
    addMessage(messageText, 'user');
    setInputValue('');
    setCurrentQuickReplies([]);
    setIsLoading(true);

    // Simulate bot response delay
    setTimeout(() => {
      const response = getBotResponse(messageText);
      addMessage(response.message, 'bot');
      setCurrentQuickReplies(response.quickReplies || []);
      setIsLoading(false);
    }, 300);
  };

  const handleQuickReply = (value: string, label: string) => {
    handleSendMessage(value);
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage(inputValue);
    }
  };

  const positionClasses =
    position === 'bottom-right' ? 'bottom-4 right-4' : 'bottom-4 left-4';

  return (
    <>
      {/* Chat Widget Toggle Button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className={`fixed ${positionClasses} z-50 rounded-full shadow-2xl hover:shadow-3xl transition-all duration-300 p-4 text-white flex items-center justify-center hover:scale-110 bg-gradient-to-br from-cyan-500 to-blue-600`}
          style={{ width: '60px', height: '60px' }}
          aria-label="Open chat"
        >
          <svg
            className="w-6 h-6"
            fill="currentColor"
            viewBox="0 0 20 20"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path d="M2 5a2 2 0 012-2h12a2 2 0 012 2v10a2 2 0 01-2 2H4a2 2 0 01-2-2V5z" />
            <path d="M0 5.5A.5.5 0 01.5 5H2V2.5A1.5 1.5 0 013.5 1h13A1.5 1.5 0 0118 2.5V5h1.5a.5.5 0 01.5.5v9a.5.5 0 01-.5.5H2.5a.5.5 0 01-.5-.5v-9z" />
          </svg>
        </button>
      )}

      {/* Chat Window */}
      {isOpen && (
        <div
          className={`fixed ${positionClasses} z-50 w-96 h-screen max-h-[600px] rounded-2xl shadow-2xl flex flex-col overflow-hidden border border-gray-700`}
          style={{ backgroundColor: backgroundColor }}
        >
          {/* Header */}
          <div
            className="text-white p-4 flex justify-between items-center bg-gradient-to-r"
            style={{
              backgroundImage: `linear-gradient(to right, ${primaryColor}, ${primaryColor}cc)`,
            }}
          >
            <div>
              <h3 className="font-bold text-lg">{title}</h3>
              <p className="text-xs opacity-90">Always here to help</p>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="text-white hover:bg-white hover:bg-opacity-20 rounded-full p-1 transition-colors"
              aria-label="Close chat"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path
                  fillRule="evenodd"
                  d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
                  clipRule="evenodd"
                />
              </svg>
            </button>
          </div>

          {/* Messages Area */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4" style={{ backgroundColor: backgroundColor }}>
            {messages.length === 0 ? (
              <div className="flex items-center justify-center h-full text-gray-500">
                <p className="text-center">Start a conversation 💬</p>
              </div>
            ) : (
              messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'} animate-fadeIn`}
                >
                  <div
                    className={`max-w-xs px-4 py-2 rounded-2xl ${
                      msg.role === 'user'
                        ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white rounded-br-none'
                        : 'text-gray-100 rounded-bl-none'
                    }`}
                    style={{
                      backgroundColor: msg.role === 'user' ? undefined : '#1e293b',
                    }}
                  >
                    <p className="text-sm whitespace-pre-wrap">{msg.content}</p>
                  </div>
                </div>
              ))
            )}

            {isLoading && (
              <div className="flex justify-start">
                <div className="px-4 py-2 rounded-2xl rounded-bl-none" style={{ backgroundColor: '#1e293b' }}>
                  <div className="flex space-x-2">
                    <div
                      className="w-2 h-2 rounded-full animate-pulse"
                      style={{ backgroundColor: primaryColor }}
                    />
                    <div
                      className="w-2 h-2 rounded-full animate-pulse"
                      style={{ backgroundColor: primaryColor, animationDelay: '0.2s' }}
                    />
                    <div
                      className="w-2 h-2 rounded-full animate-pulse"
                      style={{ backgroundColor: primaryColor, animationDelay: '0.4s' }}
                    />
                  </div>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Quick Replies */}
          {currentQuickReplies.length > 0 && (
            <div className="px-4 py-3 space-y-2 border-t border-gray-700" style={{ backgroundColor: backgroundColor }}>
              {currentQuickReplies.map((reply) => (
                <button
                  key={reply.id}
                  onClick={() => handleQuickReply(reply.value, reply.label)}
                  className="w-full px-3 py-2 text-sm font-medium text-left rounded-full transition-all duration-200 border text-white hover:scale-105 active:scale-95"
                  style={{
                    backgroundColor: primaryColor,
                    color: 'white',
                    borderColor: primaryColor,
                  }}
                >
                  {reply.label}
                </button>
              ))}
            </div>
          )}

          {/* Input Area */}
          <div className="border-t border-gray-700 p-4" style={{ backgroundColor: backgroundColor }}>
            <div className="flex gap-2">
              <input
                ref={inputRef}
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Type a message..."
                className="flex-1 border border-gray-600 rounded-full px-4 py-2 text-sm focus:outline-none focus:ring-2 bg-gray-800 text-white placeholder-gray-500"
                style={{ focusRingColor: primaryColor }}
              />
              <button
                onClick={() => handleSendMessage(inputValue)}
                disabled={!inputValue.trim() || isLoading}
                className="rounded-full p-2 text-white transition-all duration-200 hover:opacity-90 disabled:opacity-50 hover:scale-110 bg-gradient-to-r from-cyan-500 to-blue-600"
                aria-label="Send message"
              >
                <svg
                  className="w-5 h-5"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M10.894 2.553a1 1 0 00-1.788 0l-7 14a1 1 0 001.169 1.409l5.951-2.965 5.951 2.965a1 1 0 001.169-1.409l-7-14z" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
