import type { CSSProperties, ReactNode } from "react"
import { CheckIcon, QuoteIcon } from "lucide-react"

import {
  boardEmbed,
  clusters,
  concerns,
  coFounders,
  coreTension,
  decision,
  discoveryIntro,
  findings,
  findingsQuestion,
  indicators,
  nextSteps,
  principles,
  privacyJourney,
  problem,
  problems,
  product,
  productFlow,
  stats,
  subtext,
  valueAdds,
  valueIdeas,
} from "@/data/discovery"
import { cn } from "@/lib/utils"

// Onsite → Discovery. Content lives in data/discovery.ts.

const ACCENT = "#f56740"
const enter = (i: number) => ({ "--enter-i": i }) as CSSProperties
const card = "surface p-5"

function Block({
  index,
  eyebrow,
  title,
  children,
}: {
  index: number
  eyebrow: string
  title: string
  children: ReactNode
}) {
  return (
    <section className="flex enter flex-col gap-4" style={enter(index)}>
      <div className="flex flex-col gap-1">
        <p className="type-meta font-medium tracking-wide uppercase" style={{ color: ACCENT }}>
          {eyebrow}
        </p>
        <h2 className="type-section">{title}</h2>
      </div>
      {children}
    </section>
  )
}

function Num({ children }: { children: ReactNode }) {
  return (
    <span
      className="flex size-6 shrink-0 items-center justify-center rounded-full text-[11px] font-semibold text-white"
      style={{ background: ACCENT }}
    >
      {children}
    </span>
  )
}

/** A numbered row of steps joined by a line, even widths. */
function Steps({ items }: { items: readonly string[] }) {
  return (
    <ol className="grid gap-3 sm:grid-cols-4">
      {items.map((step, i) => (
        <li key={step} className="relative flex flex-col gap-2">
          <div className="flex items-center gap-2">
            <Num>{i + 1}</Num>
            {i < items.length - 1 && (
              <span className="hidden h-px flex-1 bg-border sm:block" />
            )}
          </div>
          <span className="pr-2 type-label">{step}</span>
        </li>
      ))}
    </ol>
  )
}

export function Discovery() {
  return (
    <div className="flex flex-col gap-14">
      <header className="flex enter flex-col gap-2" style={enter(0)}>
        <h1 className="type-page-title">Discovery</h1>
        <p className="max-w-[60ch] type-body text-muted-foreground">{discoveryIntro}</p>
        <p className="type-meta text-muted-foreground">
          Sources: FigJam “Design Within” discovery board · interview notes
        </p>
      </header>

      {/* Numbers */}
      <section className="grid enter grid-cols-2 gap-3 md:grid-cols-4" style={enter(1)}>
        {stats.map((s) => (
          <div key={s.value} className={cn(card, "flex flex-col gap-1.5")}>
            <span className="text-3xl font-semibold tracking-tight" style={{ color: ACCENT }}>
              {s.value}
            </span>
            <span className="type-meta leading-snug text-muted-foreground">{s.label}</span>
          </div>
        ))}
      </section>

      {/* Problem */}
      <Block index={2} eyebrow="The problem" title="Users can’t see what’s in it for them">
        <div className={cn(card, "flex flex-col gap-4")}>
          <p className="text-lg leading-snug font-medium text-balance">{problem.headline}</p>
          <ul className="grid gap-2 sm:grid-cols-2">
            {problem.points.map((p) => (
              <li key={p} className="flex gap-2 type-label text-muted-foreground">
                <span className="mt-2 size-1.5 shrink-0 rounded-full" style={{ background: ACCENT }} />
                {p}
              </li>
            ))}
          </ul>
        </div>
        <blockquote className="flex gap-3 rounded-xl bg-muted px-5 py-4">
          <QuoteIcon className="size-4 shrink-0 translate-y-0.5 text-muted-foreground" />
          <div className="flex flex-col gap-1">
            <p className="type-label">{coFounders}</p>
            <p className="type-meta text-muted-foreground">From the co-founders</p>
          </div>
        </blockquote>
      </Block>

      {/* Product */}
      <Block index={3} eyebrow="Context" title="How the product works">
        <div className="grid gap-3 sm:grid-cols-2">
          {product.map((p) => (
            <div key={p.name} className={cn(card, "flex flex-col gap-1")}>
              <h3 className="type-card-title">{p.name}</h3>
              <p className="type-label text-muted-foreground">{p.body}</p>
            </div>
          ))}
        </div>
        <Steps items={productFlow} />
      </Block>

      {/* What we heard */}
      <Block index={4} eyebrow="What we heard" title="Affinity map: 29 quotes, four themes">
        <div className="grid gap-3 sm:grid-cols-2">
          {clusters.map((c) => (
            <div key={c.title} className={cn(card, "flex flex-col gap-3")}>
              <div className="flex items-center justify-between gap-2">
                <h3 className="type-card-title">{c.title}</h3>
                <span
                  className={cn(
                    "rounded-full px-2 py-0.5 text-[11px] font-medium",
                    c.tone === "pain" ? "bg-[#fdebe5] text-[#ce4a25]" : "bg-[#e6f4ea] text-[#237a3b]"
                  )}
                >
                  {c.count} quotes
                </span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {c.roles.map((r) => (
                  <span key={r} className="rounded-md bg-muted px-2 py-0.5 type-meta text-muted-foreground">
                    {r}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
        <div className={cn(card, "flex flex-col gap-3")}>
          <h3 className="type-card-title">Concerns people raised</h3>
          <ul className="grid gap-x-6 gap-y-2 sm:grid-cols-2">
            {concerns.map((c) => (
              <li key={c} className="type-label text-muted-foreground">“{c}”</li>
            ))}
          </ul>
        </div>
      </Block>

      {/* Subtext */}
      <Block index={5} eyebrow="Reading between the lines" title="What they said, what they meant">
        <div className="surface divide-y overflow-hidden">
          {subtext.map((s) => (
            <div key={s.said} className="grid gap-1 px-5 py-3 sm:grid-cols-2 sm:gap-6">
              <p className="type-label">“{s.said}”</p>
              <p className="type-label text-muted-foreground">{s.meant}</p>
            </div>
          ))}
        </div>
        <p
          className="rounded-xl px-5 py-4 type-label font-medium"
          style={{ background: "#fdebe5", color: "#9a3412" }}
        >
          {coreTension}
        </p>
      </Block>

      {/* Problems */}
      <Block index={6} eyebrow="Where the value is" title="High-value problems">
        <div className="grid gap-3 sm:grid-cols-2">
          {problems.map((p) => (
            <div key={p.id} className={cn(card, "flex flex-col gap-1.5")}>
              <span className="type-meta font-semibold" style={{ color: ACCENT }}>{p.id}</span>
              <h3 className="type-card-title">{p.title}</h3>
              <p className="type-label text-muted-foreground">{p.body}</p>
            </div>
          ))}
        </div>
        <div className="flex flex-col gap-2">
          <p className="type-meta text-muted-foreground">What users said they’d value</p>
          <div className="flex flex-wrap gap-1.5">
            {valueIdeas.map((v) => (
              <span key={v} className="rounded-full border px-3 py-1 type-label">{v}</span>
            ))}
          </div>
        </div>
      </Block>

      {/* Value for users */}
      <Block index={7} eyebrow="Value for users" title="What people get out of it">
        <div className="flex flex-col gap-6">
          {valueAdds.map((g) => (
            <div key={g.group} className="flex flex-col gap-3">
              <h3 className="type-card-title text-muted-foreground">{g.group}</h3>
              <div className="grid gap-3 sm:grid-cols-2">
                {g.items.map((v) => (
                  <div key={v.title} className={cn(card, "flex flex-col gap-1.5")}>
                    <div className="flex items-start justify-between gap-3">
                      <h4 className="type-card-title">{v.title}</h4>
                      <span className="shrink-0 rounded-full bg-[#fdebe5] px-2 py-0.5 text-[11px] font-medium text-[#ce4a25]">
                        {v.where}
                      </span>
                    </div>
                    <p className="type-label text-muted-foreground">{v.body}</p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </Block>

      {/* Principles + KEIs */}
      <Block index={8} eyebrow="Design principles" title="Three principles, three ways to know it works">
        <div className="grid gap-3 md:grid-cols-3">
          {principles.map((p, i) => (
            <div key={p.title} className={cn(card, "flex flex-col gap-3")}>
              <Num>{i + 1}</Num>
              <h3 className="type-card-title">{p.title}</h3>
              <p className="type-label text-muted-foreground">{p.body}</p>
              <div className="mt-auto border-t pt-3">
                <p className="type-label font-medium">“{indicators[i].quote}”</p>
                <p className="type-meta text-muted-foreground">Reverses: {indicators[i].reverses}</p>
              </div>
            </div>
          ))}
        </div>
      </Block>

      {/* FigJam embed */}
      <section className="flex enter flex-col gap-3" style={enter(9)}>
        <div className="flex items-center justify-between gap-3">
          <p className="type-meta text-muted-foreground">{boardEmbed.title}</p>
          <a
            href={boardEmbed.url}
            target="_blank"
            rel="noreferrer"
            className="type-meta font-medium hover:underline"
            style={{ color: ACCENT }}
          >
            Open in FigJam ↗
          </a>
        </div>
        <iframe
          src={`https://www.figma.com/embed?embed_host=share&url=${encodeURIComponent(boardEmbed.url)}`}
          title={boardEmbed.title}
          allowFullScreen
          loading="lazy"
          className="surface aspect-[16/10] w-full bg-white"
        />
      </section>

      {/* Privacy journey */}
      <Block index={9} eyebrow="Privacy" title="Privacy across the session">
        <div className="grid gap-3 md:grid-cols-3">
          {privacyJourney.map((col) => (
            <div key={col.phase} className={cn(card, "flex flex-col gap-3")}>
              <h3 className="type-card-title">{col.phase}</h3>
              <ul className="flex flex-col gap-2">
                {col.items.map((it) => (
                  <li key={it} className="flex gap-2 type-label text-muted-foreground">
                    <CheckIcon className="mt-0.5 size-3.5 shrink-0" style={{ color: "#30a750" }} />
                    {it}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Block>

      {/* Research */}
      <Block index={10} eyebrow="Desk research" title={findingsQuestion}>
        <div className="grid gap-3 md:grid-cols-3">
          {findings.map((f) => (
            <div key={f.title} className={cn(card, "flex flex-col gap-2")}>
              <span className="text-2xl font-semibold tracking-tight" style={{ color: ACCENT }}>
                {f.stat}
              </span>
              <h3 className="type-card-title">{f.title}</h3>
              <p className="type-meta leading-relaxed text-muted-foreground">{f.body}</p>
            </div>
          ))}
        </div>
      </Block>

      {/* Decision */}
      <Block index={11} eyebrow={`Decision · ${decision.date}`} title={decision.title}>
        <div className={cn(card, "flex flex-col gap-4")}>
          <p className="type-label text-muted-foreground">{decision.why}</p>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="type-meta text-muted-foreground">
                  <th className="border-b py-2 pr-4 font-normal" />
                  <th className="border-b py-2 pr-4 font-normal">OS-level nudges</th>
                  <th className="border-b py-2 font-medium" style={{ color: ACCENT }}>Widget (chosen)</th>
                </tr>
              </thead>
              <tbody>
                {decision.compare.map((r) => (
                  <tr key={r.label}>
                    <td className="border-b py-2.5 pr-4 text-muted-foreground">{r.label}</td>
                    <td className="border-b py-2.5 pr-4">{r.os}</td>
                    <td className="border-b py-2.5 font-medium">{r.panel}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <Steps items={decision.stages} />
        </div>
      </Block>

      {/* Next */}
      <Block index={12} eyebrow="Next" title="Questions for the next round">
        <ul className="surface divide-y overflow-hidden">
          {nextSteps.map((n) => (
            <li key={n} className="flex items-start gap-3 px-5 py-3 type-label">
              <span className="mt-0.5 size-4 shrink-0 rounded border" />
              {n}
            </li>
          ))}
        </ul>
      </Block>
    </div>
  )
}
