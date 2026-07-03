import { useState } from 'react'
import { X, Target, Flower } from 'lucide-react'

interface DrawerProps {
  isMinimized: boolean
  onToggleMinimize: () => void
}

export const Drawer = ({ isMinimized, onToggleMinimize }: DrawerProps) => {
  const [activeTab, setActiveTab] = useState<'get-started' | 'my-stats'>('get-started')
  const [focusDuration, setFocusDuration] = useState('10m')
  const [meditationDuration, setMeditationDuration] = useState('10m')
  const [goal, setGoal] = useState('')
  const [userLevel] = useState(3)
  const [xp] = useState(450)
  const [totalSessions] = useState(28)
  const [currentStreak] = useState(5)

  const durationOptions = ['10m', '15m', '20m']

  const handleStartFocusSession = () => {
    console.log('Focus session starting with:', { duration: focusDuration, goal })
    const event = new CustomEvent('startFocusSession', { 
      detail: { duration: focusDuration, goal } 
    })
    window.dispatchEvent(event)
  }

  const handleStartMeditationSession = () => {
    console.log('Meditation session starting with:', { duration: meditationDuration })
    const event = new CustomEvent('startMeditationSession', { 
      detail: { duration: meditationDuration } 
    })
    window.dispatchEvent(event)
  }
  
  return (
    <div className={`drawer ${isMinimized ? 'minimized' : ''}`}>
      <div className="drawer-header">
        <div className="drawer-title">{isMinimized ? 'FG' : 'Focus Gym'}</div>
        <button className="icon-button" onClick={onToggleMinimize}>
          <div className="icon-size">
            <X size={14} color="var(--x-textlighttheme-default)" />
          </div>
        </button>
      </div>
      
      {!isMinimized && (
        <div className="tabs">
        <div 
          className={`tab-item ${activeTab === 'get-started' ? 'active' : ''}`}
          onClick={() => setActiveTab('get-started')}
        >
          <div className="tab">Get started</div>
        </div>
        <div 
          className={`tab-wrapper ${activeTab === 'my-stats' ? 'active' : ''}`}
          onClick={() => setActiveTab('my-stats')}
        >
          <div className="tab-2">My stats</div>
        </div>
      </div>
      )}

      {!isMinimized && activeTab === 'get-started' && (
        <div className="card-list">
          {/* Focus Session Card */}
          <div className="card">
            <div className="cardcontent-false">
              <div className="content-2">
                <div className="text-large">Start Focus Session</div>
                <div className="med-icon focus-icon">
                  <Target size={40} color="#4a90e2" />
                </div>
                <div className="frame">
                  <div className="frame-2">
                    <div className="text-large-2">Duration</div>
                    <div className="frame-3">
                      {durationOptions.map((duration) => (
                        <button
                          key={duration}
                          className={`badge ${focusDuration === duration ? 'active' : 'inactive'}`}
                          onClick={() => setFocusDuration(duration)}
                        >
                          <div className="label-wrapper">
                            <div className="badge-text">
                              {duration}
                            </div>
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>
                  <div className="input-text-line">
                    <div className="div-2">
                      <div className="label-wrapper-2">
                        <div className="line-one">Goal (optional)</div>
                      </div>
                    </div>
                    <div className="input-wrapper">
                      <div className="div-wrapper">
                        <input
                          type="text"
                          className="text-input"
                          placeholder="e.g., Read chapter 2"
                          value={goal}
                          onChange={(e) => setGoal(e.target.value)}
                        />
                      </div>
                    </div>
                  </div>
                </div>
                <button 
                  className="button" 
                  onClick={handleStartFocusSession}
                  type="button"
                >
                  <div className="button-master">
                    <div className="small">Start session</div>
                  </div>
                </button>
              </div>
            </div>
          </div>

          {/* Meditation Card */}
          <div className="card">
            <div className="cardcontent-false">
              <div className="content-2">
                <div className="text-large">Need a break?</div>
                <div className="med-icon meditation-icon">
                  <Flower size={40} color="#e91e63" />
                </div>
                <div className="frame-4">
                  <div className="frame-wrapper">
                    <div className="frame-2">
                      <p className="text-large-2">Pause with purpose to recharge your focus.</p>
                      <div className="frame-5">
                        {durationOptions.map((duration) => (
                          <button
                            key={duration}
                            className={`badge-meditation ${meditationDuration === duration ? 'active' : 'inactive'}`}
                            onClick={() => setMeditationDuration(duration)}
                          >
                            <div className="label-wrapper">
                              <div className="badge-text">{duration}</div>
                            </div>
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                  <button className="button" onClick={handleStartMeditationSession}>
                    <div className="button-master">
                      <div className="small">Start meditation session</div>
                    </div>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {!isMinimized && activeTab === 'my-stats' && (
        <div className="stats-content">
          <div className="card">
            <div className="cardcontent-false">
              <div className="content-2">
                <div className="text-large">Level {userLevel}</div>
                <div className="stats-frame">
                  <div className="progress-section">
                    <div className="progress-label">XP Progress</div>
                    <div className="xp-bar">
                      <div className="xp-track"></div>
                      <div className="xp-progress" style={{ width: `${(xp / 1000) * 100}%` }}></div>
                    </div>
                    <div className="xp-text">{xp}/1000</div>
                  </div>
                  
                  <div className="stats-grid">
                    <div className="stat-item">
                      <div className="stat-number">{currentStreak}</div>
                      <div className="stat-label">Current streak</div>
                    </div>
                    <div className="stat-item">
                      <div className="stat-number">{totalSessions}</div>
                      <div className="stat-label">Total sessions</div>
                    </div>
                  </div>
                  
                  <div className="badges-section">
                    <div className="badges-label">Recent Badges</div>
                    <div className="badges-grid">
                      <div className="badge-item earned">First steps</div>
                      <div className="badge-item earned">Consistent</div>
                      <div className="badge-item earned">Focus Warrior</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          <div className="card">
            <div className="cardcontent-false">
              <div className="content-2">
                <div className="text-large">Mental endurance</div>
                <div className="endurance-section">
                  <div className="duration-items">
                    <div className="duration-item">
                      <div className="duration-text">10 min</div>
                      <div className="checkmark earned">✓</div>
                    </div>
                    <div className="duration-item">
                      <div className="duration-text">15 min</div>
                      <div className="checkmark earned">✓</div>
                    </div>
                    <div className="duration-item">
                      <div className="duration-text">20 min</div>
                      <div className="checkmark earned">✓</div>
                    </div>
                    <div className="duration-item">
                      <div className="duration-text">30 min</div>
                      <div className="checkmark locked"></div>
                    </div>
                  </div>
                  <p className="endurance-text">Unlock longer sessions by completing shorter ones consistently</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
      
      {isMinimized && (
        <div className="minimized-stats">
          <div className="mini-level">L{userLevel}</div>
          <div className="mini-xp">{xp}XP</div>
        </div>
      )}
    </div>
  )
}

const styles = `
.drawer {
  display: flex;
  flex-direction: column;
  width: 402px;
  height: 1026px;
  align-items: center;
  position: absolute;
  top: 0;
  left: 87px;
  background-color: var(--x-backgroundlighttheme-bglevel-1);
  border-right: 1px solid #dde3ee;
  transition: width 0.3s ease;
}

.drawer.minimized {
  width: 80px;
}

.drawer-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 24px 16px;
  position: relative;
  align-self: stretch;
  width: 100%;
  flex: 0 0 auto;
}

.drawer-title {
  position: relative;
  width: fit-content;
  font-family: var(--web-heading-desktop-h3-bold-font-family);
  font-weight: var(--web-heading-desktop-h3-bold-font-weight);
  color: var(--x-textlighttheme-default);
  font-size: var(--web-heading-desktop-h3-bold-font-size);
  letter-spacing: var(--web-heading-desktop-h3-bold-letter-spacing);
  line-height: var(--web-heading-desktop-h3-bold-line-height);
  white-space: nowrap;
  font-style: var(--web-heading-desktop-h3-bold-font-style);
}

.drawer.minimized .drawer-title {
  font-size: 16px;
}

.icon-button {
  display: inline-flex;
  flex-direction: column;
  align-items: flex-start;
  padding: 8px;
  position: relative;
  flex: 0 0 auto;
  border-radius: 24px;
  overflow: hidden;
  background: none;
  border: none;
  cursor: pointer;
  transition: background-color 0.2s ease;
}

.icon-button:hover {
  background-color: rgba(0, 0, 0, 0.05);
}

.icon-size {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  position: relative;
  flex: 0 0 auto;
}

.tabs {
  display: flex;
  align-items: flex-start;
  position: relative;
  align-self: stretch;
  width: 100%;
  flex: 0 0 auto;
}

.tab-item, .tab-wrapper {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 12px 8px;
  position: relative;
  flex: 1;
  flex-grow: 1;
  cursor: pointer;
  transition: all 0.2s ease;
}

.tab-item {
  border-bottom: 2px solid var(--theme-interactive-interactive-border-active);
}

.tab-wrapper {
  border-bottom: 1px solid #dde3ee;
}

.tab-item.active {
  border-bottom: 2px solid var(--theme-interactive-interactive-border-active);
}

.tab-wrapper.active {
  border-bottom: 2px solid var(--theme-interactive-interactive-border-active);
}

.tab {
  position: relative;
  width: fit-content;
  margin-top: -2px;
  font-family: var(--web-heading-desktop-h5-bold-font-family);
  font-weight: var(--web-heading-desktop-h5-bold-font-weight);
  color: var(--x-textlighttheme-default);
  font-size: var(--web-heading-desktop-h5-bold-font-size);
  text-align: center;
  letter-spacing: var(--web-heading-desktop-h5-bold-letter-spacing);
  line-height: var(--web-heading-desktop-h5-bold-line-height);
  white-space: nowrap;
  font-style: var(--web-heading-desktop-h5-bold-font-style);
}

.tab-2 {
  position: relative;
  width: fit-content;
  margin-top: -1px;
  font-family: var(--web-heading-desktop-h5-regular-font-family);
  font-weight: var(--web-heading-desktop-h5-regular-font-weight);
  color: var(--x-textlighttheme-default);
  font-size: var(--web-heading-desktop-h5-regular-font-size);
  text-align: center;
  letter-spacing: var(--web-heading-desktop-h5-regular-letter-spacing);
  line-height: var(--web-heading-desktop-h5-regular-line-height);
  white-space: nowrap;
  font-style: var(--web-heading-desktop-h5-regular-font-style);
}

.card-list {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 16px;
  padding: 16px;
  position: relative;
  align-self: stretch;
  width: 100%;
  flex: 0 0 auto;
}

.card {
  display: flex;
  flex-direction: column;
  align-items: center;
  position: relative;
  align-self: stretch;
  width: 100%;
  flex: 0 0 auto;
}

.cardcontent-false {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 16px;
  position: relative;
  align-self: stretch;
  width: 100%;
  flex: 0 0 auto;
  background-color: var(--x-backgroundlighttheme-bglevel1);
  border-radius: 8px;
  overflow: hidden;
  border: 1px solid var(--swatchlight-600);
}

.content-2 {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 16px;
  position: relative;
  flex: 1;
  flex-grow: 1;
}

.text-large {
  position: relative;
  width: 336px;
  height: 24px;
  margin-top: -1px;
  font-family: var(--web-body-text-paragraph-bold-font-family);
  font-weight: var(--web-body-text-paragraph-bold-font-weight);
  color: var(--x-textlighttheme-default);
  font-size: var(--web-body-text-paragraph-bold-font-size);
  letter-spacing: var(--web-body-text-paragraph-bold-letter-spacing);
  line-height: var(--web-body-text-paragraph-bold-line-height);
  white-space: nowrap;
  font-style: var(--web-body-text-paragraph-bold-font-style);
}

.med-icon {
  position: relative;
  width: 78px;
  height: 78px;
  border-radius: 39px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.focus-icon {
  background-color: #e6f0f0;
}

.meditation-icon {
  background-color: #f9e6f0;
}

.frame {
  flex-direction: column;
  width: 336px;
  align-items: flex-start;
  gap: 24px;
  display: flex;
  position: relative;
  flex: 0 0 auto;
}

.frame-2 {
  flex-direction: column;
  align-items: center;
  gap: 4px;
  align-self: stretch;
  width: 100%;
  display: flex;
  position: relative;
  flex: 0 0 auto;
}

.text-large-2 {
  position: relative;
  width: 336px;
  height: 24px;
  margin-top: -1px;
  font-family: var(--web-body-text-paragraph-regular-font-family);
  font-weight: var(--web-body-text-paragraph-regular-font-weight);
  color: var(--x-textlighttheme-default);
  font-size: var(--web-body-text-paragraph-regular-font-size);
  letter-spacing: var(--web-body-text-paragraph-regular-letter-spacing);
  line-height: var(--web-body-text-paragraph-regular-line-height);
  white-space: nowrap;
  font-style: var(--web-body-text-paragraph-regular-font-style);
}

.frame-3 {
  align-items: flex-start;
  gap: 12px;
  align-self: stretch;
  width: 100%;
  display: flex;
  position: relative;
  flex: 0 0 auto;
}

.badge {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 8px 12px;
  position: relative;
  flex: 1;
  flex-grow: 1;
  border-radius: 4px;
  border: none;
  cursor: pointer;
  transition: all 0.2s ease;
}

.badge.active {
  background-color: var(--swatchprimary-900);
}

.badge.inactive {
  background-color: var(--colorgraywhite);
  border: 1px solid var(--x-borderlighttheme-border);
}

.badge-meditation {
  display: inline-flex;
  align-items: center;
  padding: 8px 12px;
  position: relative;
  flex: 0 0 auto;
  border-radius: 4px;
  border: none;
  cursor: pointer;
  transition: all 0.2s ease;
}

.badge-meditation.active {
  background-color: var(--swatchprimary-900);
}

.badge-meditation.inactive {
  background-color: var(--colorgraywhite);
  border: 1px solid var(--x-borderlighttheme-border);
}

.label-wrapper {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  padding: 0px 0px 0px 4px;
  position: relative;
  flex: 0 0 auto;
}

.badge-text {
  position: relative;
  width: fit-content;
  margin-top: -1px;
  font-family: var(--label-label-font-family);
  font-weight: var(--label-label-font-weight);
  font-size: var(--label-label-font-size);
  text-align: center;
  letter-spacing: var(--label-label-letter-spacing);
  line-height: var(--label-label-line-height);
  white-space: nowrap;
  font-style: var(--label-label-font-style);
}

.badge.active .badge-text {
  color: var(--x-textdarktheme-default);
}

.badge.inactive .badge-text {
  color: #020917;
}

.badge-meditation.active .badge-text {
  color: var(--x-textdarktheme-default);
}

.badge-meditation.inactive .badge-text {
  color: #020917;
}

.input-text-line {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 8px;
  position: relative;
  align-self: stretch;
  width: 100%;
  flex: 0 0 auto;
}

.div-2 {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 0px 0px 4px 0px;
  position: relative;
  align-self: stretch;
  width: 100%;
  flex: 0 0 auto;
}

.label-wrapper-2 {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 0px 0px 4px 0px;
  position: relative;
  align-self: stretch;
  width: 100%;
  flex: 0 0 auto;
}

.line-one {
  position: relative;
  width: fit-content;
  margin-top: -1px;
  font-family: var(--web-body-text-paragraph-regular-font-family);
  font-weight: var(--web-body-text-paragraph-regular-font-weight);
  color: var(--x-textlighttheme-default);
  font-size: var(--web-body-text-paragraph-regular-font-size);
  letter-spacing: var(--web-body-text-paragraph-regular-letter-spacing);
  line-height: var(--web-body-text-paragraph-regular-line-height);
  white-space: nowrap;
  font-style: var(--web-body-text-paragraph-regular-font-style);
}

.input-field-label {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  position: relative;
  flex: 0 0 auto;
}

.text-wrapper-3 {
  position: relative;
  width: fit-content;
  margin-top: -1px;
  font-family: var(--web-body-text-paragraph-regular-font-family);
  font-weight: var(--web-body-text-paragraph-regular-font-weight);
  color: #020917;
  font-size: var(--web-body-text-paragraph-regular-font-size);
  letter-spacing: var(--web-body-text-paragraph-regular-letter-spacing);
  line-height: var(--web-body-text-paragraph-regular-line-height);
  white-space: nowrap;
  font-style: var(--web-body-text-paragraph-regular-font-style);
}

.input-wrapper {
  display: flex;
  align-items: center;
  gap: 4px;
  position: relative;
  align-self: stretch;
  width: 100%;
  flex: 0 0 auto;
}

.div-wrapper {
  padding: 12px;
  flex: 1;
  flex-grow: 1;
  background-color: var(--theme-input-input-surface);
  border-color: var(--theme-input-input-border);
  display: flex;
  align-items: center;
  position: relative;
  align-self: stretch;
  border-radius: 4px;
  border: 1px solid;
}

.text-input {
  position: relative;
  flex: 1;
  margin-top: -1px;
  font-family: var(--web-subtitle-subtitle-2-medium-font-family);
  font-weight: var(--web-subtitle-subtitle-2-medium-font-weight);
  color: var(--x-textlighttheme-muted);
  font-size: var(--web-subtitle-subtitle-2-medium-font-size);
  letter-spacing: var(--web-subtitle-subtitle-2-medium-letter-spacing);
  line-height: var(--web-subtitle-subtitle-2-medium-line-height);
  font-style: var(--web-subtitle-subtitle-2-medium-font-style);
  background: none;
  border: none;
  outline: none;
}

.text-input::placeholder {
  color: var(--x-textlighttheme-muted);
}

.button {
  all: unset;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  height: 40px;
  align-items: center;
  position: relative;
  align-self: stretch;
  width: 100%;
  border-radius: 4px;
  cursor: pointer;
  transition: transform 0.1s ease;
}

.button:hover {
  transform: translateY(-1px);
}

.button:active {
  transform: translateY(0);
}

.button-master {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 8px 24px;
  position: relative;
  align-self: stretch;
  width: 100%;
  flex: 0 0 auto;
  border-radius: 24px;
  overflow: hidden;
  background: linear-gradient(
    135deg,
    rgba(238, 81, 46, 1) 0%,
    rgba(223, 0, 107, 1) 63%,
    rgba(189, 0, 113, 1) 100%
  );
}

.small {
  position: relative;
  width: fit-content;
  margin-top: -1px;
  font-family: var(--web-button-small-font-family);
  font-weight: var(--web-button-small-font-weight);
  color: var(--x-textdarktheme-default);
  font-size: var(--web-button-small-font-size);
  text-align: center;
  letter-spacing: var(--web-button-small-letter-spacing);
  line-height: var(--web-button-small-line-height);
  white-space: nowrap;
  font-style: var(--web-button-small-font-style);
}

.frame-4 {
  flex-direction: column;
  align-items: flex-start;
  gap: 40px;
  align-self: stretch;
  width: 100%;
  display: flex;
  position: relative;
  flex: 0 0 auto;
}

.frame-wrapper {
  display: flex;
  flex-direction: column;
  width: 336px;
  align-items: flex-start;
  gap: 16px;
  position: relative;
  flex: 0 0 auto;
}

.frame-5 {
  display: inline-flex;
  align-items: flex-start;
  gap: 12px;
  position: relative;
  flex: 0 0 auto;
}

.stats-content {
  padding: 20px;
  text-align: center;
  color: var(--x-textlighttheme-muted);
}

.badge.locked {
  opacity: 0.5;
  cursor: not-allowed;
}

.badge.locked .badge-text {
  color: var(--x-textlighttheme-muted);
}

.stats-content {
  padding: 20px;
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.stats-frame {
  display: flex;
  flex-direction: column;
  gap: 24px;
  width: 100%;
}

.progress-section {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.progress-label {
  font-family: var(--web-body-text-paragraph-regular-font-family);
  font-weight: var(--web-body-text-paragraph-regular-font-weight);
  color: var(--x-textlighttheme-default);
  font-size: 14px;
}

.xp-bar {
  position: relative;
  width: 100%;
  height: 8px;
  background-color: #e0e0e0;
  border-radius: 4px;
  overflow: hidden;
}

.xp-track {
  position: absolute;
  width: 100%;
  height: 100%;
  background-color: #e0e0e0;
}

.xp-progress {
  position: absolute;
  height: 100%;
  background: linear-gradient(90deg, #512eab, #764ba2);
  transition: width 0.3s ease;
  border-radius: 4px;
}

.xp-text {
  font-size: 12px;
  color: var(--x-textlighttheme-muted);
  text-align: center;
  margin-top: 4px;
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 16px;
}

.stat-item {
  text-align: center;
}

.stat-number {
  font-size: 32px;
  font-weight: bold;
  color: var(--x-textlighttheme-default);
  margin-bottom: 4px;
}

.stat-label {
  font-size: 14px;
  color: var(--x-textlighttheme-muted);
}

.badges-section {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.badges-label {
  font-family: var(--web-body-text-paragraph-bold-font-family);
  font-weight: var(--web-body-text-paragraph-bold-font-weight);
  color: var(--x-textlighttheme-default);
  font-size: 14px;
}

.badges-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 8px;
}

.badge-item {
  padding: 8px 12px;
  background-color: #512eab;
  color: white;
  border-radius: 6px;
  font-size: 12px;
  text-align: center;
  font-weight: 500;
}

.endurance-section {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.duration-items {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.duration-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 8px 0;
}

.duration-text {
  font-family: var(--web-body-text-paragraph-regular-font-family);
  font-weight: var(--web-body-text-paragraph-regular-font-weight);
  color: var(--x-textlighttheme-default);
  font-size: 16px;
}

.checkmark {
  width: 24px;
  height: 24px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 14px;
  font-weight: bold;
}

.checkmark.earned {
  background-color: #4CAF50;
  color: white;
}

.checkmark.locked {
  background-color: #e0e0e0;
  color: #999;
}

.endurance-text {
  font-size: 14px;
  color: var(--x-textlighttheme-muted);
  text-align: center;
  font-style: italic;
}

.focus-description {
  font-family: var(--web-body-text-paragraph-regular-font-family);
  font-weight: var(--web-body-text-paragraph-regular-font-weight);
  color: var(--x-textlighttheme-muted);
  font-size: 14px;
  line-height: 1.4;
  text-align: center;
  margin: 0;
  padding: 0 16px;
  max-width: 320px;
}

.study-buddy-options {
  display: flex;
  gap: 12px;
  justify-content: center;
}

.study-buddy-pill {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 48px;
  height: 48px;
  border-radius: 24px;
  border: 2px solid #e0e0e0;
  background: white;
  font-size: 24px;
  cursor: pointer;
  transition: all 0.2s ease;
}

.study-buddy-pill:hover {
  border-color: #512eab;
  transform: scale(1.05);
}

.study-buddy-pill.selected {
  border-color: #512eab;
  background: #f0f0ff;
  transform: scale(1.1);
}

.minimized-stats {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  padding: 16px 8px;
}

.mini-level {
  font-size: 14px;
  font-weight: bold;
  color: var(--x-textlighttheme-default);
}

.mini-xp {
  font-size: 12px;
  color: var(--x-textlighttheme-muted);
}
`

// Inject styles
const styleSheet = document.createElement("style")
styleSheet.innerText = styles
document.head.appendChild(styleSheet)