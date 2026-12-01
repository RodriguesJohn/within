import type { CSSProperties } from "react"
import { ArrowUpRightIcon, CheckIcon, SparklesIcon } from "lucide-react"

import { ideas, ideasFraming, PAPER_IDEAS_URL, placements, pursued } from "@/data/ideas"
import { cn } from "@/lib/utils"

// Onsite → Ideas. Content lives in data/ideas.ts (extracted from Paper).

const ACCENT = "#f56740"
const enter = (i: number) => ({ "--enter-i": i }) as CSSProperties

function Picked() {
  return (
    <span className="inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-medium text-white" style={{ background: ACCENT }}>
      <SparklesIcon className="size-3" /> Pursued
    </span>
  )
}

export function Ideas() {
  return (
    <div className="flex flex-col gap-14">
      <header className="flex enter flex-col gap-3" style={enter(0)}>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h1 className="type-page-title">Ideas</h1>
          <a href={PAPER_IDEAS_URL} target="_blank" rel="noreferrer"
            className="inline-flex items-center gap-1 type-meta font-medium hover:underline" style={{ color: ACCENT }}>
            Open in Paper <ArrowUpRightIcon className="size-3.5" />
          </a>
        </div>
        <div className="flex flex-col gap-2 rounded-2xl bg-black p-6 text-white">
          <h2 className="text-xl font-semibold tracking-tight">{ideasFraming.title}</h2>
          <p className="max-w-[64ch] text-sm leading-6 text-white/75">{ideasFraming.body}</p>
        </div>
      </header>

      {ideas.map((idea, i) => (
        <section key={idea.id} className="flex enter flex-col gap-4" style={enter(i + 1)}>
          <div className="flex flex-col gap-1">
            <div className="flex items-center gap-2">
              <p className="type-meta font-medium tracking-wide uppercase" style={{ color: ACCENT }}>{idea.label}</p>
              {idea.picked && <Picked />}
            </div>
            <h2 className="type-section">{idea.name}</h2>
            <p className="type-label text-muted-foreground">{idea.oneLiner}</p>
          </div>

          <figure className={cn("surface overflow-hidden", idea.picked && "ring-2 ring-[#f56740]/40")}>
            <img src={idea.image} alt={idea.imageAlt} loading="lazy" className="block w-full" />
            <figcaption className="flex flex-wrap gap-1.5 border-t px-4 py-3">
              {idea.screens.map((s) => (
                <span key={s} className="rounded-md bg-muted px-2 py-0.5 type-meta text-muted-foreground">{s}</span>
              ))}
            </figcaption>
          </figure>

          {idea.more && (
            <div className="grid gap-3 sm:grid-cols-3">
              {idea.more.map((m) => (
                <figure key={m.src} className="surface overflow-hidden">
                  <img src={m.src} alt={m.label} loading="lazy" className="block aspect-[16/10] w-full object-cover object-top" />
                  <figcaption className="border-t px-3 py-2 type-meta text-muted-foreground">{m.label}</figcaption>
                </figure>
              ))}
            </div>
          )}

          <div className="grid gap-3 md:grid-cols-[1.2fr_1fr] md:items-start">
            <div className="surface flex flex-col gap-3 p-5">
              <h3 className="type-card-title">How it works</h3>
              <div className="flex flex-col gap-3 type-label leading-relaxed text-secondary-ink">
                {idea.note.intro.map((t) => <p key={t}>{t}</p>)}
                {idea.note.points.map((pt) => (
                  <p key={pt.text}>
                    {pt.label && <strong className="font-semibold text-foreground">{pt.label} </strong>}
                    {pt.text}
                  </p>
                ))}
              </div>
              {idea.note.verdict && (
                <div className="flex flex-col gap-1 rounded-xl bg-black p-4 text-white">
                  <p className="text-sm font-semibold">{idea.note.verdict.title}</p>
                  <p className="text-[13px] leading-5 text-white/80">{idea.note.verdict.text}</p>
                </div>
              )}
            </div>
            <div className="flex flex-col gap-3 rounded-2xl p-5 md:sticky md:top-6" style={{ background: "#fdebe5" }}>
              <h3 className="type-card-title" style={{ color: "#9a3412" }}>Value for users</h3>
              <ul className="flex flex-col gap-3">
                {idea.value.map((v) => (
                  <li key={v.title} className="flex gap-2">
                    <CheckIcon className="mt-0.5 size-4 shrink-0" style={{ color: ACCENT }} />
                    <span className="flex flex-col">
                      <span className="type-label font-medium text-[#431407]">{v.title}</span>
                      <span className="type-meta text-[#9a3412]/80">{v.body}</span>
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      ))}

      <section className="flex enter flex-col gap-4" style={enter(ideas.length + 1)}>
        <div className="flex flex-col gap-1">
          <p className="type-meta font-medium tracking-wide uppercase" style={{ color: ACCENT }}>Key explorations</p>
          <h2 className="type-section">Where the companion could live</h2>
        </div>
        <div className="grid gap-3 md:grid-cols-3">
          {placements.map((p) => (
            <div key={p.name} className={cn("surface flex flex-col overflow-hidden", p.picked && "ring-2 ring-[#f56740]/40")}>
              <img src={p.image} alt={p.name} loading="lazy" className="block aspect-[16/10] w-full object-cover object-right-top" />
              <div className="flex flex-1 flex-col gap-2 p-4">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="type-card-title">{p.name}</h3>
                  {p.picked && <Picked />}
                </div>
                <p className="type-meta leading-relaxed text-muted-foreground">{p.body}</p>
                <p className="mt-auto flex gap-1.5 pt-1 type-meta font-medium text-foreground">
                  <CheckIcon className="mt-0.5 size-3.5 shrink-0" style={{ color: ACCENT }} />
                  {p.value}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="enter flex gap-3 rounded-2xl p-5" style={{ ...enter(ideas.length + 2), background: "#fdebe5" }}>
        <SparklesIcon className="mt-0.5 size-4 shrink-0" style={{ color: ACCENT }} />
        <div className="flex flex-col gap-1">
          <h2 className="type-card-title text-[#431407]">The direction I pursued</h2>
          <p className="type-label text-[#9a3412]">{pursued}</p>
        </div>
      </section>
    </div>
  )
}
