import { useState, useCallback } from 'react';

const API_BASE = 'http://localhost:3004/api';

// Processing stages
export const STAGES = {
  IDLE: 'idle',
  RECEIVING: 'receiving',
  PROCESSING: 'processing',
  JSON_READY: 'json_ready',
  RENDERING: 'rendering',
  FORM_READY: 'form_ready',
  SUBMITTING: 'submitting',
  CONFIRMED: 'confirmed'
};

export function useBookingAgent() {
  const [messages, setMessages] = useState([]);
  const [uiSchema, setUiSchema] = useState(null);
  const [rawResponse, setRawResponse] = useState(null);
  const [confirmation, setConfirmation] = useState(null);
  const [stage, setStage] = useState(STAGES.IDLE);
  const [processingStep, setProcessingStep] = useState(0);
  const [agentThinking, setAgentThinking] = useState(null);
  const [error, setError] = useState(null);

  const sendMessage = useCallback(async (content) => {
    setError(null);
    setRawResponse(null);
    setAgentThinking(null);

    // Stage 1: Receiving
    setStage(STAGES.RECEIVING);
    setProcessingStep(1);

    // Add user message
    const userMessage = { role: 'user', content };
    setMessages((prev) => [...prev, userMessage]);

    // Small delay for visual effect
    await new Promise(resolve => setTimeout(resolve, 500));

    // Stage 2: Processing
    setStage(STAGES.PROCESSING);
    setProcessingStep(2);

    try {
      const response = await fetch(`${API_BASE}/agent/process`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: content,
          history: messages.map((m) => ({ role: m.role, content: m.content }))
        })
      });

      if (!response.ok) {
        throw new Error('Failed to process message');
      }

      const data = await response.json();

      // Stage 3: JSON Ready
      setProcessingStep(3);
      setRawResponse(data);

      if (data.thinking) {
        setAgentThinking(data.thinking);
      }

      // Add agent reply
      if (data.reply) {
        setMessages((prev) => [...prev, { role: 'assistant', content: data.reply }]);
      }

      // Small delay before showing JSON
      await new Promise(resolve => setTimeout(resolve, 500));
      setStage(STAGES.JSON_READY);

    } catch (err) {
      console.error('Error sending message:', err);
      setError(err.message);
      setStage(STAGES.IDLE);
      setProcessingStep(0);
      setMessages((prev) => [
        ...prev,
        { role: 'assistant', content: 'Sorry, I encountered an error. Please try again.' }
      ]);
    }
  }, [messages]);

  const proceedToForm = useCallback(() => {
    // Stage 4: Rendering
    setProcessingStep(4);
    setStage(STAGES.RENDERING);

    // Small delay for animation
    setTimeout(() => {
      if (rawResponse?.ui) {
        setUiSchema(rawResponse.ui);
      }
      setStage(STAGES.FORM_READY);
    }, 800);
  }, [rawResponse]);

  const submitBooking = useCallback(async (bookingType, formData) => {
    setStage(STAGES.SUBMITTING);
    setError(null);

    try {
      const response = await fetch(`${API_BASE}/agent/confirm`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          bookingType,
          data: formData,
          title: uiSchema?.title,
          icon: uiSchema?.icon
        })
      });

      if (!response.ok) {
        throw new Error('Failed to confirm booking');
      }

      const data = await response.json();
      setConfirmation(data);
      setStage(STAGES.CONFIRMED);

      // Add confirmation message to chat
      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          content: `Great! Your ${bookingType} booking has been confirmed. Booking ID: ${data.bookingId}`
        }
      ]);
    } catch (err) {
      console.error('Error confirming booking:', err);
      setError(err.message);
      setStage(STAGES.FORM_READY);
    }
  }, [uiSchema]);

  const resetBooking = useCallback(() => {
    setUiSchema(null);
    setRawResponse(null);
    setConfirmation(null);
    setStage(STAGES.IDLE);
    setProcessingStep(0);
    setAgentThinking(null);
  }, []);

  const startNewSession = useCallback(() => {
    setMessages([]);
    setUiSchema(null);
    setRawResponse(null);
    setConfirmation(null);
    setError(null);
    setStage(STAGES.IDLE);
    setProcessingStep(0);
    setAgentThinking(null);
  }, []);

  return {
    messages,
    uiSchema,
    rawResponse,
    confirmation,
    stage,
    processingStep,
    agentThinking,
    error,
    sendMessage,
    proceedToForm,
    submitBooking,
    resetBooking,
    startNewSession,
    isLoading: [STAGES.RECEIVING, STAGES.PROCESSING, STAGES.RENDERING, STAGES.SUBMITTING].includes(stage)
  };
}
