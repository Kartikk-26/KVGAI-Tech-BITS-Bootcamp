/**
 * Wave Visualizer - Gemini-style audio wave animation
 * Creates smooth bezier curve waves that respond to audio
 */

class WaveVisualizer {
    constructor(canvasElement) {
        this.canvas = canvasElement;
        this.ctx = this.canvas.getContext('2d');
        this.animationId = null;
        this.isActive = false;

        // Wave parameters
        this.waves = 3;
        this.amplitude = 0;
        this.targetAmplitude = 0;
        this.phase = 0;
        this.currentSpeaker = null;

        // Color schemes for each speaker
        this.colors = {
            user: {
                primary: '#10B981',
                secondary: '#059669',
                glow: 'rgba(16, 185, 129, 0.25)'
            },
            general: {
                primary: '#3B82F6',
                secondary: '#60A5FA',
                glow: 'rgba(59, 130, 246, 0.25)'
            },
            secret: {
                primary: '#8B5CF6',
                secondary: '#C4B5FD',
                glow: 'rgba(139, 92, 246, 0.25)'
            },
            idle: {
                primary: '#27272A',
                secondary: '#3F3F46',
                glow: 'rgba(39, 39, 42, 0.15)'
            }
        };

        // Audio simulation (for TTS which doesn't provide audio data)
        this.simulatedAmplitude = 0;
        this.isSimulating = false;

        this.resize();
        window.addEventListener('resize', () => this.resize());
    }

    resize() {
        const rect = this.canvas.parentElement.getBoundingClientRect();
        this.canvas.width = rect.width * window.devicePixelRatio;
        this.canvas.height = rect.height * window.devicePixelRatio;
        this.canvas.style.width = rect.width + 'px';
        this.canvas.style.height = rect.height + 'px';
        this.ctx.scale(window.devicePixelRatio, window.devicePixelRatio);
        this.width = rect.width;
        this.height = rect.height;
    }

    start(speaker = 'idle') {
        this.currentSpeaker = speaker;
        this.isActive = true;
        if (!this.animationId) {
            this.animate();
        }
    }

    stop() {
        this.isActive = false;
        this.targetAmplitude = 0;
        this.isSimulating = false;
    }

    setSpeaker(speaker) {
        this.currentSpeaker = speaker;
    }

    startSimulation() {
        this.isSimulating = true;
        this.targetAmplitude = 0.6;
    }

    stopSimulation() {
        this.isSimulating = false;
        this.targetAmplitude = 0;
    }

    setAmplitude(value) {
        this.targetAmplitude = Math.min(1, Math.max(0, value));
    }

    animate() {
        this.animationId = requestAnimationFrame(() => this.animate());

        // Update phase for wave movement
        this.phase += 0.02;

        // Smooth amplitude transition
        const ampDiff = this.targetAmplitude - this.amplitude;
        this.amplitude += ampDiff * 0.1;

        // Simulate amplitude variation when speaking
        if (this.isSimulating) {
            this.simulatedAmplitude = 0.3 + Math.random() * 0.5;
            this.targetAmplitude = this.simulatedAmplitude;
        }

        this.draw();
    }

    draw() {
        const { ctx, width, height } = this;

        // Clear with fade effect
        ctx.fillStyle = 'rgba(10, 10, 15, 0.3)';
        ctx.fillRect(0, 0, width, height);

        // Get colors for current speaker
        const colorScheme = this.colors[this.currentSpeaker] || this.colors.idle;

        // Draw multiple wave layers
        for (let i = 0; i < this.waves; i++) {
            const waveAmplitude = this.amplitude * (30 + i * 10);
            const opacity = 0.8 - (i * 0.2);
            const phaseOffset = i * 0.5;

            this.drawWave(
                waveAmplitude,
                colorScheme,
                opacity,
                phaseOffset,
                i
            );
        }

        // Draw glow effect
        if (this.amplitude > 0.1) {
            this.drawGlow(colorScheme);
        }
    }

    drawWave(amplitude, colorScheme, opacity, phaseOffset, index) {
        const { ctx, width, height, phase } = this;
        const centerY = height / 2;

        ctx.beginPath();
        ctx.moveTo(0, centerY);

        // Draw smooth bezier curve
        const segments = 100;
        const segmentWidth = width / segments;

        for (let i = 0; i <= segments; i++) {
            const x = i * segmentWidth;
            const normalizedX = x / width;

            // Combine multiple sine waves for organic movement
            const wave1 = Math.sin((normalizedX * 4 + phase + phaseOffset) * Math.PI) * amplitude;
            const wave2 = Math.sin((normalizedX * 2 + phase * 0.7 + phaseOffset) * Math.PI) * amplitude * 0.5;
            const wave3 = Math.sin((normalizedX * 6 + phase * 1.3 + phaseOffset) * Math.PI) * amplitude * 0.3;

            // Apply envelope to fade at edges
            const envelope = Math.sin(normalizedX * Math.PI);
            const y = centerY + (wave1 + wave2 + wave3) * envelope;

            if (i === 0) {
                ctx.moveTo(x, y);
            } else {
                ctx.lineTo(x, y);
            }
        }

        // Create gradient
        const gradient = ctx.createLinearGradient(0, centerY - amplitude, 0, centerY + amplitude);
        gradient.addColorStop(0, colorScheme.primary);
        gradient.addColorStop(1, colorScheme.secondary);

        ctx.strokeStyle = gradient;
        ctx.lineWidth = 3 - index * 0.5;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        ctx.globalAlpha = opacity;
        ctx.stroke();
        ctx.globalAlpha = 1;
    }

    drawGlow(colorScheme) {
        const { ctx, width, height, amplitude } = this;
        const centerY = height / 2;
        const glowRadius = amplitude * 100;

        const gradient = ctx.createRadialGradient(
            width / 2, centerY, 0,
            width / 2, centerY, glowRadius
        );
        gradient.addColorStop(0, colorScheme.glow);
        gradient.addColorStop(1, 'transparent');

        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, width, height);
    }

    destroy() {
        if (this.animationId) {
            cancelAnimationFrame(this.animationId);
            this.animationId = null;
        }
        window.removeEventListener('resize', this.resize);
    }
}

// Export for use in app.js
window.WaveVisualizer = WaveVisualizer;
