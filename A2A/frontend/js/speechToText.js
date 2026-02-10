/**
 * Speech-to-Text Handler using Web Speech API
 * Fixed version with proper suspension to prevent infinite loops
 */

class SpeechToTextHandler {
    constructor() {
        // Check browser support
        const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;

        if (!SpeechRecognition) {
            console.error('Speech Recognition not supported in this browser');
            this.supported = false;
            return;
        }

        this.supported = true;
        this.recognition = new SpeechRecognition();
        this.isListening = false;
        this.isSuspended = false;  // CRITICAL: Lock flag to prevent input during TTS
        this.listeners = {};

        // Configure recognition - NOT continuous, single utterance only
        this.recognition.continuous = false;  // Changed from true - single input only
        this.recognition.interimResults = true;
        this.recognition.lang = 'en-US';
        this.recognition.maxAlternatives = 1;

        this.setupEventHandlers();
    }

    setupEventHandlers() {
        this.recognition.onstart = () => {
            this.isListening = true;
            this.emit('start');
        };

        this.recognition.onend = () => {
            this.isListening = false;
            this.emit('end');
            // NO auto-restart - completely removed
        };

        this.recognition.onerror = (event) => {
            console.error('Speech recognition error:', event.error);
            this.isListening = false;
            this.emit('error', event.error);
            // NO auto-restart on any error - completely removed
        };

        this.recognition.onresult = (event) => {
            // CRITICAL: If suspended, ignore ALL results
            if (this.isSuspended) {
                console.log('STT suspended - ignoring result');
                return;
            }

            let interimTranscript = '';
            let finalTranscript = '';

            for (let i = event.resultIndex; i < event.results.length; i++) {
                const transcript = event.results[i][0].transcript;

                if (event.results[i].isFinal) {
                    finalTranscript += transcript;
                } else {
                    interimTranscript += transcript;
                }
            }

            // Emit interim results for live display
            if (interimTranscript && !this.isSuspended) {
                this.emit('interim', interimTranscript);
            }

            // Emit final results for processing
            if (finalTranscript && !this.isSuspended) {
                this.emit('result', finalTranscript.trim());
            }
        };
    }

    start() {
        if (!this.supported) {
            console.error('Speech recognition not supported');
            return false;
        }

        // CRITICAL: Don't start if suspended
        if (this.isSuspended) {
            console.log('STT is suspended - cannot start');
            return false;
        }

        if (this.isListening) {
            return true;
        }

        try {
            this.recognition.start();
            return true;
        } catch (error) {
            console.error('Failed to start speech recognition:', error);
            return false;
        }
    }

    stop() {
        if (this.isListening) {
            try {
                this.recognition.stop();
            } catch(e) {}
        }
        this.isListening = false;
    }

    // CRITICAL: Force stop using abort() - more aggressive than stop()
    forceStop() {
        this.isListening = false;
        try {
            this.recognition.abort();  // abort() is more forceful than stop()
        } catch(e) {}
    }

    // CRITICAL: Suspend/Resume methods for TTS coordination
    setSuspended(suspended) {
        this.isSuspended = suspended;
        console.log(`STT suspended: ${suspended}`);

        if (suspended) {
            this.forceStop();  // Immediately kill recognition when suspended
        }
    }

    on(event, callback) {
        if (!this.listeners[event]) {
            this.listeners[event] = [];
        }
        this.listeners[event].push(callback);
    }

    off(event, callback) {
        if (this.listeners[event]) {
            this.listeners[event] = this.listeners[event].filter(cb => cb !== callback);
        }
    }

    emit(event, data) {
        // Don't emit anything if suspended (extra safety)
        if (this.isSuspended && (event === 'result' || event === 'interim')) {
            return;
        }
        if (this.listeners[event]) {
            this.listeners[event].forEach(callback => callback(data));
        }
    }

    isSupported() {
        return this.supported;
    }
}

// Export for use in app.js
window.SpeechToTextHandler = SpeechToTextHandler;
