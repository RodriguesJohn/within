import type { CSSProperties, ReactNode } from "react"
import { ArrowUpRightIcon, PenToolIcon, SparklesIcon } from "lucide-react"
import {
  siClaude,
  siCursor,
  siElectron,
  siElevenlabs,
  siFigma,
  siGithub,
  siReact,
  type SimpleIcon,
} from "simple-icons"

import { ONSITE_GITHUB_URL } from "@/data/handoff"
import { cn } from "@/lib/utils"

// Onsite → Tools & process: what I used, and how the work moved from discovery to a working app.

const ACCENT = "#f56740"
const enter = (i: number) => ({ "--enter-i": i }) as CSSProperties

function Brand({ icon, color }: { icon: SimpleIcon; color?: string }) {
  const sum =
    parseInt(icon.hex.slice(0, 2), 16) +
    parseInt(icon.hex.slice(2, 4), 16) +
    parseInt(icon.hex.slice(4, 6), 16)
  return (
    <svg viewBox="0 0 24 24" className="size-5" aria-hidden
      style={{ fill: color ?? (sum < 120 ? "var(--foreground)" : `#${icon.hex}`) }}>
      <path d={icon.path} />
    </svg>
  )
}

type Tool = { name: string; logo: ReactNode; role: string; use: string }

const tools: Tool[] = [
  { name: "FigJam", logo: <Brand icon={siFigma} color="#a259ff" />, role: "Discovery",
    use: "Interview notes, the affinity map of 29 quotes, design principles and the privacy journey." },
  { name: "Paper", logo: <PenToolIcon className="size-5" />, role: "Explore",
    use: "Design exploration and ideas: early directions for the companion and onboarding." },
  { name: "Claude Code", logo: <Brand icon={siClaude} />, role: "Build",
    use: "Built the web app, the desktop app and this hub, and pulled the discovery from FigJam through the Figma MCP." },
  { name: "Cursor", logo: <Brand icon={siCursor} />, role: "Build",
    use: "Reading and tweaking the code by hand between Claude Code runs." },
  { name: "React", logo: <Brand icon={siReact} />, role: "UI",
    use: "The web app, the companion and the Show me guide. Vite + TypeScript." },
  { name: "Motion", logo: <SparklesIcon className="size-5" style={{ color: ACCENT }} />, role: "UI",
    use: "Springs for the companion resizing between states, the dot, swaps and the guide overlay." },
  { name: "ElevenLabs", logo: <Brand icon={siElevenlabs} />, role: "Voice",
    use: "The voice interview: speech-to-text for answers (Scribe) and the companion's spoken replies and Show me narration." },
  { name: "Electron", logo: <Brand icon={siElectron} />, role: "Desktop",
    use: "The desktop companion: a transparent strip on the right edge, real window capture and voice." },
  { name: "GitHub", logo: <Brand icon={siGithub} />, role: "Ship",
    use: "All the product code, in one repo." },
]

const process = [
  { step: "Discover", tools: "FigJam", body: "Interviews, affinity map, principles, and what people get out of it." },
  { step: "Explore", tools: "Paper", body: "Ideas and directions, then one picked: a companion widget, not OS-level nudges." },
  { step: "Build", tools: "Claude Code · Cursor", body: "Web app and desktop app, built directly in code instead of static mockups." },
  { step: "Polish", tools: "React · Motion · ElevenLabs", body: "Screenshots in, small UI fixes out: alignment, type, motion and less text." },
  { step: "Ship", tools: "GitHub · Vercel", body: "Code on GitHub, everything collected in this hub." },
]

export function ToolsProcess() {
  return (
    <div className="flex flex-col gap-14">
      <header className="flex enter flex-col gap-2" style={enter(0)}>
        <h1 className="type-page-title">Tools & process</h1>
        <p className="max-w-[60ch] type-body text-muted-foreground">
          How the onsite work went from discovery to a working web and desktop app, and what I used.
        </p>
      </header>

      <section className="flex enter flex-col gap-4" style={enter(1)}>
        <h2 className="type-section">Process</h2>
        <ol className="grid gap-3 md:grid-cols-5">
          {process.map((p, i) => (
            <li key={p.step} className="flex flex-col gap-2">
              <div className="flex items-center gap-2">
                <span className="flex size-6 shrink-0 items-center justify-center rounded-full text-[11px] font-semibold text-white"
                  style={{ background: ACCENT }}>{i + 1}</span>
                {i < process.length - 1 && <span className="hidden h-px flex-1 bg-border md:block" />}
              </div>
              <span className="type-card-title">{p.step}</span>
              <span className="type-meta font-medium" style={{ color: ACCENT }}>{p.tools}</span>
              <span className="type-meta leading-relaxed text-muted-foreground">{p.body}</span>
            </li>
          ))}
        </ol>
      </section>

      <section className="flex enter flex-col gap-4" style={enter(2)}>
        <h2 className="type-section">Tools</h2>
        <div className="grid gap-3 sm:grid-cols-2">
          {tools.map((t) => (
            <div key={t.name} className="surface flex gap-3 p-5">
              <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-muted">{t.logo}</span>
              <div className="flex min-w-0 flex-col gap-1">
                <div className="flex items-center gap-2">
                  <h3 className="type-card-title">{t.name}</h3>
                  <span className="rounded-full bg-muted px-2 py-0.5 text-[11px] text-muted-foreground">{t.role}</span>
                </div>
                <p className="type-label text-muted-foreground">{t.use}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="enter" style={enter(3)}>
        <a href={ONSITE_GITHUB_URL} target="_blank" rel="noreferrer"
          className={cn("surface group flex items-center gap-4 p-5 transition-shadow hover:shadow-[0_10px_28px_-12px_rgb(16_24_40/0.18)]")}>
          <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-muted"><Brand icon={siGithub} /></span>
          <div className="flex min-w-0 flex-1 flex-col">
            <span className="type-card-title">Code on GitHub</span>
            <span className="truncate type-meta text-muted-foreground">github.com/RodriguesJohn/within-onsite · web app, desktop app, discovery</span>
          </div>
          <ArrowUpRightIcon className="size-4 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </a>
      </section>
    </div>
  )
}
