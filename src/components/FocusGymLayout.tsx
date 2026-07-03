import { useState, useEffect } from 'react'
import { NavigationRail } from './NavigationRail'
import { AppBar } from './AppBar'
import { ContentArea } from './ContentArea'
import { FooterBar } from './FooterBar'
import { Drawer } from './Drawer'
import { FocusSession, SessionEndData } from './FocusSession'
import { MeditationSession } from './MeditationSession'

export const FocusGymLayout = () => {
  const [isDrawerMinimized, setIsDrawerMinimized] = useState(false)
  const [isFocusSessionActive, setIsFocusSessionActive] = useState(false)
  const [isMeditationSessionActive, setIsMeditationSessionActive] = useState(false)
  const [sessionData, setSessionData] = useState<{ duration: string; goal: string } | null>(null)
  const [meditationData, setMeditationData] = useState<{ duration: string } | null>(null)
  const [isSessionPaused, setIsSessionPaused] = useState(false)
  const [lastActivity, setLastActivity] = useState(Date.now())

  useEffect(() => {
    const handleStartFocusSession = (event: CustomEvent) => {
      console.log('Focus session event received:', event.detail)
      setSessionData(event.detail)
      setIsFocusSessionActive(true)
      setIsDrawerMinimized(true)
    }

    const handleStartMeditationSession = (event: CustomEvent) => {
      console.log('Meditation session event received:', event.detail)
      setMeditationData(event.detail)
      setIsMeditationSessionActive(true)
    }

    window.addEventListener('startFocusSession', handleStartFocusSession as EventListener)
    window.addEventListener('startMeditationSession', handleStartMeditationSession as EventListener)

    return () => {
      window.removeEventListener('startFocusSession', handleStartFocusSession as EventListener)
      window.removeEventListener('startMeditationSession', handleStartMeditationSession as EventListener)
    }
  }, [])

  // Activity tracking for pause detection
  useEffect(() => {
    const handleActivity = () => {
      setLastActivity(Date.now())
      if (isSessionPaused) {
        setIsSessionPaused(false)
      }
    }

    const handleVisibilityChange = () => {
      if (document.hidden && isFocusSessionActive) {
        setIsSessionPaused(true)
      }
    }

    if (isFocusSessionActive) {
      document.addEventListener('mousemove', handleActivity)
      document.addEventListener('scroll', handleActivity)
      document.addEventListener('keydown', handleActivity)
      document.addEventListener('visibilitychange', handleVisibilityChange)

      const inactivityTimer = setInterval(() => {
        if (Date.now() - lastActivity > 10000) { // 10 seconds
          setIsSessionPaused(true)
        }
      }, 1000)

      return () => {
        document.removeEventListener('mousemove', handleActivity)
        document.removeEventListener('scroll', handleActivity)
        document.removeEventListener('keydown', handleActivity)
        document.removeEventListener('visibilitychange', handleVisibilityChange)
        clearInterval(inactivityTimer)
      }
    }
  }, [isFocusSessionActive, lastActivity, isSessionPaused])

  const handleEndSession = (_data: SessionEndData) => {
    setIsFocusSessionActive(false)
    setSessionData(null)
    setIsSessionPaused(false)
    setIsDrawerMinimized(false)
  }

  const handleEndMeditationSession = () => {
    console.log('Ending meditation session')
    setIsMeditationSessionActive(false)
    setMeditationData(null)
  }

  return (
    <div className={`focus-gym-start ${isFocusSessionActive ? 'session-active' : ''}`}>
      <div className="overlap-wrapper">
        <div className="overlap">
          <div className="page">
            <ContentArea isSessionActive={isFocusSessionActive} />
          </div>
          <div className="overlap-group">
            <AppBar />
            <FooterBar />
            <Drawer 
              isMinimized={isDrawerMinimized} 
              onToggleMinimize={() => setIsDrawerMinimized(!isDrawerMinimized)} 
            />
            <NavigationRail isMinimized={isDrawerMinimized} />
          </div>
        </div>
      </div>
      
      {isFocusSessionActive && (
        <FocusSession
          duration={sessionData?.duration || '10m'}
          goal={sessionData?.goal || ''}
          isPaused={isSessionPaused}
          onEnd={handleEndSession}
        />
      )}
      
      {isMeditationSessionActive && (
        <MeditationSession
          duration={meditationData?.duration || '10m'}
          onEnd={handleEndMeditationSession}
        />
      )}
    </div>
  )
}

const styles = `
.focus-gym-start {
  background-color: #f7f9fd;
  display: flex;
  flex-direction: row;
  justify-content: center;
  width: 100%;
  height: 100vh;
  transition: all 0.3s ease;
}

.focus-gym-start.session-active {
  background-color: #f0f8f0;
  box-shadow: inset 0 0 20px rgba(76, 175, 80, 0.1);
}

.focus-gym-start .overlap-wrapper {
  background-color: var(--x-backgroundlighttheme-bglevel-1);
  overflow: hidden;
  width: 1440px;
  height: 1024px;
  transition: all 0.3s ease;
}

.focus-gym-start .overlap {
  position: relative;
  height: 1026px;
  top: -1px;
  transition: all 0.3s ease;
}

.focus-gym-start .page {
  display: flex;
  width: 951px;
  height: 896px;
  align-items: flex-start;
  position: absolute;
  top: 65px;
  left: 489px;
  background-color: var(--x-backgroundlighttheme-bglevel-1);
  transition: all 0.3s ease;
}

.focus-gym-start.session-active .page {
  width: 1353px;
  left: 87px;
  background-color: #fafffe;
  border: 2px solid rgba(76, 175, 80, 0.2);
  border-radius: 8px;
}

.focus-gym-start.session-active .page {
  background-color: #fafffe;
  border: 2px solid rgba(76, 175, 80, 0.2);
  border-radius: 8px;
}

.focus-gym-start .overlap-group {
  position: absolute;
  width: 1440px;
  height: 1026px;
  top: 0;
  left: 0;
  transition: all 0.3s ease;
}
`

// Inject styles
const styleSheet = document.createElement("style")
styleSheet.innerText = styles
document.head.appendChild(styleSheet)