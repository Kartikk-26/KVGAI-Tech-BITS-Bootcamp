import { useEffect, useRef } from 'react';
import ChatInput from './ChatInput';

export default function ChatContainer({ messages, onSendMessage, isLoading, processingStage }) {
  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  return (
    <div className="flex flex-col flex-1 bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950">
      {/* Header */}
      <div className="px-5 py-4 border-b border-white/10 bg-gradient-to-r from-emerald-600/10 to-blue-600/10 backdrop-blur-sm">
        <div className="flex items-center gap-3">
          <div className="relative">
            <div className="w-11 h-11 bg-gradient-to-br from-emerald-500 to-cyan-500 rounded-xl flex items-center justify-center shadow-lg shadow-emerald-500/20">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
            </div>
            <div className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 bg-emerald-400 rounded-full border-2 border-slate-900" />
          </div>
          <div>
            <h2 className="font-bold text-white text-sm">Algorithm Visualizer</h2>
            <p className="text-[11px] text-slate-400 flex items-center gap-1.5">
              <span className="inline-flex items-center gap-1 px-1.5 py-0.5 bg-white/5 rounded text-[10px] text-emerald-400 font-medium border border-white/5">MCP</span>
              Model Context Protocol
            </p>
          </div>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.length === 0 && (
          <div className="text-center py-6">
            {/* Hero Icon */}
            <div className="mb-5 flex justify-center">
              <div className="w-20 h-20 bg-gradient-to-br from-emerald-500/15 to-cyan-500/15 border border-white/10 rounded-2xl flex items-center justify-center animate-float">
                <span className="text-4xl">MCP</span>
              </div>
            </div>

            {/* MCP Info Card */}
            <div className="mb-6 p-4 bg-white/5 backdrop-blur-sm rounded-xl border border-white/10">
              <div className="flex items-center justify-center gap-2 mb-2">
                <div className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                <h3 className="text-emerald-400 font-semibold text-sm">Real MCP Integration</h3>
              </div>
              <p className="text-xs text-slate-400 leading-relaxed">
                This app uses the actual Model Context Protocol. The backend connects to an MCP server
                that exposes algorithm visualization tools. Groq LLM understands your request and calls the appropriate MCP tool.
              </p>
            </div>

            {/* Example Queries */}
            <p className="text-xs text-slate-500 font-medium uppercase tracking-wider mb-3">Try these examples</p>
            <div className="grid grid-cols-1 gap-1.5">
              {[
                { text: "Show me bubble sort", icon: "sort" },
                { text: "Visualize binary search", icon: "search" },
                { text: "Fibonacci using dynamic programming", icon: "dp" },
                { text: "Two pointers for finding pairs", icon: "array" },
                { text: "Kadane's algorithm", icon: "array" },
                { text: "BFS graph traversal", icon: "graph" },
                { text: "What algorithms do you support?", icon: "list" }
              ].map((example, i) => (
                <button
                  key={i}
                  onClick={() => onSendMessage(example.text)}
                  className="group flex items-center gap-3 w-full text-left px-3.5 py-2.5 bg-white/5 hover:bg-white/10 rounded-lg text-sm text-slate-300 transition-all duration-200 border border-transparent hover:border-white/10"
                >
                  <span className="w-7 h-7 rounded-lg bg-gradient-to-br from-emerald-500/20 to-cyan-500/20 flex items-center justify-center text-xs shrink-0">
                    {example.icon === 'sort' && '↕'}
                    {example.icon === 'search' && '🔍'}
                    {example.icon === 'dp' && '📊'}
                    {example.icon === 'array' && '[ ]'}
                    {example.icon === 'graph' && '🔗'}
                    {example.icon === 'list' && '📋'}
                  </span>
                  <span className="group-hover:text-white transition-colors">{example.text}</span>
                  <svg className="w-4 h-4 text-slate-600 group-hover:text-emerald-400 ml-auto transition-colors shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              ))}
            </div>
          </div>
        )}

        {messages.map((msg, index) => (
          <div
            key={index}
            className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'} gap-2.5`}
          >
            {/* Bot Avatar */}
            {msg.role !== 'user' && (
              <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-emerald-500 to-cyan-500 flex items-center justify-center shrink-0 mt-1 shadow-md shadow-emerald-500/20">
                <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
            )}

            <div
              className={`max-w-[85%] px-4 py-3 rounded-2xl ${
                msg.role === 'user'
                  ? 'bg-gradient-to-r from-emerald-600 to-cyan-600 text-white rounded-br-md shadow-lg shadow-emerald-500/15'
                  : 'bg-white/10 backdrop-blur-sm text-slate-200 rounded-bl-md border border-white/10'
              }`}
            >
              {msg.thinking && (
                <div className="text-xs text-slate-400 mb-2 italic border-b border-white/10 pb-2 flex items-center gap-1.5">
                  <svg className="w-3 h-3 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                  </svg>
                  {msg.thinking}
                </div>
              )}
              {msg.action && msg.action !== 'respond' && (
                <div className="text-xs mb-2 flex items-center gap-1.5">
                  <span className="px-2 py-0.5 bg-emerald-500/15 text-emerald-400 rounded-md border border-emerald-500/20 font-medium">
                    MCP Tool: {msg.action}
                  </span>
                </div>
              )}
              <p className="text-sm leading-relaxed">{msg.content}</p>
            </div>

            {/* User Avatar */}
            {msg.role === 'user' && (
              <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center shrink-0 mt-1 shadow-md shadow-blue-500/20">
                <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
              </div>
            )}
          </div>
        ))}

        {/* Processing Indicator */}
        {isLoading && (
          <div className="flex justify-start gap-2.5">
            <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-emerald-500 to-cyan-500 flex items-center justify-center shrink-0 mt-1 shadow-md shadow-emerald-500/20">
              <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
            </div>
            <div className="bg-white/10 backdrop-blur-sm px-4 py-3 rounded-2xl rounded-bl-md border border-white/10">
              <div className="flex items-center gap-3">
                <div className="flex space-x-1">
                  <div className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                  <div className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                  <div className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
                </div>
                <span className="text-xs text-slate-400 font-medium">
                  {processingStage || 'Processing...'}
                </span>
              </div>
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
