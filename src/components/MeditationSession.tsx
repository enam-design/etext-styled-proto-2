import { useState, useEffect, useRef, useCallback } from 'react'
import { Pause, Square } from 'lucide-react'

interface MeditationSessionProps {
  duration: string
  onEnd: () => void
}

export const MeditationSession = ({
  duration,
  onEnd
}: MeditationSessionProps) => {
  const [timeLeft, setTimeLeft] = useState(() => {
    const minutes = parseInt(duration.replace('m', ''))
    return minutes * 60
  })
  const [isPaused, setIsPaused] = useState(false)
  const [breathPhase, setBreathPhase] = useState<'inhale' | 'hold' | 'exhale'>('inhale')
  const audioCtxRef = useRef<AudioContext | null>(null)
  const noiseNodeRef = useRef<AudioBufferSourceNode | null>(null)
  const lfoRef = useRef<OscillatorNode | null>(null)

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`
  }

  const createPinkNoiseBuffer = useCallback((ctx: AudioContext) => {
    const bufferSize = ctx.sampleRate * 4
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate)
    const data = buffer.getChannelData(0)
    let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0
    for (let i = 0; i < bufferSize; i++) {
      const white = Math.random() * 2 - 1
      b0 = 0.99886 * b0 + white * 0.0555179
      b1 = 0.99332 * b1 + white * 0.0750759
      b2 = 0.96900 * b2 + white * 0.1538520
      b3 = 0.86650 * b3 + white * 0.3104856
      b4 = 0.55000 * b4 + white * 0.5329522
      b5 = -0.7616 * b5 - white * 0.0168980
      data[i] = b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362
      data[i] *= 0.11
      b6 = white * 0.115926
    }
    return buffer
  }, [])

  const startOceanSound = useCallback(() => {
    if (audioCtxRef.current) return
    const ctx = new AudioContext()
    audioCtxRef.current = ctx

    const noiseBuffer = createPinkNoiseBuffer(ctx)
    const noiseNode = ctx.createBufferSource()
    noiseNode.buffer = noiseBuffer
    noiseNode.loop = true
    noiseNodeRef.current = noiseNode

    const noiseGain = ctx.createGain()
    noiseGain.gain.value = 0.15

    const lfo = ctx.createOscillator()
    lfo.type = 'sine'
    lfo.frequency.value = 0.08
    lfoRef.current = lfo

    const lfoGain = ctx.createGain()
    lfoGain.gain.value = 0.12

    lfo.connect(lfoGain)
    lfoGain.connect(noiseGain.gain)

    const filter = ctx.createBiquadFilter()
    filter.type = 'lowpass'
    filter.frequency.value = 400
    filter.Q.value = 0.5

    noiseNode.connect(filter)
    filter.connect(noiseGain)
    noiseGain.connect(ctx.destination)

    const brownBuffer = ctx.createBuffer(1, ctx.sampleRate * 4, ctx.sampleRate)
    const brownData = brownBuffer.getChannelData(0)
    let lastOut = 0
    for (let i = 0; i < brownBuffer.length; i++) {
      const white = Math.random() * 2 - 1
      brownData[i] = (lastOut + (0.02 * white)) / 1.02
      lastOut = brownData[i]
      brownData[i] *= 3.5
    }

    const brownNode = ctx.createBufferSource()
    brownNode.buffer = brownBuffer
    brownNode.loop = true

    const brownGain = ctx.createGain()
    brownGain.gain.value = 0.06

    const brownFilter = ctx.createBiquadFilter()
    brownFilter.type = 'lowpass'
    brownFilter.frequency.value = 200

    brownNode.connect(brownFilter)
    brownFilter.connect(brownGain)
    brownGain.connect(ctx.destination)
    brownNode.start()

    noiseNode.start()
    lfo.start()
  }, [createPinkNoiseBuffer])

  const stopOceanSound = useCallback(() => {
    if (!audioCtxRef.current) return
    try {
      noiseNodeRef.current?.stop()
      lfoRef.current?.stop()
    } catch { }
    audioCtxRef.current.close()
    audioCtxRef.current = null
    noiseNodeRef.current = null
    lfoRef.current = null
  }, [])

  useEffect(() => {
    if (isPaused) return
    const interval = setInterval(() => {
      setTimeLeft(time => {
        if (time <= 1) {
          stopOceanSound()
          onEnd()
          return 0
        }
        return time - 1
      })
    }, 1000)
    return () => clearInterval(interval)
  }, [isPaused, onEnd, stopOceanSound])

  useEffect(() => {
    if (isPaused) return
    const cycle = setInterval(() => {
      setBreathPhase(prev => {
        if (prev === 'inhale') return 'hold'
        if (prev === 'hold') return 'exhale'
        return 'inhale'
      })
    }, 4000)
    return () => clearInterval(cycle)
  }, [isPaused])

  useEffect(() => {
    startOceanSound()
    return () => { stopOceanSound() }
  }, [startOceanSound, stopOceanSound])

  const handleTogglePause = () => {
    if (isPaused) {
      if (audioCtxRef.current?.state === 'suspended') audioCtxRef.current.resume()
      setIsPaused(false)
    } else {
      if (audioCtxRef.current?.state === 'running') audioCtxRef.current.suspend()
      setIsPaused(true)
    }
  }

  const phaseLabel = breathPhase === 'inhale' ? 'Breathe In' : breathPhase === 'hold' ? 'Hold' : 'Breathe Out'

  return (
    <div className="fixed inset-0 z-[2000] bg-[#080818] flex flex-col">
      {/* Top bar */}
      <div className="flex justify-end items-center px-6 py-4 gap-3">
        <div className="bg-white/10 backdrop-blur-sm px-4 py-2 rounded-lg">
          <span className="text-white font-mono text-lg font-bold">{formatTime(timeLeft)}</span>
        </div>
        <button
          onClick={handleTogglePause}
          className="w-8 h-8 flex items-center justify-center rounded bg-white/10 hover:bg-white/20 transition-colors"
        >
          {isPaused
            ? <svg width="14" height="14" viewBox="0 0 24 24" fill="white"><polygon points="5 3 19 12 5 21 5 3" /></svg>
            : <Pause size={14} className="text-white" />
          }
        </button>
        <button
          onClick={() => { stopOceanSound(); onEnd(); }}
          className="w-8 h-8 flex items-center justify-center rounded bg-rose-500/80 hover:bg-rose-500 transition-colors"
        >
          <Square size={14} className="text-white" />
        </button>
      </div>

      {/* Wave */}
      <div className="flex-1 flex items-center justify-center relative overflow-hidden">
        <div className="wave-container">
          <svg viewBox="0 0 900 300" className="wave-svg">
            <defs>
              <linearGradient id="waveGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#4a1d7a" stopOpacity="0.1" />
                <stop offset="15%" stopColor="#7c3aed" stopOpacity="0.4" />
                <stop offset="35%" stopColor="#c026d3" stopOpacity="0.8" />
                <stop offset="50%" stopColor="#e879f9" stopOpacity="1" />
                <stop offset="65%" stopColor="#c026d3" stopOpacity="0.8" />
                <stop offset="85%" stopColor="#7c3aed" stopOpacity="0.4" />
                <stop offset="100%" stopColor="#4a1d7a" stopOpacity="0.1" />
              </linearGradient>
              <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
                <feGaussianBlur stdDeviation="12" result="blur1" />
                <feGaussianBlur stdDeviation="6" result="blur2" />
                <feMerge>
                  <feMergeNode in="blur1" />
                  <feMergeNode in="blur2" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>
            <path
              d="M 50 150 Q 250 280 450 150 Q 650 20 850 150"
              fill="none"
              stroke="url(#waveGrad)"
              strokeWidth="4"
              strokeLinecap="round"
              filter="url(#glow)"
              className="wave-path"
            />
            <path
              d="M 50 150 Q 250 280 450 150 Q 650 20 850 150"
              fill="none"
              stroke="#e879f9"
              strokeWidth="1.5"
              strokeLinecap="round"
              opacity="0.6"
              className="wave-path"
            />
          </svg>
        </div>

        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
          <p className="text-white/60 text-sm tracking-[0.2em] uppercase mb-3">
            {phaseLabel}
          </p>
          <p className="text-white/25 text-xs tracking-wider">
            Focus on the rhythm of the waves
          </p>
        </div>
      </div>

      <style>{`
        .wave-container {
          width: 100%;
          max-width: 900px;
          animation: waveFloat 6s ease-in-out infinite;
        }
        .wave-svg {
          width: 100%;
          height: auto;
          overflow: visible;
        }
        .wave-path {
          animation: waveGlow 6s ease-in-out infinite;
        }
        @keyframes waveFloat {
          0% {
            transform: translateY(80px);
            opacity: 0.3;
          }
          50% {
            transform: translateY(-60px);
            opacity: 1;
          }
          100% {
            transform: translateY(80px);
            opacity: 0.3;
          }
        }
        @keyframes waveGlow {
          0% {
            stroke-width: 2;
            opacity: 0.4;
          }
          50% {
            stroke-width: 5;
            opacity: 1;
          }
          100% {
            stroke-width: 2;
            opacity: 0.4;
          }
        }
      `}</style>
    </div>
  )
}
