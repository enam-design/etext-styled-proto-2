import React, { useState } from 'react'
import { ChevronLeft, ChevronRight, ChevronDown } from 'lucide-react'

export const FooterBar: React.FC = () => {
  const [currentPage, setCurrentPage] = useState(109)

  const handlePrevious = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1)
    }
  }

  const handleNext = () => {
    setCurrentPage(currentPage + 1)
  }

  return (
    <div className="footer-bar">
      <div className="footerbar">
        <button className="icon-button" onClick={handlePrevious}>
          <div className="icon-size">
            <ChevronLeft size={24} color="var(--x-textlighttheme-default)" />
          </div>
        </button>
        <div className="text-field">
          <div className="div-2">
            <div className="input">
              <div className="auto-layout-input">
                <div className="value">{currentPage}</div>
                <div className="icon-color-wrapper">
                  <div className="img-wrapper">
                    <ChevronDown size={16} color="var(--x-textlighttheme-default)" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <button className="icon-button" onClick={handleNext}>
          <div className="icon-size">
            <ChevronRight size={24} color="var(--x-textlighttheme-default)" />
          </div>
        </button>
      </div>
    </div>
  )
}

const styles = `
.footer-bar {
  display: flex;
  width: 952px;
  align-items: center;
  justify-content: center;
  padding: 12px 24px;
  position: absolute;
  top: 961px;
  left: 488px;
  background-color: var(--x-backgroundlighttheme-bglevel-1);
}

.footerbar {
  display: inline-flex;
  align-items: flex-start;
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

.text-field {
  display: flex;
  flex-direction: column;
  width: 96px;
  align-items: flex-start;
  position: relative;
}

.div-2 {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  position: relative;
  align-self: stretch;
  width: 100%;
  flex: 0 0 auto;
}

.input {
  flex-direction: column;
  justify-content: center;
  padding: 12px 16px;
  width: 100%;
  flex: 0 0 auto;
  background-color: var(--x-backgroundlighttheme-bglevel0);
  border-color: var(--swatchlight-600);
  display: flex;
  align-items: center;
  position: relative;
  align-self: stretch;
  border-radius: 4px;
  border: 1px solid;
}

.auto-layout-input {
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  align-self: stretch;
  width: 100%;
  flex: 0 0 auto;
}

.value {
  position: relative;
  flex: 1;
  margin-top: -1px;
  font-family: "TT Commons", Helvetica;
  font-weight: 400;
  color: var(--x-textlighttheme-default);
  font-size: 18px;
  text-align: center;
  letter-spacing: 0;
  line-height: 16px;
}

.icon-color-wrapper {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 0px 0px 0px 8px;
  position: relative;
  flex: 0 0 auto;
}

.img-wrapper {
  position: relative;
  width: 16px;
  height: 16px;
  display: flex;
  align-items: center;
  justify-content: center;
}
`

// Inject styles
const styleSheet = document.createElement("style")
styleSheet.innerText = styles
document.head.appendChild(styleSheet)