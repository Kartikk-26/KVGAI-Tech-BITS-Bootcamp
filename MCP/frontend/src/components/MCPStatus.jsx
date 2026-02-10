export default function MCPStatus({ status }) {
  return (
    <div className="px-4 py-2.5 bg-white/5 backdrop-blur-sm border-b border-white/10">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="relative">
            <div className={`w-2 h-2 rounded-full ${status.connected ? 'bg-emerald-400' : 'bg-red-400'}`} />
            {status.connected && (
              <div className="absolute inset-0 w-2 h-2 rounded-full bg-emerald-400 animate-ping opacity-75" />
            )}
          </div>
          <span className="text-xs font-medium text-slate-400">
            MCP Server: <span className={status.connected ? 'text-emerald-400' : 'text-red-400'}>{status.connected ? 'Connected' : 'Disconnected'}</span>
          </span>
        </div>
        {status.connected && status.tools.length > 0 && (
          <div className="flex gap-1.5">
            {status.tools.map(tool => (
              <span
                key={tool}
                className="text-[10px] px-2 py-0.5 bg-emerald-500/10 text-emerald-400 rounded-md border border-emerald-500/20 font-medium"
              >
                {tool}
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
