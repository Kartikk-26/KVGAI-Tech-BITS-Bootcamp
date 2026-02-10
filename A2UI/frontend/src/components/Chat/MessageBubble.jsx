export default function MessageBubble({ message, isUser }) {
  return (
    <div className={`flex ${isUser ? 'justify-end' : 'justify-start'} mb-4`}>
      {/* Agent avatar */}
      {!isUser && (
        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center mr-2.5 mt-1 shrink-0 shadow-md shadow-blue-500/20">
          <span className="text-xs">🤖</span>
        </div>
      )}

      <div
        className={`max-w-[75%] px-4 py-3 ${
          isUser
            ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-2xl rounded-br-md shadow-lg shadow-blue-500/15'
            : 'bg-white/10 backdrop-blur-sm text-slate-200 rounded-2xl rounded-bl-md border border-white/10'
        }`}
      >
        <p className="text-sm leading-relaxed">{message}</p>
      </div>

      {/* User avatar */}
      {isUser && (
        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center ml-2.5 mt-1 shrink-0 shadow-md shadow-emerald-500/20">
          <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>
          </svg>
        </div>
      )}
    </div>
  );
}
