import React, { useState, useRef, useEffect } from 'react';
import { X, Send, Loader } from 'lucide-react';

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'bot';
  timestamp: Date;
}

export const Chatbot: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: "Woof! 🐕 Hi there! I'm Homies AI, your friendly learning assistant! Ask me anything about programming, data structures, algorithms, or any course topics!",
      sender: 'bot',
      timestamp: new Date()
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const sendMessage = async () => {
    if (!inputValue.trim() || isLoading) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text: inputValue,
      sender: 'user',
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    setIsLoading(true);

    try {
      const response = await fetch(
        `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/chatbot`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${import.meta.env.VITE_SUPABASE_ANON_KEY}`,
          },
          body: JSON.stringify({ question: inputValue })
        }
      );

      if (!response.ok) throw new Error('Failed to get response');

      const data = await response.json();

      const botMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: data.answer,
        sender: 'bot',
        timestamp: new Date()
      };

      setMessages(prev => [...prev, botMessage]);
    } catch (error) {
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: "Woof! Sorry, I'm having trouble connecting right now. Please try again! 🐕",
        sender: 'bot',
        timestamp: new Date()
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  return (
    <>
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="fixed bottom-6 right-6 bg-gradient-to-r from-orange-400 to-amber-500 text-white rounded-full p-4 shadow-2xl hover:shadow-3xl transition-all z-50 hover:scale-110 group"
          aria-label="Open chatbot"
        >
          <div className="relative w-12 h-12">
            <svg viewBox="0 0 64 64" className="w-12 h-12 animate-bounce">
              <circle cx="32" cy="28" r="20" fill="#8B4513" />
              <circle cx="32" cy="40" r="16" fill="#A0522D" />
              <circle cx="25" cy="24" r="3" fill="#000" />
              <circle cx="39" cy="24" r="3" fill="#000" />
              <ellipse cx="32" cy="30" rx="4" ry="5" fill="#000" />
              <path d="M 28 32 Q 32 36 36 32" stroke="#000" strokeWidth="2" fill="none" />
              <ellipse cx="18" cy="20" rx="8" ry="12" fill="#8B4513" />
              <ellipse cx="46" cy="20" rx="8" ry="12" fill="#8B4513" />
              <circle cx="25" cy="24" r="1.5" fill="#fff" opacity="0.7" />
              <circle cx="39" cy="24" r="1.5" fill="#fff" opacity="0.7" />
            </svg>
          </div>
        </button>
      )}

      {isOpen && (
        <div className="fixed bottom-6 right-6 w-96 h-[600px] bg-white rounded-3xl shadow-2xl z-50 flex flex-col overflow-hidden border-4 border-orange-200">
          <div className="bg-gradient-to-r from-orange-400 to-amber-500 p-6 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12">
                <svg viewBox="0 0 64 64" className="w-12 h-12">
                  <circle cx="32" cy="28" r="20" fill="#8B4513" />
                  <circle cx="32" cy="40" r="16" fill="#A0522D" />
                  <circle cx="25" cy="24" r="3" fill="#000" />
                  <circle cx="39" cy="24" r="3" fill="#000" />
                  <ellipse cx="32" cy="30" rx="4" ry="5" fill="#000" />
                  <path d="M 28 32 Q 32 36 36 32" stroke="#000" strokeWidth="2" fill="none" />
                  <ellipse cx="18" cy="20" rx="8" ry="12" fill="#8B4513" />
                  <ellipse cx="46" cy="20" rx="8" ry="12" fill="#8B4513" />
                  <circle cx="25" cy="24" r="1.5" fill="#fff" opacity="0.7" />
                  <circle cx="39" cy="24" r="1.5" fill="#fff" opacity="0.7" />
                </svg>
              </div>
              <div>
                <h3 className="font-black text-white text-xl">Homies AI</h3>
                <p className="text-white text-sm opacity-90">Your Learning Assistant</p>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="text-white hover:bg-white hover:bg-opacity-20 rounded-full p-2 transition-all"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-6 space-y-4 bg-gradient-to-b from-orange-50 to-white">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[80%] rounded-2xl px-4 py-3 ${
                    message.sender === 'user'
                      ? 'bg-gradient-to-r from-blue-500 to-blue-600 text-white'
                      : 'bg-white border-2 border-orange-200 text-gray-800'
                  }`}
                >
                  <p className="text-sm leading-relaxed whitespace-pre-wrap">{message.text}</p>
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-white border-2 border-orange-200 rounded-2xl px-4 py-3">
                  <Loader className="w-5 h-5 animate-spin text-orange-500" />
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          <div className="p-4 bg-white border-t-2 border-orange-200">
            <div className="flex gap-2">
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Ask me anything..."
                className="flex-1 px-4 py-3 border-2 border-orange-200 rounded-xl focus:outline-none focus:border-orange-400 transition-all"
                disabled={isLoading}
              />
              <button
                onClick={sendMessage}
                disabled={isLoading || !inputValue.trim()}
                className="bg-gradient-to-r from-orange-400 to-amber-500 text-white px-5 py-3 rounded-xl hover:shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Send className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
