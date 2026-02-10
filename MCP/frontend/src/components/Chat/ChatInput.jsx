import { useState } from 'react';

export default function ChatInput({ onSend, disabled }) {
  const [input, setInput] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (input.trim() && !disabled) {
      onSend(input.trim());
      setInput('');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="p-4 border-t border-white/10 bg-white/5 backdrop-blur-sm">
      <div className="flex gap-2">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask about any algorithm..."
          disabled={disabled}
          className="flex-1 px-4 py-3 bg-white/10 text-white rounded-xl border border-white/15 focus:outline-none focus:border-emerald-500/50 focus:ring-1 focus:ring-emerald-500/30 disabled:opacity-50 text-sm placeholder-slate-500 transition-all duration-200"
        />
        <button
          type="submit"
          disabled={disabled || !input.trim()}
          className="px-5 py-3 bg-gradient-to-r from-emerald-500 to-cyan-500 hover:from-emerald-600 hover:to-cyan-600 disabled:from-slate-700 disabled:to-slate-700 disabled:text-slate-500 disabled:cursor-not-allowed text-white rounded-xl transition-all duration-200 font-medium shadow-lg shadow-emerald-500/20 hover:shadow-emerald-500/30 flex items-center gap-2"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 12L3.269 3.126A59.768 59.768 0 0121.485 12 59.77 59.77 0 013.27 20.876L5.999 12zm0 0h7.5" />
          </svg>
        </button>
      </div>
      {/* MCP Badge */}
      <div className="mt-3 text-center">
        <span className="inline-flex items-center gap-1.5 text-[10px] text-slate-500 bg-white/5 border border-white/5 px-2.5 py-1 rounded-full font-medium">
          <span className="text-xs">MCP</span>
          Powered by Model Context Protocol
        </span>
      </div>
    </form>
  );
}
