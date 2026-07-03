import React from 'react'

interface ContentAreaProps {
  isSessionActive: boolean
}

export const ContentArea: React.FC<ContentAreaProps> = ({ isSessionActive }) => {
  const paragraphs = [
    "Mitochondria and chloroplasts are the organelles that convert energy to forms that cells can use for work. Mitochondria (singular, mitochondrion) are the sites of cellular respiration, the metabolic process that uses oxygen to drive the generation of atp by extracting energy from sugars, fats, and other fuels. Chloroplasts, found in plants and algae, are the sites of photosynthesis. This process in chloroplasts converts solar energy to chemical energy by absorbing sunlight and using it to drive the synthesis of organic compounds such as sugars from carbon dioxide and water.",
    "The endosymbiont theory of the origins of mitochondria and chloroplasts in eukaryotic cells. According to this theory, the proposed ancestors of mitochondria were oxygenusing nonphotosynthetic prokaryotes that were taken into host cells, while the proposed ancestors of chloroplasts were photosynthetic prokaryotes. Organisms transform the energy they acquire from their surroundings. In eukaryotic cells, mitochondria and chloroplasts are the organelles that convert energy to forms that cells can use for work. Mitochondria (singular, mitochondrion) are the sites of cellular respiration, the metabolic process that uses oxygen to drive the generation of atp by extracting energy from sugars, fats, and other fuels.",
    "In addition to having related functions, mitochondria and chloroplasts share similar evolutionary origins, which well look at briefly before examining their structures. In this section, well also consider the peroxisome, an oxidative organelle. The evolutionary origin of the peroxisome, as well as its relation to other organelles, is still a matter of some debate."
  ]

  return (
    <div className={`content ${isSessionActive ? 'session-active' : ''}`}>
      <div className="div">
        <div className="margin"></div>
        <p className="title">6.5: Mitochondria and chloroplasts change energy from one form to another</p>
        <div className="margin-2"></div>
      </div>
      {paragraphs.map((paragraph, index) => (
        <div key={index} className="div">
          <div className="row">
            <div className="margin"></div>
            <div className="sentence">
              <p className="text-wrapper">{paragraph}</p>
            </div>
            <div className="margin"></div>
          </div>
        </div>
      ))}
    </div>
  )
}

const styles = `
.content {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 16px;
  padding: 48px 0px;
  position: relative;
  flex: 1;
  align-self: stretch;
  flex-grow: 1;
  transition: all 0.3s ease;
}

.content.session-active {
  background-color: rgba(248, 255, 248, 0.8);
  border-radius: 8px;
  padding: 48px 16px;
}

.div {
  display: flex;
  align-items: flex-start;
  padding: 0px 48px;
  position: relative;
  align-self: stretch;
  width: 100%;
  flex: 0 0 auto;
}

.margin {
  position: relative;
  align-self: stretch;
  width: 40px;
}

.title {
  position: relative;
  flex: 1;
  margin-top: -1px;
  font-family: var(--web-heading-desktop-h1-bold-font-family);
  font-weight: var(--web-heading-desktop-h1-bold-font-weight);
  color: #020917;
  font-size: var(--web-heading-desktop-h1-bold-font-size);
  letter-spacing: var(--web-heading-desktop-h1-bold-letter-spacing);
  line-height: var(--web-heading-desktop-h1-bold-line-height);
  font-style: var(--web-heading-desktop-h1-bold-font-style);
}

.margin-2 {
  position: relative;
  width: 40px;
  height: 36px;
}

.row {
  display: flex;
  align-items: flex-start;
  position: relative;
  flex: 1;
  flex-grow: 1;
}

.sentence {
  display: flex;
  align-items: flex-start;
  padding: 0px 2px;
  position: relative;
  flex: 1;
  align-self: stretch;
  flex-grow: 1;
}

.text-wrapper {
  position: relative;
  flex: 1;
  margin-top: -1px;
  font-family: "TT Commons", Helvetica;
  font-weight: 400;
  color: var(--x-textlighttheme-default);
  font-size: 18px;
  letter-spacing: 0.24px;
  line-height: 32px;
}
`

// Inject styles
const styleSheet = document.createElement("style")
styleSheet.innerText = styles
document.head.appendChild(styleSheet)