import { useState, useEffect, useRef } from 'react';

export default function AlgoCanvas({ visualization }) {
  const [currentStep, setCurrentStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState(1000);
  const intervalRef = useRef(null);

  const totalSteps = visualization?.steps?.length || 0;

  useEffect(() => {
    if (isPlaying && currentStep < totalSteps - 1) {
      intervalRef.current = setTimeout(() => {
        setCurrentStep(prev => prev + 1);
      }, speed);
    } else if (currentStep >= totalSteps - 1) {
      setIsPlaying(false);
    }
    return () => clearTimeout(intervalRef.current);
  }, [isPlaying, currentStep, totalSteps, speed]);

  useEffect(() => {
    setCurrentStep(0);
    setIsPlaying(false);
  }, [visualization]);

  if (!visualization) return null;

  const step = visualization.steps[currentStep] || {};
  const { type } = visualization;

  return (
    <div className="h-full flex flex-col bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950">
      {/* Header */}
      <div className="p-5 border-b border-white/10 bg-gradient-to-r from-emerald-600/10 to-cyan-600/10 backdrop-blur-sm">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-bold text-white">{visualization.title}</h3>
            <p className="text-sm text-slate-400 mt-0.5">{visualization.description}</p>
          </div>
          <div className="flex gap-2 text-sm">
            <span className="px-3 py-1.5 bg-blue-500/10 text-blue-400 rounded-lg border border-blue-500/20 text-xs font-medium">
              Time: {visualization.complexity?.time || 'N/A'}
            </span>
            <span className="px-3 py-1.5 bg-purple-500/10 text-purple-400 rounded-lg border border-purple-500/20 text-xs font-medium">
              Space: {visualization.complexity?.space || 'N/A'}
            </span>
            <span className="px-3 py-1.5 bg-emerald-500/10 text-emerald-400 rounded-lg border border-emerald-500/20 text-xs font-medium capitalize">
              MCP: {visualization.algorithm}
            </span>
          </div>
        </div>
      </div>

      {/* Visualization Area */}
      <div className="flex-1 p-8 overflow-auto">
        {(type === 'array' || type === 'sorting' || type === 'searching') && (
          <ArrayVisualizer data={step.state || visualization.data} highlights={step.highlights} />
        )}
        {(type === 'dp' || type === 'table') && (
          <DPVisualizer data={step.state || visualization.data} highlights={step.highlights} variables={step.variables} />
        )}
        {type === 'matrix' && (
          <MatrixVisualizer data={step.state || visualization.data} highlights={step.highlights} />
        )}
        {(type === 'tree' || type === 'graph') && (
          <GraphVisualizer data={step.state || visualization.data} highlights={step.highlights} type={type} />
        )}
      </div>

      {/* Variables Display */}
      {step.variables && Object.keys(step.variables).length > 0 && (
        <div className="px-5 py-3 bg-white/5 backdrop-blur-sm border-t border-white/10">
          <div className="flex flex-wrap gap-4">
            {Object.entries(step.variables).map(([key, value]) => (
              <div key={key} className="flex items-center gap-2">
                <span className="text-xs text-slate-500 font-mono">{key}:</span>
                <span className="text-xs text-emerald-400 font-bold font-mono px-1.5 py-0.5 bg-emerald-500/10 rounded border border-emerald-500/15">{String(value)}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Step Description */}
      <div className="px-5 py-3.5 bg-white/5 border-t border-white/10">
        <div className="flex items-center justify-between">
          <span className="text-sm text-white font-medium">{step.description || 'Ready to start'}</span>
          <div className="flex gap-3">
            <div className="flex items-center gap-1.5">
              <div className="w-2.5 h-2.5 bg-yellow-400 rounded-sm"></div>
              <span className="text-[10px] text-slate-500 font-medium">Active</span>
            </div>
            <div className="flex items-center gap-1.5">
              <div className="w-2.5 h-2.5 bg-purple-500 rounded-sm"></div>
              <span className="text-[10px] text-slate-500 font-medium">Reference</span>
            </div>
            <div className="flex items-center gap-1.5">
              <div className="w-2.5 h-2.5 bg-green-500 rounded-sm"></div>
              <span className="text-[10px] text-slate-500 font-medium">Complete</span>
            </div>
          </div>
        </div>
      </div>

      {/* Controls */}
      <div className="p-4 bg-white/5 backdrop-blur-sm border-t border-white/10">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <button
              onClick={() => { setIsPlaying(false); setCurrentStep(0); }}
              className="p-2 bg-white/10 hover:bg-white/15 rounded-lg text-white border border-white/10 transition-all"
              title="Reset"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
              </svg>
            </button>
            <button
              onClick={() => currentStep > 0 && setCurrentStep(prev => prev - 1)}
              disabled={currentStep === 0}
              className="p-2 bg-white/10 hover:bg-white/15 disabled:opacity-30 disabled:cursor-not-allowed rounded-lg text-white border border-white/10 transition-all"
              title="Previous step"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <button
              onClick={() => setIsPlaying(!isPlaying)}
              disabled={currentStep >= totalSteps - 1 && !isPlaying}
              className={`p-2.5 ${isPlaying ? 'bg-yellow-500 shadow-yellow-500/20' : 'bg-gradient-to-r from-emerald-500 to-cyan-500 shadow-emerald-500/20'} hover:opacity-90 disabled:opacity-30 disabled:cursor-not-allowed rounded-lg text-white shadow-lg transition-all`}
              title={isPlaying ? 'Pause' : 'Play'}
            >
              {isPlaying ? (
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M6 4h4v16H6V4zm8 0h4v16h-4V4z" />
                </svg>
              ) : (
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M8 5v14l11-7z" />
                </svg>
              )}
            </button>
            <button
              onClick={() => currentStep < totalSteps - 1 && setCurrentStep(prev => prev + 1)}
              disabled={currentStep >= totalSteps - 1}
              className="p-2 bg-white/10 hover:bg-white/15 disabled:opacity-30 disabled:cursor-not-allowed rounded-lg text-white border border-white/10 transition-all"
              title="Next step"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>

          <div className="flex-1 mx-5">
            <input
              type="range"
              min="0"
              max={totalSteps - 1}
              value={currentStep}
              onChange={(e) => setCurrentStep(parseInt(e.target.value))}
              className="w-full h-1.5 bg-white/10 rounded-lg cursor-pointer accent-emerald-500 appearance-auto"
            />
            <div className="text-center text-xs text-slate-500 mt-1 font-medium">
              Step {currentStep + 1} of {totalSteps}
            </div>
          </div>

          <select
            value={speed}
            onChange={(e) => setSpeed(parseInt(e.target.value))}
            className="bg-white/10 text-white rounded-lg px-3 py-2 text-xs border border-white/15 focus:outline-none focus:border-emerald-500/50 cursor-pointer"
          >
            <option value={2000} className="bg-slate-900">0.5x</option>
            <option value={1000} className="bg-slate-900">1x</option>
            <option value={500} className="bg-slate-900">2x</option>
            <option value={250} className="bg-slate-900">4x</option>
          </select>
        </div>
      </div>
    </div>
  );
}

// Array Visualizer Component
function ArrayVisualizer({ data, highlights }) {
  if (!Array.isArray(data)) return null;
  const maxVal = Math.max(...data.filter(v => typeof v === 'number'), 1);

  const getColor = (index) => {
    if (!highlights) return 'from-blue-500 to-blue-400';
    if (highlights.completed?.includes(index)) return 'from-green-500 to-emerald-400';
    if (highlights.primary?.includes(index)) return 'from-yellow-400 to-amber-300';
    if (highlights.secondary?.includes(index)) return 'from-purple-500 to-violet-400';
    return 'from-blue-500 to-blue-400';
  };

  const getShadow = (index) => {
    if (!highlights) return 'shadow-blue-500/20';
    if (highlights.completed?.includes(index)) return 'shadow-green-500/30';
    if (highlights.primary?.includes(index)) return 'shadow-yellow-400/30';
    if (highlights.secondary?.includes(index)) return 'shadow-purple-500/30';
    return 'shadow-blue-500/20';
  };

  return (
    <div className="flex items-end justify-center gap-2 h-full">
      {data.map((value, index) => (
        <div key={index} className="flex flex-col items-center">
          <div
            className={`relative transition-all duration-300 rounded-t-lg bg-gradient-to-t ${getColor(index)} min-w-[50px] shadow-lg ${getShadow(index)}`}
            style={{ height: `${Math.max(40, (value / maxVal) * 250)}px` }}
          >
            <span className="absolute -top-7 left-1/2 -translate-x-1/2 text-white font-bold text-sm">
              {value}
            </span>
          </div>
          <span className="text-[10px] text-slate-600 mt-2 font-mono">[{index}]</span>
        </div>
      ))}
    </div>
  );
}

// DP Visualizer Component
function DPVisualizer({ data, highlights, variables }) {
  if (Array.isArray(data)) {
    const getColor = (index) => {
      if (!highlights) return 'from-blue-500 to-blue-400';
      if (highlights.completed?.includes(index)) return 'from-green-500 to-emerald-400';
      if (highlights.primary?.includes(index)) return 'from-yellow-400 to-amber-300';
      if (highlights.secondary?.includes(index)) return 'from-purple-500 to-violet-400';
      return 'from-blue-500 to-blue-400';
    };

    return (
      <div className="flex flex-col items-center justify-center h-full">
        <div className="flex gap-1.5">
          {data.map((value, index) => (
            <div key={index} className="flex flex-col items-center">
              <span className="text-[10px] text-slate-500 mb-1.5 font-mono">dp[{index}]</span>
              <div
                className={`w-14 h-14 flex items-center justify-center rounded-lg text-white font-bold text-lg transition-all duration-300 bg-gradient-to-br ${getColor(index)} shadow-lg`}
              >
                {value}
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="flex items-center justify-center h-full">
      <div className="bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-white/10">
        <pre className="text-slate-300 text-sm font-mono">{JSON.stringify(data, null, 2)}</pre>
      </div>
    </div>
  );
}

// Matrix Visualizer Component
function MatrixVisualizer({ data, highlights }) {
  if (!Array.isArray(data) || !Array.isArray(data[0])) return null;

  const isHighlighted = (row, col) => {
    if (!highlights?.primary) return false;
    return highlights.primary.some(([r, c]) => r === row && c === col);
  };

  return (
    <div className="flex items-center justify-center h-full">
      <div className="space-y-1.5">
        {data.map((row, rowIndex) => (
          <div key={rowIndex} className="flex gap-1.5">
            {row.map((cell, colIndex) => (
              <div
                key={colIndex}
                className={`w-12 h-12 flex items-center justify-center rounded-lg text-white font-bold transition-all duration-300 ${
                  isHighlighted(rowIndex, colIndex) ? 'bg-gradient-to-br from-yellow-400 to-amber-300 scale-110 shadow-lg shadow-yellow-400/30' : 'bg-gradient-to-br from-blue-500 to-blue-400 shadow-md shadow-blue-500/20'
                }`}
              >
                {cell}
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

// Graph/Tree Visualizer Component
function GraphVisualizer({ data, highlights, type }) {
  const nodes = data?.nodes || [];
  const edges = data?.edges || [];
  const visited = data?.visited || [];

  const getNodeFill = (nodeId) => {
    if (highlights?.completed?.includes(nodeId)) return '#22C55E';
    if (highlights?.primary?.includes(nodeId)) return '#FACC15';
    if (highlights?.secondary?.includes(nodeId)) return '#A855F7';
    if (visited.includes(nodeId)) return '#059669';
    return '#3B82F6';
  };

  const getNodeGlow = (nodeId) => {
    if (highlights?.primary?.includes(nodeId)) return 'drop-shadow(0 0 8px rgba(250, 204, 21, 0.5))';
    if (highlights?.completed?.includes(nodeId)) return 'drop-shadow(0 0 8px rgba(34, 197, 94, 0.5))';
    if (highlights?.secondary?.includes(nodeId)) return 'drop-shadow(0 0 8px rgba(168, 85, 247, 0.5))';
    return 'drop-shadow(0 0 4px rgba(59, 130, 246, 0.3))';
  };

  return (
    <div className="flex items-center justify-center h-full">
      <svg width="700" height="400" className="overflow-visible">
        {/* Edges */}
        {edges.map((edge, i) => {
          const fromNode = nodes.find(n => n.id === edge.from);
          const toNode = nodes.find(n => n.id === edge.to);
          if (!fromNode || !toNode) return null;
          return (
            <g key={i}>
              <line
                x1={fromNode.x}
                y1={fromNode.y}
                x2={toNode.x}
                y2={toNode.y}
                stroke="rgba(255,255,255,0.15)"
                strokeWidth="2"
              />
              {edge.weight && (
                <text
                  x={(fromNode.x + toNode.x) / 2}
                  y={(fromNode.y + toNode.y) / 2 - 10}
                  fill="#64748B"
                  fontSize="11"
                  fontWeight="600"
                  textAnchor="middle"
                  fontFamily="monospace"
                >
                  {edge.weight}
                </text>
              )}
            </g>
          );
        })}

        {/* Nodes */}
        {nodes.map((node) => (
          <g key={node.id} style={{ filter: getNodeGlow(node.id), transition: 'filter 0.3s' }}>
            <circle
              cx={node.x}
              cy={node.y}
              r="25"
              fill={getNodeFill(node.id)}
              style={{ transition: 'fill 0.3s' }}
            />
            <text
              x={node.x}
              y={node.y + 5}
              fill="white"
              fontSize="14"
              fontWeight="bold"
              textAnchor="middle"
              fontFamily="system-ui"
            >
              {node.value || node.id}
            </text>
          </g>
        ))}
      </svg>
    </div>
  );
}
