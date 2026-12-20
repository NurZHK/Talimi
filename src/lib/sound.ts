let ctx: AudioContext | null = null

export const isSoundOn = () => { try { return localStorage.getItem('talimi_sound') !== 'off' } catch { return true } }
export const setSound = (on: boolean) => { try { localStorage.setItem('talimi_sound', on ? 'on' : 'off') } catch { /* ignore */ } }

/** Tiny synthesized sound effects, no audio files needed. */
export function beep(kind: 'ok' | 'bad' | 'win' | 'move' | 'capture' | 'check') {
  if (!isSoundOn()) return
  try {
    const AC = window.AudioContext || (window as any).webkitAudioContext
    ctx = ctx || new AC()
    const notes = kind === 'ok' ? [660, 880] : kind === 'bad' ? [220, 170] : kind === 'move' ? [330] : kind === 'capture' ? [260, 190] : kind === 'check' ? [880, 740] : [523, 659, 784, 1047]
    notes.forEach((f, i) => {
      const o = ctx!.createOscillator(), g = ctx!.createGain()
      const t = ctx!.currentTime + i * 0.12
      o.type = 'triangle'; o.frequency.value = f
      g.gain.setValueAtTime(0.08, t); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.2)
      o.connect(g); g.connect(ctx!.destination); o.start(t); o.stop(t + 0.22)
    })
  } catch { /* audio not available */ }
}
