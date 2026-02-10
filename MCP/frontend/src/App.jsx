import { useState } from 'react';
import ChatContainer from './components/Chat/ChatContainer';
import AlgoCanvas from './components/Canvas/AlgoCanvas';
import MCPStatus from './components/MCPStatus';
import useVisualizer from './hooks/useVisualizer';
import './App.css';

export default function App() {
  const {
    messages,
    visualization,
    isLoading,
    processingStage,
    mcpStatus,
    sendMessage
  } = useVisualizer();

  return (
    <div className="h-screen flex bg-slate-950">
      {/* Left Panel - Chat */}
      <div className={`flex flex-col transition-all duration-500 ease-in-out ${
        visualization ? 'w-1/3 border-r border-white/10' : 'w-full max-w-2xl mx-auto'
      }`}>
        <MCPStatus status={mcpStatus} />
        <ChatContainer
          messages={messages}
          onSendMessage={sendMessage}
          isLoading={isLoading}
          processingStage={processingStage}
        />
      </div>

      {/* Right Panel - Visualization */}
      {visualization && (
        <div className="flex-1 animate-fade-in">
          <AlgoCanvas visualization={visualization} />
        </div>
      )}
    </div>
  );
}
