import ScrollToneBackdrop from "@/components/kit/ScrollToneBackdrop";
import Reveal from "@/components/kit/Reveal";
import MakroTitle from "@/components/kit/MakroTitle";

interface FeatureItem {
  name: string;
  command: string;
}

interface FeatureSection {
  title: string;
  items: FeatureItem[];
}

const featureSections: FeatureSection[] = [
  {
    title: "🧠 Core / setup",
    items: [
      { name: "AI chat", command: "ask anything. Press T to type, or talk by voice." },
      { name: "Add your AI key", command: "on first run, paste your OpenAI key when asked (or put it in lio_key.txt)." },
      { name: "Name / onboarding", command: "Lio asks your name the first time." },
      { name: "Account login", command: "create an account / log in on the web app." },
    ],
  },
  {
    title: "⏰ Reminders, schedule, notes, habits, tasks",
    items: [
      { name: "Set a reminder", command: '"remind me to [thing] in [X] minutes."' },
      { name: "Show reminders", command: '"show my reminders."' },
      { name: "Delete reminders", command: '"delete reminder [1]" or "cancel all reminders."' },
      { name: "Add to schedule", command: '"add [event] at [time] to my schedule."' },
      { name: "Show schedule", command: '"show my schedule" (or add "tomorrow").' },
      { name: "Delete/clear schedule", command: '"delete schedule [day]" or "clear my schedule."' },
      { name: "Move/cancel an event", command: '"move [event] to [time]" / "cancel [event]."' },
      { name: "Notes", command: '"note [something]"; "show my notes"; "text me my notes."' },
      { name: "Habits", command: '"new habit [name]"; "log habit [name]"; "show my habits."' },
      { name: "Daily tasks / plan", command: '"add daily task [x]"; "create daily plan"; "show daily progress."' },
    ],
  },
  {
    title: "📁 Projects & tracking",
    items: [
      { name: "Create/track a project", command: '"new project [name]."' },
      { name: "Project progress", command: '"progress of [project]."' },
      { name: "Remember facts", command: "Goals, Preferences, Projects, Personal facts." },
      { name: "Weekly review", command: '"weekly review."' },
      { name: "Daily briefing", command: 'Lio gives it on start, or say "briefing."' },
    ],
  },
  {
    title: "🏗️ 3D design & printing",
    items: [
      { name: "Design a project", command: '"design a 3D robotic arm" (or any build).' },
      { name: "Export for printing", command: '"export [project] for printing" → one STL per piece + 3MF/OBJ/STEP + a download page.' },
      { name: "Set printer size", command: '"set printer size 220 x 220 x 250."' },
      { name: "Print vs. buy", command: "automatic in the export (buy list with prices)." },
      { name: "Best prices for parts", command: '"best prices for [project]."' },
    ],
  },
  {
    title: "📱 Communication",
    items: [
      { name: "Connect Telegram (phone texts)", command: '"connect telegram."' },
      { name: "Auto-text reminders & schedule", command: "automatic once Telegram is connected." },
      { name: "Connect email", command: '"connect email."' },
      { name: "Open web app", command: '"open web app" → copy the link → paste it in Chrome.' },
    ],
  },
  {
    title: "🔎 Research & images",
    items: [
      { name: "Research a topic", command: '"research [topic]."' },
      { name: "Make an image", command: '"create image of [thing]."' },
      { name: "Technical drawings", command: "of 3D designs (free/local)." },
    ],
  },
  {
    title: "💰 Money, goals, opportunities",
    items: [
      { name: "Money / goal tracking", command: 'track money per project; "progress of [goal]."' },
      { name: "Opportunities", command: "track opportunities." },
    ],
  },
  {
    title: "🛡️ System / memory",
    items: [
      { name: "System check", command: "Lio checks all its parts are connected." },
      { name: "Memory search", command: "search what Lio remembers." },
      { name: "Self-improvement", command: "Lio improves its own modules." },
    ],
  },
];

export default function FeaturesSetupPage() {
  return (
    <div className="relative isolate pt-[clamp(6rem,9vw,8rem)] pb-[var(--section-space)] text-foreground">
      <ScrollToneBackdrop />

      <div className="w-[var(--container)] mx-auto px-4 sm:px-6">
        {/* Intro / Header Banner */}
        <Reveal variant="up" delay={0.1} className="flex flex-col items-center text-center mb-12 lg:mb-16">
          <span className="rounded-full bg-secondary px-3.5 py-1 text-[length:var(--text-label)] leading-[1.5] text-secondary-foreground whitespace-nowrap mb-5">
            Features & Setup Guide
          </span>

          <MakroTitle
            tag="h1"
            text="Features & Setup"
            highlight="Setup"
            className="text-[length:var(--text-h1)] font-[family-name:var(--font-heading)] text-foreground tracking-[var(--heading-tracking)] leading-[1.2] max-w-[20ch] mb-6"
          />

          <div className="w-full max-w-3xl bg-card text-card-foreground rounded-[var(--radius-card)] p-6 sm:p-8 border border-border shadow-xs text-center sm:text-left">
            <p className="text-[length:var(--text-body-lg)] leading-relaxed text-foreground font-medium">
              In Lio, press T to type — or just use your voice. To open the web app, type or say &quot;open web app&quot;; it opens in Chrome (or Edge). Below is everything Lio can do and how to turn it on.
            </p>
          </div>
        </Reveal>

        {/* Feature Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-[var(--gap)] max-w-6xl mx-auto">
          {featureSections.map((sec, idx) => (
            <Reveal
              key={sec.title}
              variant="up"
              delay={0.12 + (idx % 2) * 0.08}
              className="bg-card text-card-foreground rounded-[var(--radius-card)] p-[clamp(1.5rem,2.2vw,2.25rem)] border border-border shadow-xs hover:border-border/80 transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <h2 className="text-[length:calc(var(--text-h3)*0.9)] font-[family-name:var(--font-heading)] text-foreground pb-4 border-b border-border/70 mb-5 flex items-center gap-2.5">
                  {sec.title}
                </h2>
                <ul className="space-y-3.5 text-[length:var(--text-body)]">
                  {sec.items.map((item, itemIdx) => (
                    <li key={itemIdx} className="flex items-start gap-2.5 text-muted-foreground leading-relaxed">
                      <span className="shrink-0 text-foreground/40 mt-1 font-bold select-none">•</span>
                      <span>
                        <strong className="font-semibold text-foreground">{item.name}</strong> — {item.command}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Footer Note */}
        <Reveal variant="up" delay={0.35} className="mt-12 lg:mt-16 text-center max-w-xl mx-auto">
          <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-card border border-border text-[length:var(--text-small)] text-muted-foreground shadow-xs">
            <span className="text-foreground font-medium">Lio is in beta</span> — more features and polish coming.
          </div>
        </Reveal>
      </div>
    </div>
  );
}
