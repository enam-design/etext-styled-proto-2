import { useState, useEffect } from 'react'

export interface SessionEndData {
  elapsedSeconds: number
  completed: boolean
}

interface FocusSessionProps {
  duration: string
  goal: string
  isPaused: boolean
  onEnd: (data: SessionEndData) => void
  onResume?: () => void
  onStartMeditationBreak?: () => void
  onTimerUpdate?: (timeLeft: number, formatTime: (seconds: number) => string, progress: number) => void
}

export const FocusSession = ({
  duration,
  goal,
  isPaused,
  onEnd,
  onResume,
  onStartMeditationBreak,
  onTimerUpdate
}: FocusSessionProps) => {
  const [timeLeft, setTimeLeft] = useState(() => {
    const minutes = parseInt(duration.replace('m', ''))
    return minutes * 60
  })
  const [isRunning, setIsRunning] = useState(true)

  const totalTime = parseInt(duration.replace('m', '')) * 60
  const progress = totalTime > 0 ? ((totalTime - timeLeft) / totalTime) * 100 : 0

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`
  }

  useEffect(() => {
    if (onTimerUpdate) {
      onTimerUpdate(timeLeft, formatTime, progress)
    }
  }, [timeLeft, onTimerUpdate, progress])

  useEffect(() => {
    setIsRunning(!isPaused)
  }, [isPaused])

  useEffect(() => {
    let interval: ReturnType<typeof setInterval> | null = null

    if (isRunning && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft(time => {
          if (time <= 1) {
            onEnd({ elapsedSeconds: totalTime, completed: true })
            return 0
          }
          return time - 1
        })
      }, 1000)
    }

    return () => {
      if (interval) clearInterval(interval)
    }
  }, [isRunning, timeLeft, onEnd, totalTime])

  return (
    <>
      {/* Pause Overlay */}
      {isPaused && (
        <div
          className="fixed inset-0 z-[60] bg-black/50 flex items-center justify-center"
          onClick={onResume}
        >
          <div
            className="bg-gradient-to-br from-indigo-500 to-purple-600 text-white rounded-2xl text-center max-w-md w-full mx-4 shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Focus section */}
            <div className="p-8 pb-6">
              <h4 className="text-2xl font-bold mb-3">Stay Strong!</h4>
              <p className="text-base opacity-90">
                {goal
                  ? `You've got this! Stay focused on: "${goal}".`
                  : "You've got this! Click resume to continue your focus session."
                }
              </p>
              <div className="text-sm opacity-70 italic mt-4 mb-6">
                "Focus is not about perfection, it's about persistence."
              </div>
              <button
                onClick={onResume}
                className="w-full py-2.5 bg-white text-indigo-600 rounded-xl font-semibold hover:bg-gray-100 transition-colors"
              >
                Resume Session
              </button>
            </div>

            {/* Meditation break section */}
            <div className="bg-white/10 border-t border-white/20 px-8 py-5">
              <p className="text-xs uppercase tracking-widest opacity-60 mb-3">Need a break?</p>
              <p className="text-sm opacity-80 mb-4">
                Pause with purpose — a short meditation recharges your focus.
              </p>
              <button
                onClick={onStartMeditationBreak}
                className="w-full py-2.5 bg-white/20 hover:bg-white/30 text-white rounded-xl font-semibold transition-colors flex items-center justify-center gap-2"
              >
                <span>🧘</span>
                Start 5-min Meditation
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
