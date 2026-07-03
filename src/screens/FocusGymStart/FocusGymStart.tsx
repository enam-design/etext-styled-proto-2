import { useState, useEffect, useCallback, useRef } from "react";
import { ContentSection } from "./sections/ContentSection";
import { HeaderSection } from "./sections/HeaderSection";
import { NavigationDrawerSection } from "./sections/NavigationDrawerSection";
import { FocusSession, SessionEndData } from "../../components/FocusSession";
import { MeditationSession } from "../../components/MeditationSession";
import { StatsModal } from "../../components/StatsModal";
import { supabase } from "../../lib/supabase";
import { calcXP } from "../../lib/stats";

export const FocusGymStart = (): JSX.Element => {
  const [isFocusSessionActive, setIsFocusSessionActive] = useState(false);
  const [isMeditationSessionActive, setIsMeditationSessionActive] = useState(false);
  const [sessionData, setSessionData] = useState<{ duration: string; goal: string; studyBuddy: string } | null>(null);
  const [meditationData, setMeditationData] = useState<{ duration: string } | null>(null);
  const [isDrawerOpen, setIsDrawerOpen] = useState(true);
  const [isSessionPaused, setIsSessionPaused] = useState(false);
  const [timerDisplay, setTimerDisplay] = useState<string>('');
  const [sessionProgress, setSessionProgress] = useState(0);
  const [isStatsOpen, setIsStatsOpen] = useState(false);
  const [showStopModal, setShowStopModal] = useState(false);

  const sessionDataRef = useRef(sessionData);
  sessionDataRef.current = sessionData;
  const timeLeftRef = useRef<number>(0);

  useEffect(() => {
    const handleStartFocusSession = (event: CustomEvent) => {
      setSessionData(event.detail);
      setIsFocusSessionActive(true);
      setIsDrawerOpen(false);
      setIsSessionPaused(false);
      setSessionProgress(0);
    };

    const handleStartMeditationSession = (event: CustomEvent) => {
      setMeditationData(event.detail);
      setIsMeditationSessionActive(true);
    };

    window.addEventListener('startFocusSession', handleStartFocusSession as EventListener);
    window.addEventListener('startMeditationSession', handleStartMeditationSession as EventListener);

    return () => {
      window.removeEventListener('startFocusSession', handleStartFocusSession as EventListener);
      window.removeEventListener('startMeditationSession', handleStartMeditationSession as EventListener);
    };
  }, []);

  const saveAndEndSession = useCallback(async ({ elapsedSeconds, completed }: SessionEndData) => {
    const current = sessionDataRef.current;
    if (current) {
      const durationPlanned = parseInt(current.duration.replace('m', '')) * 60;
      const durationActual = Math.min(elapsedSeconds, durationPlanned);
      const xpEarned = calcXP(durationPlanned, durationActual, completed);

      await supabase.from('focus_sessions').insert({
        goal: current.goal || null,
        study_buddy: current.studyBuddy || null,
        duration_planned: durationPlanned,
        duration_actual: durationActual,
        completed,
        xp_earned: xpEarned,
      });
    }

    setIsFocusSessionActive(false);
    setSessionData(null);
    setIsSessionPaused(false);
    setIsDrawerOpen(true);
    setTimerDisplay('');
    setSessionProgress(0);
  }, []);

  const handleEndFocusSession = useCallback((data: SessionEndData) => {
    saveAndEndSession(data);
  }, [saveAndEndSession]);

  const handleEndMeditationSession = useCallback(() => {
    setIsMeditationSessionActive(false);
    setMeditationData(null);
  }, []);

  const handleResume = useCallback(() => {
    setIsSessionPaused(false);
  }, []);

  const handleTogglePause = useCallback(() => {
    setIsSessionPaused(prev => !prev);
  }, []);

  const handleRequestStop = useCallback(() => {
    setIsSessionPaused(true);
    setShowStopModal(true);
  }, []);

  const handleConfirmStop = useCallback(() => {
    setShowStopModal(false);
    const current = sessionDataRef.current;
    const durationPlanned = current ? parseInt(current.duration.replace('m', '')) * 60 : 0;
    saveAndEndSession({ elapsedSeconds: durationPlanned - timeLeftRef.current, completed: false });
  }, [saveAndEndSession]);

  const handleCancelStop = useCallback(() => {
    setShowStopModal(false);
    setIsSessionPaused(false);
  }, []);

  const handleStartMeditationBreak = useCallback(async () => {
    setShowStopModal(false);
    const current = sessionDataRef.current;
    if (current) {
      const durationPlanned = parseInt(current.duration.replace('m', '')) * 60;
      const durationActual = Math.max(0, durationPlanned - timeLeftRef.current);
      const xpEarned = calcXP(durationPlanned, durationActual, false);
      await supabase.from('focus_sessions').insert({
        goal: current.goal || null,
        study_buddy: current.studyBuddy || null,
        duration_planned: durationPlanned,
        duration_actual: durationActual,
        completed: false,
        xp_earned: xpEarned,
      });
    }
    setIsFocusSessionActive(false);
    setSessionData(null);
    setIsSessionPaused(false);
    setTimerDisplay('');
    setSessionProgress(0);
    setMeditationData({ duration: '5m' });
    setIsMeditationSessionActive(true);
  }, []);

  const handleTimerUpdate = useCallback((timeLeft: number, formatTime: (s: number) => string, progress: number) => {
    timeLeftRef.current = timeLeft;
    setTimerDisplay(formatTime(timeLeft));
    setSessionProgress(progress);
  }, []);

  // Navigation rail items
  const navItems = [
    { icon: 'home', active: false },
    { icon: 'stats', active: false },
    { icon: 'target', active: true },
    { icon: 'chat', active: false },
    { icon: 'meditation', active: false },
    { icon: 'search', active: false },
    { icon: 'headphones', active: false },
    { icon: 'book', active: false },
    { icon: 'video', active: false },
    { icon: 'text', active: false },
  ];

  const handleNavClick = (icon: string) => {
    if (icon === 'target') setIsDrawerOpen(!isDrawerOpen);
    if (icon === 'stats') setIsStatsOpen(true);
  };

  const renderIcon = (item: typeof navItems[0], isSessionActive: boolean) => {
    const stroke = item.active ? 'white' : (isSessionActive ? 'white' : '#020917');
    const size = 20;
    switch (item.icon) {
      case 'home':
        return (
          <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
            <polyline points="9 22 9 12 15 12 15 22" />
          </svg>
        );
      case 'stats':
        return (
          <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="18" y1="20" x2="18" y2="10" />
            <line x1="12" y1="20" x2="12" y2="4" />
            <line x1="6" y1="20" x2="6" y2="14" />
          </svg>
        );
      case 'target':
        return (
          <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="10" />
            <circle cx="12" cy="12" r="6" />
            <circle cx="12" cy="12" r="2" />
          </svg>
        );
      case 'chat':
        return (
          <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
          </svg>
        );
      case 'meditation':
        return (
          <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z" />
            <path d="M19 10v2a7 7 0 0 1-14 0v-2" />
            <line x1="12" y1="19" x2="12" y2="22" />
            <line x1="8" y1="22" x2="16" y2="22" />
          </svg>
        );
      case 'search':
        return (
          <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="11" cy="11" r="8" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
        );
      case 'headphones':
        return (
          <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M3 18v-6a9 9 0 0 1 18 0v6" />
            <path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z" />
          </svg>
        );
      case 'book':
        return (
          <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
            <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
          </svg>
        );
      case 'video':
        return (
          <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <rect x="2" y="2" width="20" height="20" rx="2.18" ry="2.18" />
            <line x1="7" y1="2" x2="7" y2="22" />
            <line x1="17" y1="2" x2="17" y2="22" />
            <line x1="2" y1="12" x2="22" y2="12" />
            <line x1="2" y1="7" x2="7" y2="7" />
            <line x1="2" y1="17" x2="7" y2="17" />
            <line x1="17" y1="17" x2="22" y2="17" />
            <line x1="17" y1="7" x2="22" y2="7" />
          </svg>
        );
      case 'text':
        return (
          <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="4 7 4 4 20 4 20 7" />
            <line x1="9" y1="20" x2="15" y2="20" />
            <line x1="12" y1="4" x2="12" y2="20" />
          </svg>
        );
      default:
        return null;
    }
  };

  return (
    <div className="h-screen w-screen flex bg-[#f7f9fd] overflow-hidden">
      {/* Left Navigation Rail */}
      <div className={`flex flex-col items-center py-3 px-2 border-r border-[#dde3ee] shrink-0 w-[56px] ${
        isFocusSessionActive ? 'bg-gray-900 border-gray-700' : 'bg-[#f7f9fd]'
      }`}>
        <div className="flex flex-col items-center gap-1">
          {navItems.map((item) => (
            <button
              key={item.icon}
              onClick={() => handleNavClick(item.icon)}
              title={item.icon === 'stats' ? 'My Stats' : undefined}
              className={`w-10 h-10 flex items-center justify-center rounded-3xl transition-colors ${
                item.active
                  ? 'bg-gradient-to-br from-[#ee512e] via-[#df006b] to-[#bd0071]'
                  : isFocusSessionActive
                    ? 'hover:bg-gray-800'
                    : 'hover:bg-black/5'
              }`}
            >
              {renderIcon(item, isFocusSessionActive)}
            </button>
          ))}
        </div>
        <div className="flex-1" />
        <button className={`w-10 h-10 flex items-center justify-center rounded-3xl transition-colors ${isFocusSessionActive ? 'hover:bg-gray-800' : 'hover:bg-black/5'}`}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={isFocusSessionActive ? 'white' : '#020917'} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3m0 18h3a2 2 0 0 0 2-2v-3M3 16v3a2 2 0 0 0 2 2h3" />
          </svg>
        </button>
      </div>

      {/* Left Drawer - Session Settings */}
      {!isFocusSessionActive && isDrawerOpen && (
        <div className="shrink-0 w-[402px] border-r border-[#dde3ee] bg-[#f7f9fd] overflow-y-auto">
          <NavigationDrawerSection onClose={() => setIsDrawerOpen(false)} />
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex flex-col flex-1 min-w-0">
        <HeaderSection
          isFocusSessionActive={isFocusSessionActive}
          timerDisplay={timerDisplay}
          studyBuddy={sessionData?.studyBuddy}
          isRunning={!isSessionPaused}
          sessionProgress={sessionProgress}
          onTogglePause={handleTogglePause}
          onRequestStop={handleRequestStop}
        />
        <div className="flex-1 overflow-y-auto">
          <ContentSection />
        </div>
        {/* Footer pagination */}
        <div className={`flex items-center justify-center gap-2 px-6 py-3 border-t ${
          isFocusSessionActive
            ? 'bg-gray-900 border-gray-700'
            : 'bg-[#f7f9fd] border-[#dde3ee]'
        }`}>
          <button className={`p-2 rounded-3xl transition-colors ${isFocusSessionActive ? 'hover:bg-gray-800' : 'hover:bg-black/5'}`}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={isFocusSessionActive ? 'white' : '#020917'} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="15 18 9 12 15 6" />
            </svg>
          </button>
          <div className={`flex items-center justify-center px-4 py-2 border rounded w-20 ${
            isFocusSessionActive
              ? 'bg-gray-800 border-gray-600 text-white'
              : 'bg-white border-[#bcc1cb] text-[#020917]'
          }`}>
            <span className="font-mono text-lg">109</span>
          </div>
          <button className={`p-2 rounded-3xl transition-colors ${isFocusSessionActive ? 'hover:bg-gray-800' : 'hover:bg-black/5'}`}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={isFocusSessionActive ? 'white' : '#020917'} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="9 18 15 12 9 6" />
            </svg>
          </button>
        </div>
      </div>

      {/* Focus Session (timer + pause overlay) */}
      {isFocusSessionActive && sessionData && (
        <FocusSession
          duration={sessionData.duration}
          goal={sessionData.goal || ''}
          isPaused={isSessionPaused}
          onEnd={handleEndFocusSession}
          onResume={handleResume}
          onStartMeditationBreak={handleStartMeditationBreak}
          onTimerUpdate={handleTimerUpdate}
        />
      )}

      {/* Meditation Session Overlay */}
      {isMeditationSessionActive && meditationData && (
        <MeditationSession
          duration={meditationData.duration}
          onEnd={handleEndMeditationSession}
        />
      )}

      {/* Stop Confirmation Modal */}
      {showStopModal && (
        <div
          className="fixed inset-0 z-[70] bg-black/50 flex items-center justify-center"
          onClick={handleCancelStop}
        >
          <div
            className="bg-gradient-to-br from-indigo-500 to-purple-600 text-white rounded-2xl text-center max-w-md w-full mx-4 shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Stop section */}
            <div className="p-8 pb-6">
              <h4 className="text-2xl font-bold mb-3">End Session Early?</h4>
              <p className="text-base opacity-90">
                {sessionData?.goal
                  ? `You're making progress on: "${sessionData.goal}". Are you sure you want to stop now?`
                  : "Are you sure you want to end your focus session early?"
                }
              </p>
              <div className="text-sm opacity-70 italic mt-4 mb-6">
                "Every minute of focus counts. You've got this!"
              </div>
              <div className="flex gap-3">
                <button
                  onClick={handleCancelStop}
                  className="flex-1 py-2.5 bg-white text-indigo-600 rounded-xl font-semibold hover:bg-gray-100 transition-colors"
                >
                  Keep Going
                </button>
                <button
                  onClick={handleConfirmStop}
                  className="flex-1 py-2.5 bg-white/20 hover:bg-white/30 text-white rounded-xl font-semibold transition-colors"
                >
                  End Session
                </button>
              </div>
            </div>

            {/* Meditation break section */}
            <div className="bg-white/10 border-t border-white/20 px-8 py-5">
              <p className="text-xs uppercase tracking-widest opacity-60 mb-3">Need a break?</p>
              <p className="text-sm opacity-80 mb-4">
                Pause with purpose — a short meditation recharges your focus.
              </p>
              <button
                onClick={handleStartMeditationBreak}
                className="w-full py-2.5 bg-white/20 hover:bg-white/30 text-white rounded-xl font-semibold transition-colors flex items-center justify-center gap-2"
              >
                <span>🧘</span>
                Start 5-min Meditation
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Stats Modal */}
      {isStatsOpen && (
        <StatsModal onClose={() => setIsStatsOpen(false)} />
      )}
    </div>
  );
};
