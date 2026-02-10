import { useState, useEffect } from 'react';

const steps = [
  { id: 1, label: 'Receiving Request', icon: '📨' },
  { id: 2, label: 'Agent Processing', icon: '🤖' },
  { id: 3, label: 'Generating JSON Schema', icon: '📋' },
  { id: 4, label: 'Rendering UI', icon: '🎨' },
];

export default function ProcessingSteps({ currentStep, agentThinking }) {
  return (
    <div className="p-6 bg-gradient-to-br from-gray-900 to-gray-800 h-full overflow-y-auto">
      <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
        <span className="text-2xl">⚡</span> A2UI Processing Pipeline
      </h2>

      {/* Steps */}
      <div className="space-y-4 mb-8">
        {steps.map((step, index) => {
          const isActive = currentStep === step.id;
          const isCompleted = currentStep > step.id;
          const isPending = currentStep < step.id;

          return (
            <div
              key={step.id}
              className={`flex items-center gap-4 p-4 rounded-lg transition-all duration-300 ${
                isActive
                  ? 'bg-blue-600/20 border border-blue-500'
                  : isCompleted
                  ? 'bg-green-600/20 border border-green-500'
                  : 'bg-gray-700/30 border border-gray-600'
              }`}
            >
              {/* Step Number */}
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center text-lg font-bold ${
                  isActive
                    ? 'bg-blue-600 text-white animate-pulse'
                    : isCompleted
                    ? 'bg-green-600 text-white'
                    : 'bg-gray-600 text-gray-400'
                }`}
              >
                {isCompleted ? '✓' : step.icon}
              </div>

              {/* Step Label */}
              <div className="flex-1">
                <p
                  className={`font-medium ${
                    isActive
                      ? 'text-blue-400'
                      : isCompleted
                      ? 'text-green-400'
                      : 'text-gray-400'
                  }`}
                >
                  Step {step.id}: {step.label}
                </p>
                {isActive && (
                  <p className="text-xs text-gray-400 mt-1 flex items-center gap-2">
                    <span className="inline-block w-2 h-2 bg-blue-500 rounded-full animate-ping"></span>
                    Processing...
                  </p>
                )}
              </div>

              {/* Status */}
              <div className="text-sm">
                {isCompleted && <span className="text-green-400">Done</span>}
                {isActive && <span className="text-blue-400">Active</span>}
                {isPending && <span className="text-gray-500">Pending</span>}
              </div>
            </div>
          );
        })}
      </div>

      {/* Agent Thinking */}
      {agentThinking && currentStep >= 2 && (
        <div className="bg-gray-700/50 rounded-lg p-4 border border-gray-600">
          <h3 className="text-sm font-semibold text-yellow-400 mb-2 flex items-center gap-2">
            <span>🧠</span> Agent Reasoning
          </h3>
          <p className="text-sm text-gray-300 italic">"{agentThinking}"</p>
        </div>
      )}

      {/* Animation */}
      {currentStep > 0 && currentStep < 5 && (
        <div className="mt-6 flex justify-center">
          <div className="flex space-x-2">
            <div className="w-3 h-3 bg-blue-500 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
            <div className="w-3 h-3 bg-blue-500 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
            <div className="w-3 h-3 bg-blue-500 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
          </div>
        </div>
      )}
    </div>
  );
}
