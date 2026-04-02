import { createContext, useContext, useState, useCallback, useMemo, useRef, useEffect } from 'react'

const SoundContext = createContext(null)

/**
 * Web Audio API based sound generator
 * Creates pleasant, soothing UI sounds without external dependencies
 * Only initializes after user interaction to comply with browser policies
 */
class SoundGenerator {
  constructor() {
    this.audioContext = null
    this.initialized = false
    this.ambientNodes = null
    this.ambientGain = null
  }

  // Initialize only after user gesture
  async init() {
    if (this.initialized) return true
    try {
      this.audioContext = new (window.AudioContext || window.webkitAudioContext)()
      
      // Resume if suspended
      if (this.audioContext.state === 'suspended') {
        await this.audioContext.resume()
      }
      
      this.initialized = true
      return true
    } catch (e) {
      console.warn('Web Audio API not supported:', e)
      return false
    }
  }

  // Ensure context is ready
  async ensureReady() {
    if (!this.initialized) {
      await this.init()
    }
    if (this.audioContext?.state === 'suspended') {
      await this.audioContext.resume()
    }
    return this.initialized
  }

  // Soft, gentle click - like a water droplet
  async click(volume = 0.15) {
    if (!await this.ensureReady()) return
    
    const osc = this.audioContext.createOscillator()
    const gain = this.audioContext.createGain()
    const filter = this.audioContext.createBiquadFilter()
    
    filter.type = 'lowpass'
    filter.frequency.value = 2000
    
    osc.connect(filter)
    filter.connect(gain)
    gain.connect(this.audioContext.destination)
    
    osc.frequency.setValueAtTime(600, this.audioContext.currentTime)
    osc.frequency.exponentialRampToValueAtTime(400, this.audioContext.currentTime + 0.08)
    osc.type = 'sine'
    
    gain.gain.setValueAtTime(0, this.audioContext.currentTime)
    gain.gain.linearRampToValueAtTime(volume, this.audioContext.currentTime + 0.01)
    gain.gain.exponentialRampToValueAtTime(0.001, this.audioContext.currentTime + 0.08)
    
    osc.start(this.audioContext.currentTime)
    osc.stop(this.audioContext.currentTime + 0.08)
  }

  // Soft select - gentle chime
  async select(volume = 0.12) {
    if (!await this.ensureReady()) return
    
    const frequencies = [523.25, 783.99] // C5, G5 - pleasant fifth
    
    frequencies.forEach((freq, i) => {
      const osc = this.audioContext.createOscillator()
      const gain = this.audioContext.createGain()
      
      osc.connect(gain)
      gain.connect(this.audioContext.destination)
      
      osc.frequency.setValueAtTime(freq, this.audioContext.currentTime)
      osc.type = 'sine'
      
      const startTime = this.audioContext.currentTime + i * 0.05
      gain.gain.setValueAtTime(0, startTime)
      gain.gain.linearRampToValueAtTime(volume * (1 - i * 0.3), startTime + 0.02)
      gain.gain.exponentialRampToValueAtTime(0.001, startTime + 0.3)
      
      osc.start(startTime)
      osc.stop(startTime + 0.3)
    })
  }

  // Gentle success - soft ascending bells
  async success(volume = 0.1) {
    if (!await this.ensureReady()) return
    
    const notes = [392, 523.25, 659.25] // G4, C5, E5 - major chord ascending
    
    notes.forEach((freq, i) => {
      const osc = this.audioContext.createOscillator()
      const gain = this.audioContext.createGain()
      
      osc.connect(gain)
      gain.connect(this.audioContext.destination)
      
      osc.frequency.setValueAtTime(freq, this.audioContext.currentTime)
      osc.type = 'sine'
      
      const startTime = this.audioContext.currentTime + i * 0.12
      gain.gain.setValueAtTime(0, startTime)
      gain.gain.linearRampToValueAtTime(volume, startTime + 0.03)
      gain.gain.exponentialRampToValueAtTime(0.001, startTime + 0.5)
      
      osc.start(startTime)
      osc.stop(startTime + 0.5)
    })
  }

  // Soft whoosh - gentle breeze
  async whoosh(volume = 0.08) {
    if (!await this.ensureReady()) return
    
    const bufferSize = this.audioContext.sampleRate * 0.2
    const buffer = this.audioContext.createBuffer(1, bufferSize, this.audioContext.sampleRate)
    const data = buffer.getChannelData(0)
    
    // Gentle fade in and out
    for (let i = 0; i < bufferSize; i++) {
      const envelope = Math.sin((i / bufferSize) * Math.PI)
      data[i] = (Math.random() * 2 - 1) * envelope * 0.5
    }
    
    const noise = this.audioContext.createBufferSource()
    const filter = this.audioContext.createBiquadFilter()
    const gain = this.audioContext.createGain()
    
    noise.buffer = buffer
    filter.type = 'bandpass'
    filter.frequency.value = 600
    filter.Q.value = 0.5
    
    noise.connect(filter)
    filter.connect(gain)
    gain.connect(this.audioContext.destination)
    
    gain.gain.setValueAtTime(volume, this.audioContext.currentTime)
    
    noise.start(this.audioContext.currentTime)
  }

  // Gentle celebration - soft wind chimes
  async celebration(volume = 0.1) {
    if (!await this.ensureReady()) return
    
    // Pentatonic scale for pleasant, non-jarring sound
    const notes = [523.25, 587.33, 659.25, 783.99, 880] // C5, D5, E5, G5, A5
    const times = [0, 0.15, 0.3, 0.5, 0.7]
    
    notes.forEach((freq, i) => {
      const osc = this.audioContext.createOscillator()
      const gain = this.audioContext.createGain()
      
      osc.connect(gain)
      gain.connect(this.audioContext.destination)
      
      osc.frequency.setValueAtTime(freq, this.audioContext.currentTime)
      osc.type = 'sine'
      
      const startTime = this.audioContext.currentTime + times[i]
      gain.gain.setValueAtTime(0, startTime)
      gain.gain.linearRampToValueAtTime(volume * (1 - i * 0.15), startTime + 0.02)
      gain.gain.exponentialRampToValueAtTime(0.001, startTime + 0.8)
      
      osc.start(startTime)
      osc.stop(startTime + 0.8)
    })
  }

  // Soft pop - like a bubble
  async pop(volume = 0.1) {
    if (!await this.ensureReady()) return
    
    const osc = this.audioContext.createOscillator()
    const gain = this.audioContext.createGain()
    
    osc.connect(gain)
    gain.connect(this.audioContext.destination)
    
    osc.frequency.setValueAtTime(300, this.audioContext.currentTime)
    osc.frequency.exponentialRampToValueAtTime(150, this.audioContext.currentTime + 0.12)
    osc.type = 'sine'
    
    gain.gain.setValueAtTime(0, this.audioContext.currentTime)
    gain.gain.linearRampToValueAtTime(volume, this.audioContext.currentTime + 0.01)
    gain.gain.exponentialRampToValueAtTime(0.001, this.audioContext.currentTime + 0.12)
    
    osc.start(this.audioContext.currentTime)
    osc.stop(this.audioContext.currentTime + 0.12)
  }

  // Start soothing ambient music - gentle drone with slow modulation
  async startAmbient(volume = 0.06) {
    if (!await this.ensureReady()) return
    if (this.ambientNodes) return // Already playing
    
    this.ambientNodes = []
    this.ambientGain = this.audioContext.createGain()
    this.ambientGain.gain.setValueAtTime(0, this.audioContext.currentTime)
    this.ambientGain.gain.linearRampToValueAtTime(volume, this.audioContext.currentTime + 2)
    this.ambientGain.connect(this.audioContext.destination)
    
    // Create layered ambient drone
    const baseFrequencies = [
      { freq: 130.81, type: 'sine' },    // C3 - root
      { freq: 196.00, type: 'sine' },    // G3 - fifth
      { freq: 261.63, type: 'sine' },    // C4 - octave
      { freq: 329.63, type: 'sine' },    // E4 - major third
    ]
    
    baseFrequencies.forEach(({ freq, type }, index) => {
      // Main oscillator
      const osc = this.audioContext.createOscillator()
      osc.type = type
      osc.frequency.setValueAtTime(freq, this.audioContext.currentTime)
      
      // Slow LFO for subtle pitch wobble
      const lfo = this.audioContext.createOscillator()
      const lfoGain = this.audioContext.createGain()
      lfo.frequency.setValueAtTime(0.1 + index * 0.05, this.audioContext.currentTime) // Very slow
      lfoGain.gain.setValueAtTime(freq * 0.003, this.audioContext.currentTime) // Subtle detune
      
      lfo.connect(lfoGain)
      lfoGain.connect(osc.frequency)
      
      // Individual gain with slow amplitude modulation
      const oscGain = this.audioContext.createGain()
      oscGain.gain.setValueAtTime(0.25 - index * 0.05, this.audioContext.currentTime)
      
      // Slow amplitude LFO for breathing effect
      const ampLfo = this.audioContext.createOscillator()
      const ampLfoGain = this.audioContext.createGain()
      ampLfo.frequency.setValueAtTime(0.08 + index * 0.02, this.audioContext.currentTime)
      ampLfoGain.gain.setValueAtTime(0.1, this.audioContext.currentTime)
      
      ampLfo.connect(ampLfoGain)
      ampLfoGain.connect(oscGain.gain)
      
      // Low pass filter for warmth
      const filter = this.audioContext.createBiquadFilter()
      filter.type = 'lowpass'
      filter.frequency.setValueAtTime(800, this.audioContext.currentTime)
      filter.Q.value = 0.5
      
      osc.connect(filter)
      filter.connect(oscGain)
      oscGain.connect(this.ambientGain)
      
      osc.start()
      lfo.start()
      ampLfo.start()
      
      this.ambientNodes.push({ osc, lfo, ampLfo, filter, oscGain })
    })
  }

  // Stop ambient music with fade out
  async stopAmbient() {
    if (!this.ambientGain || !this.ambientNodes) return
    
    // Fade out over 1 second
    this.ambientGain.gain.linearRampToValueAtTime(0, this.audioContext.currentTime + 1)
    
    // Clean up after fade
    setTimeout(() => {
      if (this.ambientNodes) {
        this.ambientNodes.forEach(({ osc, lfo, ampLfo }) => {
          try {
            osc.stop()
            lfo.stop()
            ampLfo.stop()
          } catch (e) {
            // Already stopped
          }
        })
        this.ambientNodes = null
        this.ambientGain = null
      }
    }, 1100)
  }

  // Clean up
  destroy() {
    this.stopAmbient()
    if (this.audioContext) {
      this.audioContext.close()
    }
  }
}

export function SoundProvider({ children }) {
  const [soundEnabled, setSoundEnabled] = useState(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('ei-sound')
      return saved !== 'false'
    }
    return true
  })
  
  const [musicEnabled, setMusicEnabled] = useState(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('ei-music')
      return saved === 'true'
    }
    return false
  })

  const soundGeneratorRef = useRef(null)
  const hasInteractedRef = useRef(false)

  // Create generator instance (but don't init until user interaction)
  useEffect(() => {
    soundGeneratorRef.current = new SoundGenerator()
    
    return () => {
      soundGeneratorRef.current?.destroy()
    }
  }, [])

  // Handle music state changes
  useEffect(() => {
    localStorage.setItem('ei-music', musicEnabled.toString())
    
    if (!soundGeneratorRef.current || !hasInteractedRef.current) return
    
    if (musicEnabled) {
      soundGeneratorRef.current.startAmbient()
    } else {
      soundGeneratorRef.current.stopAmbient()
    }
  }, [musicEnabled])

  // Persist sound preference
  useEffect(() => {
    localStorage.setItem('ei-sound', soundEnabled.toString())
  }, [soundEnabled])

  const playSound = useCallback(async (soundName) => {
    if (!soundEnabled || !soundGeneratorRef.current) return
    
    // Mark that user has interacted
    hasInteractedRef.current = true
    
    const generator = soundGeneratorRef.current
    
    switch (soundName) {
      case 'click':
        await generator.click()
        break
      case 'select':
        await generator.select()
        break
      case 'success':
        await generator.success()
        break
      case 'whoosh':
        await generator.whoosh()
        break
      case 'celebration':
        await generator.celebration()
        break
      case 'pop':
        await generator.pop()
        break
      default:
        await generator.click()
    }
  }, [soundEnabled])

  const toggleSound = useCallback(() => {
    setSoundEnabled((prev) => !prev)
  }, [])

  const toggleMusic = useCallback(async () => {
    // Mark interaction
    hasInteractedRef.current = true
    
    // Initialize audio context on first music toggle
    if (soundGeneratorRef.current && !soundGeneratorRef.current.initialized) {
      await soundGeneratorRef.current.init()
    }
    
    setMusicEnabled((prev) => !prev)
  }, [])

  const value = useMemo(() => ({
    soundEnabled,
    musicEnabled,
    playSound,
    toggleSound,
    toggleMusic,
  }), [soundEnabled, musicEnabled, playSound, toggleSound, toggleMusic])

  return (
    <SoundContext.Provider value={value}>
      {children}
    </SoundContext.Provider>
  )
}

export function useSound() {
  const context = useContext(SoundContext)
  if (!context) {
    throw new Error('useSound must be used within a SoundProvider')
  }
  return context
}
