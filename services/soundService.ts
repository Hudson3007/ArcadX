let audioContext: AudioContext | null = null;

/**
 * Initializes and resumes the AudioContext.
 * This MUST be called from within a user-initiated event handler (e.g., a click)
 * to comply with browser autoplay policies.
 */
export const initAudio = () => {
  if (typeof window === 'undefined') return;

  if (!audioContext) {
    try {
      audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
    } catch (e) {
      console.error("Web Audio API is not supported in this browser.", e);
      return;
    }
  }

  // If the context is suspended, try to resume it. This is crucial for autoplay.
  if (audioContext.state === 'suspended') {
    audioContext.resume().catch(e => console.error("Could not resume AudioContext:", e));
  }
};

const getAudioContext = (): AudioContext | null => {
  return audioContext;
};

export const playTone = (frequency: number, duration: number = 0.2, volume: number = 0.5) => {
  const context = getAudioContext();
  if (!context || context.state !== 'running') {
    // Silently fail if the audio context isn't ready.
    // initAudio() must be called via a user gesture first.
    console.warn('AudioContext not ready or suspended. Call initAudio() from a user gesture (like a click).');
    return;
  }

  try {
    const oscillator = context.createOscillator();
    const gainNode = context.createGain();

    oscillator.connect(gainNode);
    gainNode.connect(context.destination);
    
    gainNode.gain.setValueAtTime(volume, context.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.0001, context.currentTime + duration);

    oscillator.type = 'triangle';
    oscillator.frequency.setValueAtTime(frequency, context.currentTime);
    
    oscillator.start(context.currentTime);
    oscillator.stop(context.currentTime + duration);
  } catch (error) {
    console.error("Error playing tone:", error);
  }
};