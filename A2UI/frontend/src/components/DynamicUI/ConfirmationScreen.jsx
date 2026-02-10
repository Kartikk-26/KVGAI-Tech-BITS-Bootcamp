export default function ConfirmationScreen({ confirmation, onNewBooking }) {
  const { bookingId, summary } = confirmation;

  return (
    <div className="flex flex-col items-center justify-center h-full p-8 bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
      {/* Success Icon */}
      <div className="mb-6 relative">
        <div className="w-24 h-24 bg-white/10 backdrop-blur-sm border border-white/15 rounded-2xl shadow-xl flex items-center justify-center">
          <span className="text-5xl">{summary.icon || '✅'}</span>
        </div>
        <div className="absolute -bottom-2 -right-2 w-9 h-9 bg-emerald-500 rounded-xl flex items-center justify-center shadow-lg shadow-emerald-500/30">
          <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
          </svg>
        </div>
      </div>

      {/* Title */}
      <h2 className="text-2xl font-bold text-white mb-2 text-center">{summary.title}</h2>

      {/* Booking Type Badge */}
      <span className="px-4 py-1.5 bg-emerald-500/15 text-emerald-400 rounded-lg text-sm font-medium mb-4 border border-emerald-500/20">
        {summary.bookingType}
      </span>

      {/* Booking ID */}
      <p className="text-sm text-slate-400 mb-6">
        Booking ID: <span className="font-mono font-bold text-blue-400 bg-blue-500/10 px-2 py-0.5 rounded">{bookingId}</span>
      </p>

      {/* Details Card */}
      <div className="w-full max-w-md bg-white/5 backdrop-blur-sm rounded-xl border border-white/10 p-6 mb-6">
        <h3 className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-4 flex items-center gap-2">
          <span>📋</span> Booking Details
        </h3>
        <div className="space-y-3">
          {summary.details?.map((detail, index) => (
            <div key={index} className="flex justify-between items-center py-2.5 border-b border-white/5 last:border-0">
              <span className="text-sm text-slate-400">{detail.label}</span>
              <span className="text-sm font-medium text-white">{detail.value}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex gap-4">
        <button
          onClick={onNewBooking}
          className="px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-xl font-semibold hover:from-blue-600 hover:to-purple-700 transition-all shadow-lg shadow-blue-500/20 hover:shadow-blue-500/30 flex items-center gap-2"
        >
          <span>➕</span> Make Another Booking
        </button>
      </div>

      {/* Footer Note */}
      <div className="mt-8 flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10">
        <span className="text-xs">⚡</span>
        <span className="text-xs text-slate-500 font-medium">Powered by A2UI Protocol</span>
      </div>
    </div>
  );
}
