import React from 'react'
import { 
  Home, 
  BookOpen, 
  Target, 
  BarChart3, 
  Settings, 
  User, 
  Calendar, 
  Bell, 
  Search, 
  Heart, 
  LogOut 
} from 'lucide-react'

interface NavigationRailProps {
  isMinimized: boolean
}

export const NavigationRail: React.FC<NavigationRailProps> = ({ isMinimized }) => {
  const navigationItems = [
    { icon: Home, isActive: false },
    { icon: BookOpen, isActive: false },
    { icon: Target, isActive: true },
    { icon: BarChart3, isActive: false },
    { icon: Settings, isActive: false },
    { icon: User, isActive: false },
    { icon: Calendar, isActive: false },
    { icon: Bell, isActive: false },
    { icon: Search, isActive: false },
    { icon: Heart, isActive: false },
    { icon: LogOut, isActive: false },
  ]

  return (
    <div className={`navigation-rail ${isMinimized ? 'drawer-minimized' : ''}`}>
      <div className="tabs-2">
        {navigationItems.map((item, index) => (
          <div key={index} className="statelayer-wrapper">
            {item.isActive ? (
              <div className="controls-active-wrapper">
                <item.icon size={24} color="white" />
              </div>
            ) : (
              <div className="statelayer">
                <div className="icon-size">
                  <item.icon size={24} color="var(--x-textlighttheme-default)" />
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
      <div className="icon-size-wrapper">
        <div className="icon-size">
          <LogOut size={24} color="var(--x-textlighttheme-default)" />
        </div>
      </div>
    </div>
  )
}

const styles = `
.navigation-rail {
  display: inline-flex;
  flex-direction: column;
  height: 1024px;
  align-items: center;
  justify-content: space-between;
  padding: 0px 16px;
  position: absolute;
  top: 1px;
  left: 0;
  background-color: var(--x-backgroundlighttheme-bglevel-1);
  border-right: 1px solid #dde3ee;
  transition: all 0.3s ease;
}

.navigation-rail.drawer-minimized {
  /* Adjust positioning when drawer is minimized */
}

.tabs-2 {
  display: inline-flex;
  flex-direction: column;
  align-items: flex-start;
  padding: 12px 0px;
  position: relative;
  flex: 0 0 auto;
}

.statelayer-wrapper {
  display: inline-flex;
  flex-direction: column;
  align-items: center;
  padding: 8px;
  position: relative;
  flex: 0 0 auto;
}

.statelayer {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 8px;
  position: relative;
  flex: 0 0 auto;
  border-radius: 40px;
  cursor: pointer;
  transition: background-color 0.2s ease;
}

.statelayer:hover {
  background-color: rgba(0, 0, 0, 0.05);
}

.icon-size {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  position: relative;
  flex: 0 0 auto;
}

.controls-active-wrapper {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 8px;
  position: relative;
  flex: 0 0 auto;
  border-radius: 40px;
  background: linear-gradient(
    135deg,
    rgba(238, 81, 46, 1) 0%,
    rgba(223, 0, 107, 1) 63%,
    rgba(189, 0, 113, 1) 100%
  );
}

.icon-size-wrapper {
  display: inline-flex;
  flex-direction: column;
  align-items: flex-start;
  padding: 16px;
  position: relative;
  flex: 0 0 auto;
  border-radius: 24px;
  overflow: hidden;
  cursor: pointer;
  transition: background-color 0.2s ease;
}

.icon-size-wrapper:hover {
  background-color: rgba(0, 0, 0, 0.05);
}
`

// Inject styles
const styleSheet = document.createElement("style")
styleSheet.innerText = styles
document.head.appendChild(styleSheet)