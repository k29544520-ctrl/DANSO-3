class AudioService {
  private context: AudioContext | null = null;
  private oscillator: OscillatorNode | null = null;
  private gainNode: GainNode | null = null;

  private initContext() {
    if (!this.context) {
      this.context = new (window.AudioContext || (window as any).webkitAudioContext)();
    }
  }

  public playTone(frequency: number) {
    this.initContext();
    if (!this.context) return;

    // Stop previous tone if playing
    this.stopTone();

    const osc = this.context.createOscillator();
    const gain = this.context.createGain();

    // Use sine wave for a flute-like sound (pure tone)
    // Triangle is also okay, but sine is softer for Danso
    osc.type = 'sine';
    osc.frequency.setValueAtTime(frequency, this.context.currentTime);

    // Envelope for smoother attack/release
    gain.gain.setValueAtTime(0, this.context.currentTime);
    gain.gain.linearRampToValueAtTime(0.5, this.context.currentTime + 0.1); // Attack

    osc.connect(gain);
    gain.connect(this.context.destination);

    osc.start();

    this.oscillator = osc;
    this.gainNode = gain;
  }

  public stopTone() {
    if (this.oscillator && this.gainNode && this.context) {
      const now = this.context.currentTime;
      // Release
      this.gainNode.gain.cancelScheduledValues(now);
      this.gainNode.gain.setValueAtTime(this.gainNode.gain.value, now);
      this.gainNode.gain.exponentialRampToValueAtTime(0.001, now + 0.1);
      
      const oscToStop = this.oscillator;
      setTimeout(() => {
        oscToStop.stop();
        oscToStop.disconnect();
      }, 100);

      this.oscillator = null;
      this.gainNode = null;
    }
  }
}

export const audioService = new AudioService();