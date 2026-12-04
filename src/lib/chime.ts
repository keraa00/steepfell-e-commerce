/** Tiny Web Audio chime for brew phase changes (no audio files). */
let context: AudioContext | null = null;

/** Must be called from a user gesture (e.g. the Start button) to satisfy autoplay rules. */
export function primeAudio(): void {
  const Ctor = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!Ctor) return;
  context ??= new Ctor();
  if (context.state === "suspended") void context.resume();
}

export function chime(final = false): void {
  if (!context) return;
  const notes = final ? [659.25, 880, 1318.5] : [880, 1318.5];
  notes.forEach((frequency, i) => {
    const osc = context!.createOscillator();
    const gain = context!.createGain();
    const start = context!.currentTime + i * 0.16;
    osc.type = "sine";
    osc.frequency.value = frequency;
    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.exponentialRampToValueAtTime(0.22, start + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.5);
    osc.connect(gain).connect(context!.destination);
    osc.start(start);
    osc.stop(start + 0.55);
  });
}
