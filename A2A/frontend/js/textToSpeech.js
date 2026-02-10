/**
 * Text-to-Speech Handler using Web Speech API
 * Speaks agent responses with different voices for each agent
 */

class TextToSpeechHandler {
    constructor() {
        this.synth = window.speechSynthesis;
        this.voices = [];
        this.queue = [];
        this.isSpeaking = false;
        this.currentSpeaker = null;
        this.listeners = {};

        // Separate voice preferences for each agent
        this.preferredVoices = {
            general: null,  // Jethalal's voice
            secret: null    // Iyer's voice
        };

        // Voice configurations for each agent - MUST BE DIFFERENT!
        this.voiceConfigs = {
            general: {
                // Jethalal - Male voice, higher pitch, faster (excited Gujarati style)
                voiceNames: [
                    'Rishi',                    // Apple Indian English Male
                    'Microsoft Hemant',         // Microsoft Hindi Male
                    'Google UK English Male',
                    'Microsoft David',
                    'Alex',
                    'Daniel'
                ],
                lang: 'en-IN',
                pitch: 1.15,   // Higher pitch - excited Jethalal
                rate: 1.0,    // Normal speed
                volume: 1.0
            },
            secret: {
                // Iyer - Different voice, lower pitch, slower (calm South Indian style)
                voiceNames: [
                    'Veena',                    // Apple Indian English Female (different from Rishi)
                    'Microsoft Heera',          // Microsoft Hindi Female
                    'Google UK English Female',
                    'Microsoft Zira',
                    'Samantha',
                    'Karen'
                ],
                lang: 'en-IN',
                pitch: 0.85,   // Lower pitch - calm Iyer
                rate: 0.88,    // Slightly slower - thoughtful
                volume: 1.0
            },
            user: {
                voiceNames: ['Google US English', 'Microsoft David', 'Alex'],
                lang: 'en-US',
                pitch: 1.0,
                rate: 1.0,
                volume: 1.0
            }
        };

        this.loadVoices();
    }

    loadVoices() {
        // Chrome loads voices asynchronously
        if (this.synth.onvoiceschanged !== undefined) {
            this.synth.onvoiceschanged = () => {
                this.voices = this.synth.getVoices();
                this.emit('voicesLoaded', this.voices);
            };
        }

        // Try to get voices immediately (Firefox)
        this.voices = this.synth.getVoices();
    }

    setPreferredVoice(voiceName, agentType = null) {
        if (agentType) {
            // Set voice for specific agent
            this.preferredVoices[agentType] = voiceName;
            console.log(`${agentType} voice set to: ${voiceName}`);
        } else {
            // Set voice for all agents (legacy behavior)
            this.preferredVoices.general = voiceName;
            this.preferredVoices.secret = voiceName;
            console.log(`All voices set to: ${voiceName}`);
        }
    }

    getVoiceForAgent(agentType) {
        const config = this.voiceConfigs[agentType] || this.voiceConfigs.general;

        // If user selected a preferred voice for this specific agent, use it
        const preferredVoiceName = this.preferredVoices[agentType];
        if (preferredVoiceName) {
            const preferredVoice = this.voices.find(v => v.name === preferredVoiceName);
            if (preferredVoice) {
                console.log(`Using preferred voice for ${agentType}: ${preferredVoice.name}`);
                return preferredVoice;
            }
        }

        // Try to find a voice from the config list for this agent
        for (const voiceName of config.voiceNames) {
            const voice = this.voices.find(v =>
                v.name.includes(voiceName) ||
                v.name.toLowerCase().includes(voiceName.toLowerCase())
            );
            if (voice) {
                // Make sure we don't use the same voice as the other agent
                const otherAgentType = agentType === 'general' ? 'secret' : 'general';
                const otherVoice = this.preferredVoices[otherAgentType];
                if (voice.name !== otherVoice) {
                    console.log(`Using voice for ${agentType}: ${voice.name} (${voice.lang})`);
                    return voice;
                }
            }
        }

        // Try to find different voices based on agent type
        if (agentType === 'general') {
            // For Jethalal - prefer male voices
            const maleVoice = this.voices.find(v =>
                v.name.toLowerCase().includes('male') ||
                v.name.includes('David') ||
                v.name.includes('Rishi') ||
                v.name.includes('Alex') ||
                v.name.includes('Daniel')
            );
            if (maleVoice) return maleVoice;
        } else if (agentType === 'secret') {
            // For Iyer - prefer female or different male voice
            const differentVoice = this.voices.find(v =>
                v.name.toLowerCase().includes('female') ||
                v.name.includes('Veena') ||
                v.name.includes('Samantha') ||
                v.name.includes('Zira') ||
                v.name.includes('Karen')
            );
            if (differentVoice) return differentVoice;
        }

        // Try to find voice by language code (en-IN for Indian English)
        const indianVoice = this.voices.find(v =>
            v.lang === 'en-IN' || v.lang === 'hi-IN' || v.lang.includes('IN')
        );
        if (indianVoice) {
            return indianVoice;
        }

        // Fallback: find any English voice, but try to get different ones
        const englishVoices = this.voices.filter(v => v.lang.startsWith('en'));
        if (englishVoices.length > 1) {
            // Return different voice based on agent type
            const index = agentType === 'general' ? 0 : 1;
            return englishVoices[index];
        } else if (englishVoices.length === 1) {
            return englishVoices[0];
        }

        // Last resort: first available voice
        return this.voices[0] || null;
    }

    speak(text, agentType = 'general') {
        return new Promise((resolve, reject) => {
            if (!this.synth) {
                reject(new Error('Speech synthesis not supported'));
                return;
            }

            // Add to queue
            this.queue.push({ text, agentType, resolve, reject });

            // Process queue if not already speaking
            if (!this.isSpeaking) {
                this.processQueue();
            }
        });
    }

    processQueue() {
        if (this.queue.length === 0) {
            this.isSpeaking = false;
            this.currentSpeaker = null;
            this.emit('queueEmpty');
            return;
        }

        this.isSpeaking = true;
        const { text, agentType, resolve, reject } = this.queue.shift();
        this.currentSpeaker = agentType;

        const utterance = new SpeechSynthesisUtterance(text);
        const config = this.voiceConfigs[agentType] || this.voiceConfigs.general;

        // Set voice
        const voice = this.getVoiceForAgent(agentType);
        if (voice) {
            utterance.voice = voice;
            utterance.lang = voice.lang;  // Match language to voice
        } else {
            utterance.lang = config.lang || 'en-IN';  // Default to Indian English
        }

        // Set parameters
        utterance.pitch = config.pitch;
        utterance.rate = config.rate;
        utterance.volume = config.volume;

        // Event handlers
        utterance.onstart = () => {
            this.emit('start', { text, agentType });
        };

        utterance.onend = () => {
            this.emit('end', { text, agentType });
            resolve();
            this.processQueue();
        };

        utterance.onerror = (event) => {
            console.error('TTS error:', event.error);
            this.emit('error', event.error);
            reject(event.error);
            this.processQueue();
        };

        utterance.onboundary = (event) => {
            // Emit for visualization sync
            this.emit('boundary', { charIndex: event.charIndex, name: event.name });
        };

        // Speak
        this.synth.speak(utterance);
    }

    stop() {
        this.synth.cancel();
        this.queue = [];
        this.isSpeaking = false;
        this.currentSpeaker = null;
        this.emit('stopped');
    }

    pause() {
        if (this.isSpeaking) {
            this.synth.pause();
            this.emit('paused');
        }
    }

    resume() {
        if (this.synth.paused) {
            this.synth.resume();
            this.emit('resumed');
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
        if (this.listeners[event]) {
            this.listeners[event].forEach(callback => callback(data));
        }
    }

    getCurrentSpeaker() {
        return this.currentSpeaker;
    }

    isCurrentlySpeaking() {
        return this.isSpeaking;
    }
}

// Export for use in app.js
window.TextToSpeechHandler = TextToSpeechHandler;
