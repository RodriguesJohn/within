import type { CSSProperties, ReactNode } from "react"
import {
  AppWindowIcon,
  ArrowRightIcon,
  ArrowUpRightIcon,
  BotIcon,
  ClapperboardIcon,
  FileTextIcon,
  FolderIcon,
  LightbulbIcon,
  MonitorIcon,
  PenToolIcon,
  SearchIcon,
  WrenchIcon,
  type LucideIcon,
} from "lucide-react"
import { siFigma, siGithub } from "simple-icons"

import { boardEmbed } from "@/data/discovery"
import { ONSITE_GITHUB_URL, preOnsite, preOnsiteResources } from "@/data/handoff"
import { PAPER_IDEAS_URL } from "@/data/ideas"

// Onsite → Home: the overview and quick links to every page and source document.

const ACCENT = "#f56740"
const enter = (i: number) => ({ "--enter-i": i }) as CSSProperties

function Brand({ path, color }: { path: string; color: string }) {
  return (
    <svg viewBox="0 0 24 24" className="size-4" style={{ fill: color }} aria-hidden>
      <path d={path} />
    </svg>
  )
}

type Page = { href: string; title: string; body: string; icon: LucideIcon }

const pages: Page[] = [
  { href: "#onsite-brief", title: "Discovery", body: "What users told us, value for users, principles and the decision.", icon: SearchIcon },
  { href: "#onsite-ideas", title: "Ideas", body: "Four directions from Paper, and the one I pursued.", icon: LightbulbIcon },
  { href: "#onsite-web-app", title: "Web app", body: "Onboarding, Process Index and the Companion page.", icon: AppWindowIcon },
  { href: "#onsite-desktop", title: "Companion prototype", body: "The companion on a ServiceNow request, end to end.", icon: BotIcon },
  { href: "#onsite-desktop-app", title: "Desktop app", body: "The Electron widget, docked on a mock Mac desktop.", icon: MonitorIcon },
  { href: "#onsite-tools", title: "Tools & process", body: "FigJam, Paper, Claude Code, Cursor, React, Motion, ElevenLabs.", icon: WrenchIcon },
  { href: "#onsite-demo", title: "Demo video", body: "A one-minute walkthrough of the prototype.", icon: ClapperboardIcon },
]

type Doc = { label: string; source: string; url: string; icon: ReactNode }

const figmaIcon = <Brand path={siFigma.path} color="#a259ff" />

const docs: Doc[] = [
  { label: "Discovery board", source: "FigJam", url: preOnsite[1].url, icon: figmaIcon },
  { label: "Key experience indicators", source: "FigJam", url: boardEmbed.url, icon: figmaIcon },
  { label: "Ideas and explorations", source: "Paper", url: PAPER_IDEAS_URL, icon: <PenToolIcon className="size-4" /> },
  { label: "Code: web app, desktop app, discovery", source: "GitHub", url: ONSITE_GITHUB_URL, icon: <Brand path={siGithub.path} color="var(--foreground)" /> },
  ...preOnsiteResources.map((r) => ({
    label: r.kind === "folder" ? "Interview recordings" : "Exercise brief",
    source: r.kind === "folder" ? "Google Drive" : "Google Doc",
    url: r.url,
    icon: r.kind === "folder" ? <FolderIcon className="size-4" /> : <FileTextIcon className="size-4" />,
  })),
]

export function OnsiteHome() {
  return (
    <div className="flex flex-col gap-12">
      <header className="flex enter flex-col gap-4" style={enter(0)}>
        <div className="flex flex-col gap-2">
          <p className="type-meta font-medium tracking-wide uppercase" style={{ color: ACCENT }}>Onsite</p>
          <h1 className="type-page-title">A companion people trust</h1>
          <p className="flex items-center gap-2 type-label text-muted-foreground">
            <img src="/john.jpg" alt="" className="size-6 shrink-0 rounded-full object-cover object-top" />
            by John Rodrigues
          </p>
        </div>
        <p className="max-w-[62ch] type-body text-muted-foreground">
          People don’t know what Companion captures, when it’s on, or what they get back. This work makes capture
          visible and in their control, and gives them clear value from their own work.
        </p>
      </header>

      <section className="flex enter flex-col gap-3 pt-6" style={enter(1)}>
        <h2 className="type-section">Quick links</h2>
        <div className="grid gap-3 sm:grid-cols-2">
          {pages.map((p) => (
            <a key={p.href} href={p.href}
              className="surface group flex items-start gap-3 p-4 transition-shadow duration-200 outline-none hover:shadow-[0_10px_28px_-12px_rgb(16_24_40/0.18)] focus-visible:ring-3 focus-visible:ring-ring/50">
              <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-muted">
                <p.icon className="size-4 text-muted-foreground" />
              </span>
              <span className="flex min-w-0 flex-1 flex-col gap-0.5">
                <span className="type-card-title">{p.title}</span>
                <span className="type-meta leading-relaxed text-muted-foreground">{p.body}</span>
              </span>
              <ArrowRightIcon className="mt-1 size-4 shrink-0 text-muted-foreground transition-transform duration-200 group-hover:translate-x-0.5" />
            </a>
          ))}
        </div>
      </section>

      <section className="flex enter flex-col gap-3 pt-6" style={enter(2)}>
        <h2 className="type-section">Documents and sources</h2>
        <ul className="surface divide-y overflow-hidden">
          {docs.map((d) => (
            <li key={d.url}>
              <a href={d.url} target="_blank" rel="noreferrer"
                className="group flex items-center gap-3 px-4 py-3 transition-colors hover:bg-muted/60">
                <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-muted">{d.icon}</span>
                <span className="min-w-0 flex-1 truncate type-label">{d.label}</span>
                <span className="hidden shrink-0 type-meta text-muted-foreground sm:block">{d.source}</span>
                <ArrowUpRightIcon className="size-4 shrink-0 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}
