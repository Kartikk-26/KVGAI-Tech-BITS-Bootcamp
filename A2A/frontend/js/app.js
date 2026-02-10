/**
 * Main Application - A2A Voice Demo (TMKOC Edition)
 * Fixed version with proper input locking to prevent infinite loops
 */

class A2AVoiceApp {
    constructor() {
        // Initialize components
        this.wsClient = null;
        this.stt = new SpeechToTextHandler();
        this.tts = new TextToSpeechHandler();
        this.visualizer = null;

        // DOM elements
        this.elements = {
            waveCanvas: document.getElementById('waveCanvas'),
            speakerBadge: document.getElementById('speakerBadge'),
            speakerName: document.getElementById('speakerName'),
            statusDot: document.querySelector('.status-dot'),
            statusText: document.getElementById('statusText'),
            transcriptBox: document.getElementById('transcriptBox'),
            transcriptText: document.getElementById('transcriptText'),
            chatPanel: document.getElementById('chatPanel'),
            askBtn: document.getElementById('askBtn'),
            stopBtn: document.getElementById('stopBtn'),
            resetBtn: document.getElementById('resetBtn'),
            connectionDot: document.querySelector('.connection-dot'),
            connectionStatus: document.getElementById('connectionStatus')
        };

        // State flags
        this.isProcessing = false;  // TRUE from user input until conversation ends
        this.isWaitingForInput = false;  // TRUE only when actively listening for user

        this.init();
    }

    async init() {
        // Initialize visualizer
        this.visualizer = new WaveVisualizer(this.elements.waveCanvas);
        this.visualizer.start('idle');

        // Setup event listeners
        this.setupButtonListeners();
        this.setupSTTListeners();
        this.setupTTSListeners();

        // Connect to WebSocket
        await this.connectWebSocket();

        // Initial state
        this.updateStatus('Click "Ask" to speak', 'idle');
    }

    async connectWebSocket() {
        const protocol = window.location.protocol === 'https:' ? 'wss:' : 'ws:';
        const wsUrl = `${protocol}//${window.location.host}/ws`;

        this.wsClient = new WebSocketClient(wsUrl);

        this.wsClient.on('connected', () => {
            this.updateConnectionStatus(true);
        });

        this.wsClient.on('disconnected', () => {
            this.updateConnectionStatus(false);
        });

        this.wsClient.on('message', (message) => {
            this.handleServerMessage(message);
        });

        try {
            await this.wsClient.connect();
        } catch (error) {
            console.error('Failed to connect to WebSocket:', error);
            this.updateConnectionStatus(false);
        }
    }

    setupButtonListeners() {
        // ASK button - Start listening for ONE input
        this.elements.askBtn.addEventListener('click', () => this.startListening());

        // STOP button - Cancel current operation
        this.elements.stopBtn.addEventListener('click', () => this.stopEverything());

        // RESET button - Clear chat
        this.elements.resetBtn.addEventListener('click', () => this.resetChat());
    }

    setupSTTListeners() {
        if (!this.stt.isSupported()) {
            this.elements.askBtn.disabled = true;
            this.elements.askBtn.querySelector('span').textContent = 'Not Supported';
            return;
        }

        this.stt.on('start', () => {
            this.isWaitingForInput = true;
            this.updateStatus('Listening... Speak now!', 'listening');
            this.visualizer.setSpeaker('user');
            this.visualizer.startSimulation();
            this.showSpeakerBadge('You', 'user');
        });

        this.stt.on('end', () => {
            this.isWaitingForInput = false;
            if (!this.isProcessing) {
                this.visualizer.stopSimulation();
                this.hideSpeakerBadge();
            }
        });

        this.stt.on('interim', (text) => {
            if (!this.isProcessing) {
                this.showTranscript(text);
            }
        });

        this.stt.on('result', (text) => {
            // CRITICAL: Ignore if already processing or suspended
            if (this.isProcessing || this.stt.isSuspended) {
                console.log('Ignoring result - already processing');
                return;
            }

            // ========== HARD LOCK STARTS HERE ==========
            this.isProcessing = true;
            this.stt.setSuspended(true);  // IMMEDIATELY suspend STT

            // Update UI
            this.hideTranscript();
            this.visualizer.stopSimulation();
            this.hideSpeakerBadge();
            this.elements.askBtn.disabled = true;
            this.elements.stopBtn.disabled = false;
            this.updateStatus('Processing...', 'speaking');

            // Add user message to chat
            this.addMessage('user', text);

            // Clear welcome message if present
            const welcome = this.elements.chatPanel.querySelector('.welcome-message');
            if (welcome) welcome.remove();

            // Send to server
            if (this.wsClient && this.wsClient.isConnected()) {
                this.wsClient.sendUserQuery(text);
            } else {
                this.unlockInput();
                this.updateStatus('Connection error', 'idle');
            }
        });

        this.stt.on('error', (error) => {
            console.error('STT error:', error);
            if (!this.isProcessing) {
                this.updateStatus('Mic error - Try again', 'idle');
                this.elements.askBtn.disabled = false;
            }
        });
    }

    setupTTSListeners() {
        this.tts.on('start', ({ agentType }) => {
            this.visualizer.setSpeaker(agentType);
            this.visualizer.startSimulation();

            const name = agentType === 'general' ? 'Atlas' : 'Cipher';
            this.showSpeakerBadge(name, agentType);
            this.updateStatus(`${name} speaking...`, 'speaking');
        });

        this.tts.on('end', ({ agentType }) => {
            // Don't unlock here - wait for conversation_end
        });

        this.tts.on('queueEmpty', () => {
            this.visualizer.stopSimulation();
            this.hideSpeakerBadge();
        });
    }

    startListening() {
        // Don't start if already processing
        if (this.isProcessing) {
            console.log('Cannot start - still processing');
            return;
        }

        // Clear any previous suspension
        this.stt.setSuspended(false);

        // Clear welcome message
        const welcome = this.elements.chatPanel.querySelector('.welcome-message');
        if (welcome) welcome.remove();

        // Start listening
        if (this.stt.start()) {
            this.elements.askBtn.disabled = true;
            this.elements.stopBtn.disabled = false;
        }
    }

    stopEverything() {
        // Stop TTS
        this.tts.stop();

        // Stop STT
        this.stt.forceStop();

        // Reset state
        this.unlockInput();
        this.visualizer.stopSimulation();
        this.visualizer.setSpeaker('idle');
        this.hideSpeakerBadge();
        this.hideTranscript();
        this.updateStatus('Stopped - Click "Ask" to speak', 'idle');
    }

    resetChat() {
        this.stopEverything();

        // Clear chat
        this.elements.chatPanel.innerHTML = `
            <div class="welcome-message">
                <p>Welcome to the A2A Protocol Demo</p>
                <p class="hint">Ask about AI trends, cybersecurity, cloud architecture, blockchain, and more to see agent delegation in action.</p>
            </div>
        `;

        // Reset server conversation
        if (this.wsClient && this.wsClient.isConnected()) {
            this.wsClient.resetConversation();
        }
    }

    handleServerMessage(message) {
        switch (message.type) {
            case 'agent_thinking':
                this.showThinking(message.agent);
                break;

            case 'agent_response':
                this.removeThinking();
                this.addMessage(message.agent, message.text);
                this.tts.speak(message.text, message.agent);
                break;

            case 'agent_consulting':
                this.addConsultingMessage();
                break;

            case 'conversation_end':
                // Wait for TTS to complete, then unlock
                this.waitForTTSComplete();
                break;

            case 'system':
                console.log('System message:', message.text);
                break;
        }
    }

    waitForTTSComplete() {
        const checkTTS = () => {
            if (!this.tts.isCurrentlySpeaking() && this.tts.queue.length === 0) {
                // TTS fully complete - NOW unlock input
                setTimeout(() => {
                    this.unlockInput();
                    this.updateStatus('Click "Ask" for another question', 'idle');
                    this.visualizer.setSpeaker('idle');
                }, 300);  // Small delay to ensure audio fully stopped
            } else {
                // Still speaking, check again
                setTimeout(checkTTS, 200);
            }
        };
        checkTTS();
    }

    unlockInput() {
        this.isProcessing = false;
        this.stt.setSuspended(false);
        this.elements.askBtn.disabled = false;
        this.elements.stopBtn.disabled = true;
    }

    addMessage(agent, text) {
        const messageDiv = document.createElement('div');
        messageDiv.className = `message ${agent}`;

        if (agent === 'user') {
            messageDiv.innerHTML = `
                <div class="message-content">${this.escapeHtml(text)}</div>
            `;
        } else {
            const agentName = agent === 'general' ? 'Atlas' : 'Cipher';
            const icon = agent === 'general' ? 'A' : 'C';

            messageDiv.innerHTML = `
                <div class="message-content">
                    <div class="message-header">
                        <span class="agent-icon">${icon}</span>
                        <span>${agentName}</span>
                    </div>
                    ${this.escapeHtml(text)}
                </div>
            `;
        }

        this.elements.chatPanel.appendChild(messageDiv);
        this.scrollToBottom();
    }

    addConsultingMessage() {
        const messageDiv = document.createElement('div');
        messageDiv.className = 'message system';
        messageDiv.innerHTML = `
            <div class="message-content" style="text-align: center; color: var(--text-muted); font-style: italic; font-size: 0.8rem;">
                Atlas is delegating to Cipher for specialist research...
            </div>
        `;
        this.elements.chatPanel.appendChild(messageDiv);
        this.scrollToBottom();
    }

    showThinking(agent) {
        const existing = this.elements.chatPanel.querySelector('.thinking-message');
        if (existing) return;

        const messageDiv = document.createElement('div');
        messageDiv.className = `message ${agent} thinking-message`;

        const agentName = agent === 'general' ? 'Atlas' : 'Cipher';
        const icon = agent === 'general' ? 'A' : 'C';

        messageDiv.innerHTML = `
            <div class="message-content">
                <div class="message-header">
                    <span class="agent-icon">${icon}</span>
                    <span>${agentName}</span>
                </div>
                <div class="thinking-indicator">
                    <span></span>
                    <span></span>
                    <span></span>
                </div>
            </div>
        `;

        this.elements.chatPanel.appendChild(messageDiv);
        this.scrollToBottom();
    }

    removeThinking() {
        const thinking = this.elements.chatPanel.querySelector('.thinking-message');
        if (thinking) {
            thinking.remove();
        }
    }

    showTranscript(text) {
        this.elements.transcriptBox.classList.remove('hidden');
        this.elements.transcriptText.textContent = text;
    }

    hideTranscript() {
        this.elements.transcriptBox.classList.add('hidden');
        this.elements.transcriptText.textContent = '';
    }

    showSpeakerBadge(name, type) {
        this.elements.speakerBadge.className = `speaker-badge ${type}`;
        this.elements.speakerName.textContent = name;
    }

    hideSpeakerBadge() {
        this.elements.speakerBadge.className = 'speaker-badge hidden';
    }

    updateStatus(text, state) {
        this.elements.statusText.textContent = text;
        this.elements.statusDot.className = `status-dot ${state}`;
    }

    updateConnectionStatus(connected) {
        const dot = this.elements.connectionDot;
        const status = this.elements.connectionStatus;

        if (connected) {
            dot.className = 'connection-dot connected';
            status.innerHTML = '<span class="connection-dot connected"></span><span>Connected</span>';
            status.classList.remove('fade-out');
            setTimeout(() => status.classList.add('fade-out'), 2000);
        } else {
            dot.className = 'connection-dot disconnected';
            status.innerHTML = '<span class="connection-dot disconnected"></span><span>Disconnected</span>';
            status.classList.remove('fade-out');
        }
    }

    scrollToBottom() {
        setTimeout(() => {
            this.elements.chatPanel.scrollTop = this.elements.chatPanel.scrollHeight;
        }, 50);
    }

    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }
}

// Initialize app when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    window.app = new A2AVoiceApp();

    // Workflow diagram modal
    const badge = document.getElementById('protocolBadge');
    const overlay = document.getElementById('workflowOverlay');
    const closeBtn = document.getElementById('workflowClose');
    if (badge && overlay) {
        badge.addEventListener('click', () => overlay.classList.add('open'));
        closeBtn.addEventListener('click', () => overlay.classList.remove('open'));
        overlay.addEventListener('click', (e) => {
            if (e.target === overlay) overlay.classList.remove('open');
        });
    }
});
