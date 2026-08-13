/** Simple Web Audio ambient tone generator */
export class AmbientPlayer {
  private ctx: AudioContext | null = null;
  private osc: OscillatorNode | null = null;
  private gain: GainNode | null = null;
  private playing = false;

  private tracks = [
    { name: "Morning Jazz", freq: 220 },
    { name: "Rainy Day Lo-fi", freq: 165 },
    { name: "Evening Acoustic", freq: 196 },
  ];
  private index = 0;

  getTrackName(): string {
    return this.tracks[this.index].name;
  }

  play(): void {
    if (this.playing) return;
    this.ctx = new AudioContext();
    this.osc = this.ctx.createOscillator();
    this.gain = this.ctx.createGain();
    this.osc.type = "sine";
    this.osc.frequency.value = this.tracks[this.index].freq;
    this.gain.gain.value = 0.04;
    this.osc.connect(this.gain);
    this.gain.connect(this.ctx.destination);
    this.osc.start();
    this.playing = true;
  }

  stop(): void {
    this.osc?.stop();
    this.ctx?.close();
    this.osc = null;
    this.gain = null;
    this.ctx = null;
    this.playing = false;
  }

  isPlaying(): boolean {
    return this.playing;
  }

  setVolume(v: number): void {
    if (this.gain) this.gain.gain.value = v * 0.08;
  }

  next(): void {
    const wasPlaying = this.playing;
    this.stop();
    this.index = (this.index + 1) % this.tracks.length;
    if (wasPlaying) this.play();
  }

  prev(): void {
    const wasPlaying = this.playing;
    this.stop();
    this.index = (this.index - 1 + this.tracks.length) % this.tracks.length;
    if (wasPlaying) this.play();
  }
}

export const ambientPlayer = new AmbientPlayer();
