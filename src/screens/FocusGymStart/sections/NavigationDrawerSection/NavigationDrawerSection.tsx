import { XIcon } from "lucide-react";
import React from "react";
import { Button } from "../../../../components/ui/button";
import { Card, CardContent } from "../../../../components/ui/card";
import { Input } from "../../../../components/ui/input";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "../../../../components/ui/tabs";
import {
  ToggleGroup,
  ToggleGroupItem,
} from "../../../../components/ui/toggle-group";
import { StatsPanel } from "../../../../components/StatsPanel";

interface NavigationDrawerSectionProps {
  onClose?: () => void;
}

const PRESET_DURATIONS = ["10m", "15m", "20m", "custom"];

function parseDuration(value: string, customMinutes: string): string {
  if (value === "custom") {
    const n = parseInt(customMinutes)
    if (!isNaN(n) && n > 0) return `${n}m`
    return "10m"
  }
  return value
}

export const NavigationDrawerSection = ({ onClose }: NavigationDrawerSectionProps): JSX.Element => {
  const [selectedStudyBuddy, setSelectedStudyBuddy] = React.useState<string>("");
  const [focusDuration, setFocusDuration] = React.useState("10m");
  const [focusCustomMinutes, setFocusCustomMinutes] = React.useState("25");
  const [meditationDuration, setMeditationDuration] = React.useState("10m");
  const [meditationCustomMinutes, setMeditationCustomMinutes] = React.useState("5");
  const [goal, setGoal] = React.useState("");

  const studyBuddies = [
    { emoji: "🐰", name: "bunny" },
    { emoji: "🐱", name: "cat" },
    { emoji: "🐶", name: "dog" }
  ];

  const handleStartFocusSession = () => {
    const duration = parseDuration(focusDuration, focusCustomMinutes)
    const event = new CustomEvent('startFocusSession', {
      detail: { duration, goal, studyBuddy: selectedStudyBuddy }
    });
    window.dispatchEvent(event);
  };

  const handleStartMeditationSession = () => {
    const duration = parseDuration(meditationDuration, meditationCustomMinutes)
    const event = new CustomEvent('startMeditationSession', {
      detail: { duration }
    });
    window.dispatchEvent(event);
  };

  return (
    <aside className="flex flex-col w-full max-w-[402px] h-full border-r border-[#dde3ee] bg-x-backgroundlighttheme-bglevel-1">
      {/* Header */}
      <header className="flex items-center justify-between px-4 py-6 w-full shrink-0">
        <h1 className="font-web-heading-desktop-h3-bold text-x-textlighttheme-default text-[length:var(--web-heading-desktop-h3-bold-font-size)] tracking-[var(--web-heading-desktop-h3-bold-letter-spacing)] leading-[var(--web-heading-desktop-h3-bold-line-height)]">
          Focus Gym
        </h1>
        <Button variant="ghost" size="icon" className="rounded-full" onClick={onClose}>
          <XIcon className="h-3.5 w-3.5" />
        </Button>
      </header>

      {/* Navigation Tabs */}
      <Tabs defaultValue="get-started" className="w-full flex flex-col flex-1 min-h-0">
        <TabsList className="w-full grid grid-cols-2 p-0 h-auto bg-transparent shrink-0">
          <TabsTrigger
            value="get-started"
            className="flex justify-center px-2 py-3 rounded-none data-[state=active]:border-b-2 data-[state=active]:border-[#512eab] data-[state=active]:font-web-heading-desktop-h5-bold data-[state=inactive]:font-web-heading-desktop-h5-regular data-[state=active]:shadow-none"
          >
            Get started
          </TabsTrigger>
          <TabsTrigger
            value="my-stats"
            className="flex justify-center px-2 py-3 rounded-none data-[state=active]:border-b-2 data-[state=active]:border-[#512eab] data-[state=inactive]:border-b data-[state=inactive]:border-[#dde3ee] data-[state=active]:font-web-heading-desktop-h5-bold data-[state=inactive]:font-web-heading-desktop-h5-regular data-[state=active]:shadow-none"
          >
            My stats
          </TabsTrigger>
        </TabsList>

        <TabsContent value="get-started" className="mt-0 flex-1 overflow-y-auto">
          <div className="flex flex-col items-center gap-4 p-4">
            {/* Focus Session Card */}
            <Card className="w-full border border-solid border-[#bcc1cb] rounded-lg">
              <CardContent className="flex flex-col items-center gap-4 p-4">
                <h2 className="w-full font-web-body-text-paragraph-bold text-x-textlighttheme-default text-[length:var(--web-body-text-paragraph-bold-font-size)] tracking-[var(--web-body-text-paragraph-bold-letter-spacing)] leading-[var(--web-body-text-paragraph-bold-line-height)]">
                  Start Focus Session
                </h2>

                <p className="w-full font-web-body-text-paragraph-regular text-x-textlighttheme-muted text-sm tracking-[var(--web-body-text-paragraph-regular-letter-spacing)] leading-[var(--web-body-text-paragraph-regular-line-height)] px-2">
                  Focus improves through spaced, progressive training—just like muscles or memory.
                </p>

                <div className="w-[78px] h-[78px] rounded-[39px] bg-[#e6f0f0] flex items-center justify-center">
                  <div className="w-10 h-10 bg-[url(/vector-1.svg)] bg-[100%_100%]" />
                </div>

                <div className="flex flex-col w-full gap-6">
                  {/* Duration Selection */}
                  <div className="flex flex-col gap-2 w-full">
                    <label className="font-web-body-text-paragraph-regular text-x-textlighttheme-default text-[length:var(--web-body-text-paragraph-regular-font-size)] tracking-[var(--web-body-text-paragraph-regular-letter-spacing)] leading-[var(--web-body-text-paragraph-regular-line-height)]">
                      Duration
                    </label>

                    <ToggleGroup
                      type="single"
                      value={focusDuration}
                      onValueChange={(value) => value && setFocusDuration(value)}
                      className="flex w-full gap-2"
                    >
                      {PRESET_DURATIONS.map((d) => (
                        <ToggleGroupItem
                          key={`focus-${d}`}
                          value={d}
                          className={`flex-1 py-2 rounded text-sm ${
                            d === focusDuration
                              ? "bg-swatchprimary-900 text-x-textdarktheme-default"
                              : "bg-colorgraywhite border border-solid border-[#dde3ee] text-[#020917]"
                          }`}
                        >
                          {d === "custom" ? "Custom" : d}
                        </ToggleGroupItem>
                      ))}
                    </ToggleGroup>

                    {focusDuration === "custom" && (
                      <div className="flex items-center gap-2 mt-1">
                        <Input
                          type="number"
                          min="1"
                          max="180"
                          value={focusCustomMinutes}
                          onChange={(e) => setFocusCustomMinutes(e.target.value)}
                          className="w-24 text-center border-[#0d004d52]"
                          placeholder="25"
                        />
                        <span className="text-sm text-x-textlighttheme-muted">minutes</span>
                      </div>
                    )}
                  </div>

                  {/* Goal Input */}
                  <div className="flex flex-col gap-2 w-full">
                    <div className="flex items-center gap-2">
                      <label className="font-web-body-text-paragraph-regular text-x-textlighttheme-default text-[length:var(--web-body-text-paragraph-regular-font-size)] tracking-[var(--web-body-text-paragraph-regular-letter-spacing)] leading-[var(--web-body-text-paragraph-regular-line-height)]">
                        Goal
                      </label>
                      <span className="font-web-body-text-paragraph-regular text-[#020917] text-[length:var(--web-body-text-paragraph-regular-font-size)] tracking-[var(--web-body-text-paragraph-regular-letter-spacing)] leading-[var(--web-body-text-paragraph-regular-line-height)]">
                        (optional)
                      </span>
                    </div>

                    <Input
                      placeholder="e.g., Read chapter 2"
                      value={goal}
                      onChange={(e) => setGoal(e.target.value)}
                      className="p-3 border-[#0d004d52] font-web-subtitle-subtitle-2-medium text-x-textlighttheme-muted text-[length:var(--web-subtitle-subtitle-2-medium-font-size)] tracking-[var(--web-subtitle-subtitle-2-medium-letter-spacing)] leading-[var(--web-subtitle-subtitle-2-medium-line-height)]"
                    />
                  </div>

                  {/* Study Buddy Selection */}
                  <div className="flex flex-col gap-2 w-full">
                    <label className="font-web-body-text-paragraph-regular text-x-textlighttheme-default text-[length:var(--web-body-text-paragraph-regular-font-size)] tracking-[var(--web-body-text-paragraph-regular-letter-spacing)] leading-[var(--web-body-text-paragraph-regular-line-height)]">
                      Choose study buddy (optional)
                    </label>

                    <div className="flex gap-2 justify-start">
                      {studyBuddies.map((buddy) => (
                        <button
                          key={buddy.name}
                          onClick={() => setSelectedStudyBuddy(selectedStudyBuddy === buddy.name ? "" : buddy.name)}
                          className={`flex items-center justify-center w-10 h-8 rounded-full border transition-all duration-200 hover:scale-105 ${
                            selectedStudyBuddy === buddy.name
                              ? "border-[#512eab] bg-[#512eab] scale-110"
                              : "border-[#e0e0e0] bg-[#f8f9fa] hover:border-[#512eab]"
                          }`}
                        >
                          <span className="text-lg">{buddy.emoji}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <Button
                  onClick={handleStartFocusSession}
                  className="w-full h-10 rounded-3xl bg-[linear-gradient(135deg,rgba(238,81,46,1)_0%,rgba(223,0,107,1)_63%,rgba(189,0,113,1)_100%)] font-web-button-small text-x-textdarktheme-default text-[length:var(--web-button-small-font-size)] tracking-[var(--web-button-small-letter-spacing)] leading-[var(--web-button-small-line-height)]"
                >
                  Start session
                </Button>
              </CardContent>
            </Card>

            {/* Meditation Card */}
            <Card className="w-full border border-solid border-[#bcc1cb] rounded-lg">
              <CardContent className="flex flex-col items-center gap-4 p-4">
                <h2 className="w-full font-web-body-text-paragraph-bold text-x-textlighttheme-default text-[length:var(--web-body-text-paragraph-bold-font-size)] tracking-[var(--web-body-text-paragraph-bold-letter-spacing)] leading-[var(--web-body-text-paragraph-bold-line-height)]">
                  Need a break?
                </h2>

                <div className="w-[78px] h-[78px] rounded-[39px] bg-[#f9e6f0] flex items-center justify-center">
                  <img className="w-10 h-[29px]" alt="Meditation icon" src="/vector.svg" />
                </div>

                <div className="flex flex-col w-full gap-4">
                  <p className="font-web-body-text-paragraph-regular text-x-textlighttheme-default text-[length:var(--web-body-text-paragraph-regular-font-size)] tracking-[var(--web-body-text-paragraph-regular-letter-spacing)] leading-[var(--web-body-text-paragraph-regular-line-height)] text-center">
                    Pause with purpose to recharge your focus.
                  </p>

                  <div className="flex flex-col gap-2">
                    <label className="text-sm text-x-textlighttheme-default">Duration</label>
                    <ToggleGroup
                      type="single"
                      value={meditationDuration}
                      onValueChange={(value) => value && setMeditationDuration(value)}
                      className="flex w-full gap-2"
                    >
                      {PRESET_DURATIONS.map((d) => (
                        <ToggleGroupItem
                          key={`med-${d}`}
                          value={d}
                          className={`flex-1 py-2 rounded text-sm ${
                            d === meditationDuration
                              ? "bg-swatchprimary-900 text-x-textdarktheme-default"
                              : "bg-colorgraywhite border border-solid border-[#dde3ee] text-[#020917]"
                          }`}
                        >
                          {d === "custom" ? "Custom" : d}
                        </ToggleGroupItem>
                      ))}
                    </ToggleGroup>

                    {meditationDuration === "custom" && (
                      <div className="flex items-center gap-2 mt-1">
                        <Input
                          type="number"
                          min="1"
                          max="60"
                          value={meditationCustomMinutes}
                          onChange={(e) => setMeditationCustomMinutes(e.target.value)}
                          className="w-24 text-center border-[#0d004d52]"
                          placeholder="5"
                        />
                        <span className="text-sm text-x-textlighttheme-muted">minutes</span>
                      </div>
                    )}
                  </div>
                </div>

                <Button
                  onClick={handleStartMeditationSession}
                  className="w-full h-10 rounded-3xl bg-[linear-gradient(135deg,rgba(238,81,46,1)_0%,rgba(223,0,107,1)_63%,rgba(189,0,113,1)_100%)] font-web-button-small text-x-textdarktheme-default text-[length:var(--web-button-small-font-size)] tracking-[var(--web-button-small-letter-spacing)] leading-[var(--web-button-small-line-height)]"
                >
                  Start meditation session
                </Button>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="my-stats" className="mt-0 flex-1 overflow-y-auto">
          <div className="p-4">
            <StatsPanel />
          </div>
        </TabsContent>
      </Tabs>
    </aside>
  );
};
