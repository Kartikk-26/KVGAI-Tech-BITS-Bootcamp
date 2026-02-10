import { ChatContainer } from './components/Chat';
import { UIRenderer, ProcessingSteps, JSONViewer } from './components/DynamicUI';
import { SplitLayout } from './components/Layout';
import { useBookingAgent, STAGES } from './hooks/useBookingAgent';

function App() {
  const {
    messages,
    uiSchema,
    rawResponse,
    confirmation,
    stage,
    processingStep,
    agentThinking,
    isLoading,
    sendMessage,
    proceedToForm,
    submitBooking,
    resetBooking,
    startNewSession
  } = useBookingAgent();

  const handleNewBooking = () => {
    resetBooking();
    startNewSession();
  };

  // Determine what to show in the right panel based on stage
  const renderRightPanel = () => {
    switch (stage) {
      case STAGES.IDLE:
        return (
          <UIRenderer
            uiSchema={null}
            onSubmit={submitBooking}
            confirmation={null}
            onNewBooking={handleNewBooking}
          />
        );

      case STAGES.RECEIVING:
      case STAGES.PROCESSING:
        return (
          <ProcessingSteps
            currentStep={processingStep}
            agentThinking={agentThinking}
          />
        );

      case STAGES.JSON_READY:
        return (
          <JSONViewer
            json={rawResponse}
            onContinue={proceedToForm}
          />
        );

      case STAGES.RENDERING:
        return (
          <ProcessingSteps
            currentStep={processingStep}
            agentThinking={agentThinking}
          />
        );

      case STAGES.FORM_READY:
      case STAGES.SUBMITTING:
        return (
          <UIRenderer
            uiSchema={uiSchema}
            onSubmit={submitBooking}
            confirmation={null}
            onNewBooking={handleNewBooking}
          />
        );

      case STAGES.CONFIRMED:
        return (
          <UIRenderer
            uiSchema={uiSchema}
            onSubmit={submitBooking}
            confirmation={confirmation}
            onNewBooking={handleNewBooking}
          />
        );

      default:
        return (
          <UIRenderer
            uiSchema={uiSchema}
            onSubmit={submitBooking}
            confirmation={confirmation}
            onNewBooking={handleNewBooking}
          />
        );
    }
  };

  // Show split view when we're past the idle state
  const showUI = stage !== STAGES.IDLE;

  return (
    <SplitLayout
      showUI={showUI}
      leftPanel={
        <ChatContainer
          messages={messages}
          onSendMessage={sendMessage}
          isLoading={isLoading}
        />
      }
      rightPanel={renderRightPanel()}
    />
  );
}

export default App;
