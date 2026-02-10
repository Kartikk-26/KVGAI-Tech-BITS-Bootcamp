import { useEffect, useRef } from 'react';
import MessageBubble from './MessageBubble';
import ChatInput from './ChatInput';

export default function ChatContainer({ messages, onSendMessage, isLoading }) {
  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const quickActions = [
    { label: 'Flight to Mumbai', icon: '✈️', msg: 'Book a flight to Mumbai' },
    { label: 'Train Ticket', icon: '🚂', msg: 'Book a train ticket' },
    { label: 'Hotel in Goa', icon: '🏨', msg: 'Book a hotel in Goa' },
    { label: 'Movie Ticket', icon: '🎬', msg: 'Book a movie ticket' },
    { label: 'Book a Cab', icon: '🚕', msg: 'Book a cab' },
    { label: 'Doctor Visit', icon: '👨‍⚕️', msg: 'Schedule a doctor appointment' },
  ];

  return (
    <div className="flex flex-col h-full bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950">
      {/* Header */}
      <div className="px-6 py-4 border-b border-white/10 bg-white/5 backdrop-blur-sm">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center shadow-lg shadow-blue-500/20">
            <span className="text-lg">🤖</span>
          </div>
          <div>
            <h2 className="font-bold text-white text-base">A2UI Booking Agent</h2>
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse"></span>
              <span className="text-xs text-emerald-400 font-medium">Online</span>
            </div>
          </div>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-5 py-6">
        {messages.length === 0 && (
          <div className="flex flex-col items-center justify-center h-full text-center">
            {/* Hero Icon */}
            <div className="relative mb-6">
              <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-blue-500/20 to-purple-600/20 border border-white/10 flex items-center justify-center">
                <span className="text-4xl">⚡</span>
              </div>
              <div className="absolute -bottom-1 -right-1 w-6 h-6 rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
                <span className="text-xs">✨</span>
              </div>
            </div>

            <h3 className="text-xl font-bold text-white mb-2">
              What would you like to book?
            </h3>
            <p className="text-sm text-slate-400 mb-8 max-w-xs">
              Tell me what you need and I'll generate a dynamic booking form powered by AI
            </p>

            {/* Quick Action Chips */}
            <div className="grid grid-cols-2 gap-2.5 w-full max-w-sm">
              {quickActions.map((action) => (
                <button
                  key={action.msg}
                  onClick={() => onSendMessage(action.msg)}
                  className="flex items-center gap-2.5 px-4 py-3 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 hover:border-white/20 transition-all duration-200 text-left group"
                >
                  <span className="text-lg group-hover:scale-110 transition-transform">{action.icon}</span>
                  <span className="text-sm text-slate-300 group-hover:text-white transition-colors">{action.label}</span>
                </button>
              ))}
            </div>

            {/* Powered by badge */}
            <div className="mt-8 flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10">
              <span className="text-xs">⚡</span>
              <span className="text-xs text-slate-500 font-medium">Powered by A2UI Protocol</span>
            </div>
          </div>
        )}

        {messages.map((msg, index) => (
          <MessageBubble key={index} message={msg.content} isUser={msg.role === 'user'} />
        ))}

        {isLoading && (
          <div className="flex justify-start mb-4">
            <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/10 px-5 py-3 rounded-2xl rounded-bl-md">
              <div className="flex space-x-1.5">
                <div className="w-2 h-2 bg-blue-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                <div className="w-2 h-2 bg-purple-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                <div className="w-2 h-2 bg-blue-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
              </div>
              <span className="text-xs text-slate-400 ml-1">Generating form...</span>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <ChatInput onSend={onSendMessage} disabled={isLoading} />
    </div>
  );
}
