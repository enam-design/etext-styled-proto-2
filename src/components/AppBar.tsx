import React from 'react'
import { Bell } from 'lucide-react'

export const AppBar: React.FC = () => {
  return (
    <div className="app-bar">
      <div className="appbar">
        <div className="icon-button">
          <div className="icon-size">
            <Bell size={24} color="var(--x-textlighttheme-default)" />
          </div>
        </div>
        <div className="avatar">
          <div className="initials-wrapper">
            <div className="initials">
              <div className="text-wrapper-2">AB</div>
            </div>
          </div>
        </div>
      </div>
      <p className="section-name">6: A Tour of the Cell</p>
    </div>
  )
}

const styles = `
.app-bar {
  display: flex;
  width: 952px;
  align-items: center;
  justify-content: flex-end;
  gap: 16px;
  padding: 12px 24px;
  position: absolute;
  top: 1px;
  left: 488px;
  background-color: var(--x-backgroundlighttheme-bglevel-1);
}

.appbar {
  display: inline-flex;
  align-items: center;
  justify-content: flex-end;
  gap: 8px;
  position: relative;
  flex: 0 0 auto;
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

.avatar {
  position: relative;
  width: 40px;
  height: 40px;
  background-color: var(--x-backgroundlighttheme-bglevel0);
  border-radius: 64px;
}

.initials-wrapper {
  height: 40px;
  border-radius: 20px;
  border: 1px solid var(--swatchlight-600);
}

.initials {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  position: relative;
  top: 13px;
  left: 12px;
}

.text-wrapper-2 {
  position: relative;
  width: fit-content;
  margin-top: -1px;
  font-family: "TT Commons", Helvetica;
  font-weight: 700;
  color: var(--x-textlighttheme-default);
  font-size: 12px;
  text-align: center;
  letter-spacing: 0.15px;
  line-height: 12px;
  white-space: nowrap;
}

.section-name {
  position: absolute;
  top: 19px;
  left: 398px;
  font-family: var(--web-heading-desktop-h6-bold-font-family);
  font-weight: var(--web-heading-desktop-h6-bold-font-weight);
  color: var(--x-textlighttheme-default);
  font-size: var(--web-heading-desktop-h6-bold-font-size);
  text-align: center;
  letter-spacing: var(--web-heading-desktop-h6-bold-letter-spacing);
  line-height: var(--web-heading-desktop-h6-bold-line-height);
  white-space: nowrap;
  font-style: var(--web-heading-desktop-h6-bold-font-style);
}
`

// Inject styles
const styleSheet = document.createElement("style")
styleSheet.innerText = styles
document.head.appendChild(styleSheet)