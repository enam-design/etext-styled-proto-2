import { Avatar, AvatarFallback } from "../../../../components/ui/avatar";
import { Card } from "../../../../components/ui/card";
import { Play, Pause, Square } from "lucide-react";

interface HeaderSectionProps {
  isFocusSessionActive?: boolean;
  timerDisplay?: string;
  studyBuddy?: string;
  isRunning?: boolean;
  sessionProgress?: number;
  onTogglePause?: () => void;
  onRequestStop?: () => void;
}

const buddyEmoji = (buddy?: string) =>
  buddy === 'bunny' ? '🐰' : buddy === 'cat' ? '🐱' : buddy === 'dog' ? '🐶' : null;

export const HeaderSection = ({
  isFocusSessionActive = false,
  timerDisplay,
  studyBuddy,
  isRunning = true,
  sessionProgress = 0,
  onTogglePause,
  onRequestStop,
}: HeaderSectionProps): JSX.Element => {
  const emoji = buddyEmoji(studyBuddy);

  return (
    <div className={`flex flex-col ${isFocusSessionActive ? 'bg-gray-900' : 'bg-x-backgroundlighttheme-bglevel-1'}`}>
      <header className="flex w-full items-center justify-between px-4 py-2 gap-3">
        {/* Left spacer (mirrors right side width for centering) */}
        <div className="w-[88px] shrink-0" />

        {/* Center: chapter title + session controls inline */}
        <div className="flex-1 flex items-center justify-center gap-3 min-w-0">
          <h1 className={`font-web-heading-desktop-h6-bold font-[number:var(--web-heading-desktop-h6-bold-font-weight)] text-[length:var(--web-heading-desktop-h6-bold-font-size)] tracking-[var(--web-heading-desktop-h6-bold-letter-spacing)] leading-[var(--web-heading-desktop-h6-bold-line-height)] truncate shrink-0 ${
            isFocusSessionActive ? 'text-white' : 'text-x-textlighttheme-default'
          }`}>
            6: A Tour of the Cell
          </h1>

          {isFocusSessionActive && timerDisplay && (
            <>
              {/* Divider */}
              <div className="w-px h-5 bg-gray-600 shrink-0" />

              {/* Buddy emoji */}
              {emoji && (
                <span className="text-base leading-none shrink-0">{emoji}</span>
              )}

              {/* Timer */}
              <span className="font-mono text-white font-bold text-base min-w-[52px] text-center tabular-nums shrink-0">
                {timerDisplay}
              </span>

              {/* Pause / Stop buttons */}
              <button
                className="w-7 h-7 flex items-center justify-center rounded-lg bg-amber-500 hover:bg-amber-600 text-white transition-colors shrink-0"
                onClick={onTogglePause}
                title={isRunning ? 'Pause' : 'Resume'}
              >
                {isRunning ? <Pause size={13} /> : <Play size={13} />}
              </button>
              <button
                className="w-7 h-7 flex items-center justify-center rounded-lg bg-gray-700 hover:bg-gray-600 text-white transition-colors shrink-0"
                onClick={onRequestStop}
                title="End session"
              >
                <Square size={13} />
              </button>
            </>
          )}
        </div>

        {/* Right: bell + avatar */}
        <div className="flex items-center gap-2 shrink-0">
          <Card className={`flex items-center justify-center p-2 rounded-3xl border-none shadow-none bg-transparent ${
            isFocusSessionActive ? 'hover:bg-gray-800' : ''
          }`}>
            <div className="relative w-6 h-6 bg-[url(/union-13.svg)] bg-[100%_100%]" />
          </Card>

          <Avatar className={`h-10 w-10 border border-solid rounded-[64px] ${
            isFocusSessionActive
              ? 'bg-gray-800 border-gray-600'
              : 'bg-x-backgroundlighttheme-bglevel0 border-[#bcc1cb]'
          }`}>
            <AvatarFallback className={`font-bold text-xs ${
              isFocusSessionActive ? 'text-white' : 'text-x-textlighttheme-default'
            }`}>
              AB
            </AvatarFallback>
          </Avatar>
        </div>
      </header>

      {/* Progress bar */}
      {isFocusSessionActive && (
        <div className="h-1 bg-gray-700 w-full">
          <div
            className="h-full bg-gradient-to-r from-green-400 to-emerald-500 transition-all duration-1000"
            style={{ width: `${sessionProgress}%` }}
          />
        </div>
      )}
    </div>
  );
};
