import { useState, useEffect } from 'react';

const API_URL = 'http://localhost:3006';

export default function useVisualizer() {
  const [messages, setMessages] = useState([]);
  const [visualization, setVisualization] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [processingStage, setProcessingStage] = useState('');
  const [mcpStatus, setMcpStatus] = useState({ connected: false, tools: [] });

  // Check MCP connection on mount
  useEffect(() => {
    checkMCPStatus();
  }, []);

  const checkMCPStatus = async () => {
    try {
      const response = await fetch(`${API_URL}/health`);
      const data = await response.json();

      if (data.status === 'ok' && data.mcpConnected) {
        // Get available tools
        const toolsResponse = await fetch(`${API_URL}/api/tools`);
        const tools = await toolsResponse.json();

        setMcpStatus({
          connected: true,
          tools: tools.map(t => t.name)
        });
      }
    } catch (error) {
      console.error('Failed to check MCP status:', error);
      setMcpStatus({ connected: false, tools: [], error: error.message });
    }
  };

  const sendMessage = async (content) => {
    // Add user message
    setMessages(prev => [...prev, { role: 'user', content }]);
    setIsLoading(true);

    try {
      // Stage 1: Sending to LLM
      setProcessingStage('Analyzing request with Groq LLM...');
      await sleep(300);

      // Stage 2: Call API
      setProcessingStage('Calling MCP tools...');

      const response = await fetch(`${API_URL}/api/chat`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: content })
      });

      const data = await response.json();

      // Stage 3: Processing response
      setProcessingStage('Processing visualization data...');
      await sleep(200);

      // Add assistant message
      setMessages(prev => [...prev, {
        role: 'assistant',
        content: data.response,
        thinking: data.thinking,
        action: data.action
      }]);

      // Set visualization if available
      if (data.visualization) {
        setProcessingStage('Rendering visualization...');
        await sleep(300);
        setVisualization(data.visualization);
      }

    } catch (error) {
      console.error('Error:', error);
      setMessages(prev => [...prev, {
        role: 'assistant',
        content: 'Sorry, something went wrong. Make sure the backend is running.',
        error: true
      }]);
    } finally {
      setIsLoading(false);
      setProcessingStage('');
    }
  };

  return {
    messages,
    visualization,
    isLoading,
    processingStage,
    mcpStatus,
    sendMessage
  };
}

function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}
