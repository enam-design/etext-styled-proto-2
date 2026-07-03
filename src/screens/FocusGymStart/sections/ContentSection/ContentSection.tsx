import { Card, CardContent } from "../../../../components/ui/card";

export const ContentSection = (): JSX.Element => {
  // Content paragraphs data
  const paragraphs = [
    "Mitochondria and chloroplasts are the organelles that convert energy to forms that cells can use for work. Mitochondria (singular, mitochondrion) are the sites of cellular respiration, the metabolic process that uses oxygen to drive the generation of atp by extracting energy from sugars, fats, and other fuels. Chloroplasts, found in plants and algae, are the sites of photosynthesis. This process in chloroplasts converts solar energy to chemical energy by absorbing sunlight and using it to drive the synthesis of organic compounds such as sugars from carbon dioxide and water.",
    "The endosymbiont theory of the origins of mitochondria and chloroplasts in eukaryotic cells. According to this theory, the proposed ancestors of mitochondria were oxygenusing nonphotosynthetic prokaryotes that were taken into host cells, while the proposed ancestors of chloroplasts were photosynthetic prokaryotes. Organisms transform the energy they acquire from their surroundings. In eukaryotic cells, mitochondria and chloroplasts are the organelles that convert energy to forms that cells can use for work. Mitochondria (singular, mitochondrion) are the sites of cellular respiration, the metabolic process that uses oxygen to drive the generation of atp by extracting energy from sugars, fats, and other fuels.",
    "In addition to having related functions, mitochondria and chloroplasts share similar evolutionary origins, which well look at briefly before examining their structures. In this section, well also consider the peroxisome, an oxidative organelle. The evolutionary origin of the peroxisome, as well as its relation to other organelles, is still a matter of some debate.",
  ];

  return (
    <Card className="w-full bg-x-backgroundlighttheme-bglevel-1 border-none shadow-none">
      <CardContent className="flex flex-col items-start gap-4 py-12">
        <header className="flex items-start w-full px-12">
          <div className="w-10" />
          <h1 className="flex-1 font-web-heading-desktop-h1-bold text-[#020917] text-[length:var(--web-heading-desktop-h1-bold-font-size)] tracking-[var(--web-heading-desktop-h1-bold-letter-spacing)] leading-[var(--web-heading-desktop-h1-bold-line-height)]">
            6.5: Mitochondria and chloroplasts change energy from one form to
            another
          </h1>
          <div className="w-10 h-9" />
        </header>

        {paragraphs.map((paragraph, index) => (
          <section
            key={`paragraph-${index}`}
            className="flex items-start w-full px-12"
          >
            <div className="flex items-start w-full">
              <div className="w-10" />
              <div className="flex-1 px-0.5">
                <p className="[font-family:'TT_Commons-Regular',Helvetica] font-normal text-x-textlighttheme-default text-lg tracking-[0.24px] leading-8">
                  {paragraph}
                </p>
              </div>
              <div className="w-10" />
            </div>
          </section>
        ))}
      </CardContent>
    </Card>
  );
};
