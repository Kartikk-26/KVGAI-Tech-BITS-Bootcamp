import { useState } from 'react';

export default function JSONViewer({ json, onContinue }) {
  const [isExpanded, setIsExpanded] = useState(true);

  const formatJSON = (obj) => {
    return JSON.stringify(obj, null, 2);
  };

  // Syntax highlighting for JSON
  const highlightJSON = (jsonString) => {
    return jsonString
      .replace(/"([^"]+)":/g, '<span class="text-purple-400">"$1"</span>:')
      .replace(/: "([^"]+)"/g, ': <span class="text-green-400">"$1"</span>')
      .replace(/: (\d+)/g, ': <span class="text-yellow-400">$1</span>')
      .replace(/: (true|false)/g, ': <span class="text-blue-400">$1</span>')
      .replace(/: (null)/g, ': <span class="text-gray-400">$1</span>');
  };

  return (
    <div className="h-full flex flex-col bg-gray-900">
      {/* Header */}
      <div className="bg-gray-800 px-4 py-3 border-b border-gray-700 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="text-2xl">📋</span>
          <div>
            <h2 className="text-lg font-semibold text-white">Generated JSON Schema</h2>
            <p className="text-xs text-gray-400">A2UI Protocol Response</p>
          </div>
        </div>
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="text-gray-400 hover:text-white text-sm"
        >
          {isExpanded ? 'Collapse' : 'Expand'}
        </button>
      </div>

      {/* JSON Content */}
      <div className="flex-1 overflow-auto p-4">
        {/* Agent Reply */}
        <div className="mb-4 bg-blue-600/20 border border-blue-500/30 rounded-lg p-4">
          <h3 className="text-sm font-semibold text-blue-400 mb-2">Agent Reply</h3>
          <p className="text-white">{json.reply}</p>
        </div>

        {/* Agent Thinking */}
        {json.thinking && (
          <div className="mb-4 bg-yellow-600/20 border border-yellow-500/30 rounded-lg p-4">
            <h3 className="text-sm font-semibold text-yellow-400 mb-2 flex items-center gap-2">
              <span>🧠</span> Agent Reasoning
            </h3>
            <p className="text-gray-300 text-sm italic">{json.thinking}</p>
          </div>
        )}

        {/* UI Schema */}
        <div className="bg-gray-800 rounded-lg border border-gray-700 overflow-hidden">
          <div className="bg-gray-700 px-4 py-2 flex items-center justify-between">
            <span className="text-sm font-medium text-gray-300">UI Schema</span>
            <div className="flex items-center gap-2">
              <span className="text-2xl">{json.ui?.icon || '📄'}</span>
              <span className="text-sm text-gray-400">{json.ui?.bookingType}</span>
            </div>
          </div>

          {isExpanded && (
            <pre className="p-4 text-sm overflow-x-auto">
              <code
                className="text-gray-300"
                dangerouslySetInnerHTML={{
                  __html: highlightJSON(formatJSON(json.ui))
                }}
              />
            </pre>
          )}
        </div>

        {/* Field Summary */}
        <div className="mt-4 bg-gray-800 rounded-lg border border-gray-700 p-4">
          <h3 className="text-sm font-semibold text-gray-300 mb-3">Fields Generated ({json.ui?.fields?.length || 0})</h3>
          <div className="flex flex-wrap gap-2">
            {json.ui?.fields?.map((field) => (
              <span
                key={field.id}
                className="px-3 py-1 bg-gray-700 rounded-full text-xs text-gray-300 flex items-center gap-1"
              >
                <span className="text-blue-400">{field.type}</span>
                <span className="text-gray-500">|</span>
                {field.label}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Continue Button */}
      <div className="p-4 bg-gray-800 border-t border-gray-700">
        <button
          onClick={onContinue}
          className="w-full py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg font-medium hover:from-blue-700 hover:to-purple-700 transition-all flex items-center justify-center gap-2"
        >
          <span>🎨</span> Render UI Form
        </button>
      </div>
    </div>
  );
}
