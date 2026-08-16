/**
 * Web Audio Synthesizer & Audio Controller
 * Provides real-time ambient piano/music-box chime playback for the birthday website
 * with zero external dependencies, while smoothly supporting local MP3s if present.
 */

class BirthdayAudioEngine {
  private ctx: AudioContext | null = null;
  private isPlaying = false;
  private timer: number | null = null;
  private audioEl: HTMLAudioElement | null = null;
  private useNativeAudio = false;
  private volume = 0.45;

  constructor() {
    // Lazy initialize on user interaction
  }

  private initContext() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  public async toggleMusic(mp3Path?: string): Promise<boolean> {
    if (this.isPlaying) {
      this.stop();
      return false;
    } else {
      await this.play(mp3Path);
      return true;
    }
  }

  public async play(mp3Path?: string): Promise<void> {
    this.initContext();
    this.isPlaying = true;

    // Try playing real MP3 first if provided
    if (mp3Path) {
      try {
        if (!this.audioEl) {
          this.audioEl = new Audio(mp3Path);
          this.audioEl.loop = true;
          this.audioEl.volume = this.volume;
        }
        const promise = this.audioEl.play();
        if (promise !== undefined) {
          await promise;
          this.useNativeAudio = true;
          return;
        }
      } catch {
        // Fallback to synthesized ambient music box
        this.useNativeAudio = false;
      }
    }

    // Start synthesized ambient music box melody
    this.startAmbientMusicBox();
  }

  public stop(): void {
    this.isPlaying = false;
    if (this.audioEl) {
      this.audioEl.pause();
      this.audioEl.currentTime = 0;
    }
    if (this.timer) {
      window.clearTimeout(this.timer);
      this.timer = null;
    }
  }

  public getIsPlaying(): boolean {
    return this.isPlaying;
  }

  // Play a soft pleasant chime/bell note with rich harmonic warmth
  private playChime(freq: number, time: number, duration: number = 2.5, gainLevel: number = 0.25) {
    if (!this.ctx) return;

    try {
      const now = this.ctx.currentTime + time;
      
      // Main fundamental oscillator (Sine for purity)
      const osc1 = this.ctx.createOscillator();
      osc1.type = 'sine';
      osc1.frequency.setValueAtTime(freq, now);

      // Warm harmonic overtone (Triangle for subtle acoustic body)
      const osc2 = this.ctx.createOscillator();
      osc2.type = 'triangle';
      osc2.frequency.setValueAtTime(freq * 2.002, now);

      // High sparkle overtone (Celesta bell chime)
      const osc3 = this.ctx.createOscillator();
      osc3.type = 'sine';
      osc3.frequency.setValueAtTime(freq * 3.01, now);

      // Gain Envelope
      const gainNode = this.ctx.createGain();
      gainNode.gain.setValueAtTime(0.0001, now);
      gainNode.gain.exponentialRampToValueAtTime(gainLevel * this.volume, now + 0.04);
      gainNode.gain.exponentialRampToValueAtTime(gainLevel * 0.4 * this.volume, now + 0.35);
      gainNode.gain.exponentialRampToValueAtTime(0.0001, now + duration);

      // Connect nodes
      osc1.connect(gainNode);
      osc2.connect(gainNode);
      osc3.connect(gainNode);
      gainNode.connect(this.ctx.destination);

      osc1.start(now);
      osc2.start(now);
      osc3.start(now);

      osc1.stop(now + duration);
      osc2.stop(now + duration);
      osc3.stop(now + duration);
    } catch {
      // Audio safety
    }
  }

  // Play celebratory sound effects when candle is blown or gift opened
  public playCelebrationChimes(): void {
    this.initContext();
    if (!this.ctx) return;

    const notes = [523.25, 659.25, 783.99, 1046.50, 1318.51, 1567.98]; // C5, E5, G5, C6, E6, G6
    notes.forEach((freq, idx) => {
      this.playChime(freq, idx * 0.08, 2.8, 0.4);
    });
  }

  public playSparkleSound(): void {
    this.initContext();
    if (!this.ctx) return;

    const arpeggio = [392.00, 523.25, 659.25, 783.99, 1046.50];
    arpeggio.forEach((f, i) => {
      this.playChime(f, i * 0.05, 1.8, 0.2);
    });
  }

  // Cinematic "Happy Birthday" music box arrangement
  private startAmbientMusicBox(): void {
    if (!this.isPlaying || !this.ctx) return;

    // Frequencies for G Major / C Major Happy Birthday Theme
    const C4 = 261.63, D4 = 293.66, E4 = 329.63, F4 = 349.23, G4 = 392.00, A4 = 440.00, B4 = 493.88;
    const C5 = 523.25, D5 = 587.33, E5 = 659.25, F5 = 698.46, G5 = 783.99, A5 = 880.00;

    // Note array: [frequency, durationInBeats, bassChordFreq?]
    const melody: [number, number, number?][] = [
      // "Happy Birthday to you"
      [G4, 0.75, C4],
      [G4, 0.25],
      [A4, 1.0],
      [G4, 1.0],
      [C5, 1.0, E4],
      [B4, 2.0, G4],

      // "Happy Birthday to you"
      [G4, 0.75, D4],
      [G4, 0.25],
      [A4, 1.0],
      [G4, 1.0],
      [D5, 1.0, F4],
      [C5, 2.0, E4],

      // "Happy Birthday dear brother"
      [G4, 0.75, C4],
      [G4, 0.25],
      [G5, 1.0, E4],
      [E5, 1.0],
      [C5, 1.0, A4],
      [B4, 1.0, G4],
      [A4, 1.5, F4],

      // "Happy Birthday to you"
      [F5, 0.75, D4],
      [F5, 0.25],
      [E5, 1.0, G4],
      [C5, 1.0, E4],
      [D5, 1.0, F4],
      [C5, 2.5, C4]
    ];

    const tempoSecondsPerBeat = 0.85;
    let totalTime = 0;

    melody.forEach(([note, beats, bass]) => {
      this.playChime(note, totalTime, 2.0, 0.28);
      if (bass) {
        this.playChime(bass, totalTime, 3.0, 0.18);
        this.playChime(bass / 2, totalTime, 3.5, 0.12);
      }
      totalTime += beats * tempoSecondsPerBeat;
    });

    // Schedule next loop with subtle pause
    const loopDurationMs = (totalTime + 2.5) * 1000;
    this.timer = window.setTimeout(() => {
      if (this.isPlaying && !this.useNativeAudio) {
        this.startAmbientMusicBox();
      }
    }, loopDurationMs);
  }
}

export const audioEngine = new BirthdayAudioEngine();
