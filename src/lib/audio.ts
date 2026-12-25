// Web Audio API subtle studio synthesizer (zero external audio dependencies)
// Inspired by Jana's FL Studio & post-production background + uixmat.dev signal toggle.

let audioCtx: AudioContext | null = null
let ambientGain: GainNode | null = null
let ambientOscA: OscillatorNode | null = null
let ambientOscB: OscillatorNode | null = null
let active = false

function ensureContext(): AudioContext | null {
  if (typeof window === 'undefined') return null
  if (!audioCtx) {
    const Ctx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext
    if (!Ctx) return null
    audioCtx = new Ctx()
  }
  if (audioCtx.state === 'suspended') {
    void audioCtx.resume()
  }
  return audioCtx
}

export function isStudioSoundActive(): boolean {
  return active
}

export function playStudioClick(freq = 520): void {
  if (!active) return
  const ctx = ensureContext()
  if (!ctx) return

  try {
    const osc = ctx.createOscillator()
    const gain = ctx.createGain()
    osc.type = 'triangle'
    osc.frequency.setValueAtTime(freq, ctx.currentTime)
    osc.frequency.exponentialRampToValueAtTime(freq * 0.56, ctx.currentTime + 0.045)

    gain.gain.setValueAtTime(0.042, ctx.currentTime)
    gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.05)

    osc.connect(gain)
    gain.connect(ctx.destination)
    osc.start()
    osc.stop(ctx.currentTime + 0.055)
  } catch {
    // Ignore Web Audio gesture errors
  }
}

export function playTurtleChirp(): void {
  if (!active) return
  const ctx = ensureContext()
  if (!ctx) return

  try {
    const notes = [587.33, 880] // D5 -> A5 cheerful marimba chirp
    notes.forEach((note, idx) => {
      const start = ctx.currentTime + idx * 0.075
      const osc = ctx.createOscillator()
      const gain = ctx.createGain()
      osc.type = 'sine'
      osc.frequency.setValueAtTime(note, start)
      gain.gain.setValueAtTime(0.055, start)
      gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.11)
      osc.connect(gain)
      gain.connect(ctx.destination)
      osc.start(start)
      osc.stop(start + 0.12)
    })
  } catch {
    // Ignore Web Audio gesture errors
  }
}

export function toggleStudioSound(): boolean {
  active = !active
  const ctx = ensureContext()
  if (!ctx) {
    active = false
    return false
  }

  if (active) {
    try {
      const gain = ctx.createGain()
      gain.gain.setValueAtTime(0.0001, ctx.currentTime)
      gain.gain.linearRampToValueAtTime(0.018, ctx.currentTime + 0.65)

      const filter = ctx.createBiquadFilter()
      filter.type = 'lowpass'
      filter.frequency.value = 290

      const oscA = ctx.createOscillator()
      const oscB = ctx.createOscillator()
      oscA.type = 'sine'
      oscB.type = 'triangle'
      oscA.frequency.value = 110 // A2 warm studio fundamental
      oscB.frequency.value = 164.81 // E3 fifth harmonic

      oscA.connect(filter)
      oscB.connect(filter)
      filter.connect(gain)
      gain.connect(ctx.destination)

      oscA.start()
      oscB.start()

      ambientGain = gain
      ambientOscA = oscA
      ambientOscB = oscB
      playStudioClick(640)
    } catch {
      active = false
    }
  } else if (ambientGain) {
    const gainToStop = ambientGain
    const oscAToStop = ambientOscA
    const oscBToStop = ambientOscB
    ambientGain = null
    ambientOscA = null
    ambientOscB = null
    try {
      gainToStop.gain.linearRampToValueAtTime(0.0001, ctx.currentTime + 0.24)
      window.setTimeout(() => {
        try {
          oscAToStop?.stop()
          oscBToStop?.stop()
        } catch {
          // Already stopped
        }
      }, 270)
    } catch {
      // Ignore cleanup errors
    }
  }

  return active
}
