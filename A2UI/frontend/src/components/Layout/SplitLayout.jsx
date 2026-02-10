export default function SplitLayout({ showUI, leftPanel, rightPanel }) {
  return (
    <div className="flex h-screen bg-slate-950">
      {/* Left Panel - Chat */}
      <div
        className={`transition-all duration-500 ease-in-out ${
          showUI ? 'w-1/2' : 'w-full'
        } h-full border-r border-white/10`}
      >
        {leftPanel}
      </div>

      {/* Right Panel - Dynamic UI */}
      <div
        className={`transition-all duration-500 ease-in-out overflow-hidden ${
          showUI ? 'w-1/2 opacity-100' : 'w-0 opacity-0'
        } h-full`}
      >
        {rightPanel}
      </div>
    </div>
  );
}
