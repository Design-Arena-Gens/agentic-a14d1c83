import Link from "next/link";
import {
  promptJourneys,
  promptSectors,
  quickActions,
  signalRadar,
} from "@/data/atlas";
import { PromptPlanner } from "@/components/prompt-planner";

const horizonPalette: Record<
  (typeof promptJourneys)[number]["horizon"],
  string
> = {
  exploratory: "from-sky-500/80 to-emerald-400/70",
  iterative: "from-purple-500/80 to-indigo-400/70",
  deployment: "from-orange-500/80 to-rose-400/70",
};

export default function Home() {
  return (
    <div className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(34,197,94,0.16),_transparent_55%),radial-gradient(circle_at_bottom,_rgba(12,74,110,0.2),_transparent_60%)]" />
      <main className="relative mx-auto flex min-h-screen max-w-6xl flex-col gap-20 px-6 pb-24 pt-24 sm:px-10 lg:px-16">
        <section className="relative rounded-[3rem] border border-white/10 bg-zinc-950/80 px-8 py-14 shadow-2xl shadow-emerald-500/20 sm:px-12 sm:py-20 lg:px-16">
          <div className="absolute -left-16 top-12 hidden h-60 w-60 rounded-full bg-emerald-500/20 blur-3xl sm:block" />
          <div className="absolute -right-12 -top-20 h-44 w-44 rounded-full bg-cyan-500/20 blur-3xl" />
          <div className="relative flex flex-col gap-10 lg:flex-row">
            <div className="flex-1 space-y-6">
              <p className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1 text-xs font-medium uppercase tracking-[0.4em] text-emerald-200/90">
                ChatPT Atlas
              </p>
              <h1 className="text-4xl font-semibold tracking-tight text-white sm:text-5xl lg:text-6xl">
                Navigate every prompt you need to pilot high-trust AI workflows.
              </h1>
              <p className="max-w-2xl text-base text-zinc-300 sm:text-lg">
                The Atlas is a living navigation stack for product, research,
                and go-to-market leaders who are training copilots to think with
                them. Chart sectors of prompt expertise, remix proven journeys,
                and land adoption plans that resist drift.
              </p>
              <div className="flex flex-wrap gap-3">
                <Link
                  href="#sectors"
                  className="rounded-full bg-emerald-500 px-6 py-3 text-sm font-semibold text-emerald-950 transition hover:bg-emerald-400"
                >
                  Explore the Sectors
                </Link>
                <Link
                  href="#planner"
                  className="rounded-full border border-white/20 px-6 py-3 text-sm font-semibold text-white transition hover:border-emerald-400/80 hover:text-emerald-200"
                >
                  Build a Prompt Plan
                </Link>
              </div>
            </div>
            <div className="relative flex-1 rounded-3xl border border-white/10 bg-gradient-to-br from-white/10 via-zinc-900/60 to-zinc-950/80 p-8">
              <div className="absolute inset-x-10 -top-8 h-6 rounded-full bg-gradient-to-r from-transparent via-emerald-400/60 to-transparent blur-lg" />
              <h2 className="text-sm font-semibold uppercase tracking-[0.4em] text-emerald-200/80">
                Atlas Snapshot
              </h2>
              <div className="mt-6 grid grid-cols-2 gap-4">
                {promptSectors.map((sector) => (
                  <article
                    key={sector.id}
                    className="rounded-2xl border border-white/5 bg-zinc-900/50 p-4 shadow-inner shadow-black/40"
                  >
                    <p className="text-xs uppercase tracking-[0.3em] text-emerald-200/70">
                      Sector
                    </p>
                    <h3 className="mt-2 text-lg font-semibold text-white">
                      {sector.name}
                    </h3>
                    <p className="mt-2 text-xs text-zinc-400">
                      {sector.description}
                    </p>
                    <p className="mt-3 text-[11px] uppercase tracking-[0.3em] text-zinc-500">
                      {sector.nodes.length} modular prompts
                    </p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="sectors" className="space-y-8">
          <header className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.4em] text-emerald-300/70">
                Sector Map
              </p>
              <h2 className="text-3xl font-semibold text-white sm:text-4xl">
                Modular prompt constellations built for cross-functional leaders.
              </h2>
            </div>
            <p className="max-w-xl text-sm text-zinc-400">
              Each sector acts like a mission patch: a curated lane of prompts
              designed to ship bias-resistant outputs. Pair sectors with
              journeys for full-stack activation.
            </p>
          </header>

          <div className="grid gap-6 md:grid-cols-2">
            {promptSectors.map((sector) => (
              <article
                key={sector.id}
                className="group relative overflow-hidden rounded-3xl border border-white/10 bg-zinc-950/70 p-7 transition hover:border-emerald-400/60 hover:shadow-xl hover:shadow-emerald-500/20"
              >
                <div className="absolute -right-12 top-0 h-40 w-40 rounded-full bg-emerald-500/10 blur-3xl transition group-hover:bg-emerald-400/20" />
                <p className="text-xs font-semibold uppercase tracking-[0.4em] text-emerald-200/80">
                  {sector.name}
                </p>
                <h3 className="mt-4 text-2xl font-semibold text-white">
                  {sector.description}
                </h3>
                <ul className="mt-8 space-y-4">
                  {sector.nodes.map((node) => (
                    <li
                      key={node.title}
                      className="rounded-2xl bg-zinc-900/80 p-4 transition group-hover:bg-zinc-900/60"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <p className="text-sm font-semibold text-white">
                          {node.title}
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {node.tags.map((tag) => (
                            <span
                              key={tag}
                              className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[11px] uppercase tracking-[0.2em] text-emerald-200/80"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>
                      <p className="mt-3 text-sm text-zinc-400">
                        {node.summary}
                      </p>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section className="space-y-10">
          <header className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.4em] text-emerald-300/70">
                Proven Journeys
              </p>
              <h2 className="text-3xl font-semibold text-white sm:text-4xl">
                Choose a trajectory and ship value this quarter.
              </h2>
            </div>
            <p className="max-w-xl text-sm text-zinc-400">
              These multi-step journeys stitch prompts into meaningful
              operations. Copy, adapt, and replay with your telemetry loops.
            </p>
          </header>

          <div className="grid gap-6 lg:grid-cols-3">
            {promptJourneys.map((journey) => (
              <article
                key={journey.id}
                className="relative flex h-full flex-col overflow-hidden rounded-3xl border border-white/10 bg-zinc-950/70 p-6 transition hover:border-emerald-400/60 hover:shadow-xl hover:shadow-emerald-500/15"
              >
                <div
                  className={`absolute -left-1/2 top-0 h-32 w-full bg-gradient-to-r ${horizonPalette[journey.horizon]} opacity-60 blur-3xl`}
                />
                <div className="relative space-y-3">
                  <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.3em] text-white/80">
                    {journey.title}
                  </span>
                  <p className="text-sm text-emerald-200/80">
                    Horizon: {journey.horizon.toUpperCase()}
                  </p>
                  <p className="text-sm text-zinc-300">{journey.goal}</p>
                </div>
                <ul className="relative mt-6 flex flex-1 flex-col gap-4 text-sm text-zinc-300">
                  {journey.steps.map((step, index) => (
                    <li key={step.title} className="rounded-2xl bg-zinc-900/70 p-4">
                      <p className="text-xs uppercase tracking-[0.3em] text-emerald-200/70">
                        Step {index + 1}
                      </p>
                      <p className="mt-2 font-semibold text-white">
                        {step.title}
                      </p>
                      <p className="mt-2 text-zinc-400">{step.detail}</p>
                    </li>
                  ))}
                </ul>
                <p className="relative mt-6 text-xs font-semibold uppercase tracking-[0.3em] text-emerald-200/80">
                  Success Signal: {journey.metric}
                </p>
              </article>
            ))}
          </div>
        </section>

        <section id="planner">
          <PromptPlanner />
        </section>

        <section className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="space-y-6 rounded-3xl border border-white/10 bg-zinc-950/70 p-8">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.4em] text-emerald-300/70">
                  Mission Ops
                </p>
                <h3 className="text-2xl font-semibold text-white">
                  Quick actions to move from theory to practice.
                </h3>
              </div>
              <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-4 py-1 text-xs font-medium text-emerald-100">
                Field Ready
              </span>
            </div>
            <ul className="space-y-4">
              {quickActions.map((action) => (
                <li
                  key={action.id}
                  className="rounded-2xl border border-white/10 bg-zinc-900/60 p-5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <h4 className="text-lg font-semibold text-white">
                      {action.label}
                    </h4>
                    <span className="rounded-full border border-white/10 bg-white/10 px-3 py-1 text-[11px] uppercase tracking-[0.3em] text-emerald-200/80">
                      {action.outcome}
                    </span>
                  </div>
                  <p className="mt-3 text-sm text-zinc-400">
                    {action.description}
                  </p>
                </li>
              ))}
            </ul>
          </div>
          <div className="space-y-6 rounded-3xl border border-white/10 bg-zinc-950/70 p-8">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.4em] text-emerald-300/70">
                Signal Radar
              </p>
              <h3 className="text-2xl font-semibold text-white">
                Track the forces shaping next-gen prompting.
              </h3>
              <p className="mt-2 text-sm text-zinc-400">
                Stay ahead with frameworks, toolkits, and emerging trends to
                plug into your guardrails.
              </p>
            </div>
            <ul className="space-y-4">
              {signalRadar.map((signal) => (
                <li
                  key={signal.id}
                  className="rounded-2xl border border-white/10 bg-zinc-900/60 p-5"
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="rounded-full border border-white/10 bg-white/10 px-3 py-1 text-[11px] uppercase tracking-[0.3em] text-emerald-200/80">
                      {signal.type}
                    </span>
                    <Link
                      href={signal.link}
                      target="_blank"
                      className="text-xs font-semibold uppercase tracking-[0.3em] text-emerald-200/80 hover:text-emerald-100"
                    >
                      Open Resource →
                    </Link>
                  </div>
                  <p className="mt-3 text-lg font-semibold text-white">
                    {signal.label}
                  </p>
                  <p className="mt-2 text-sm text-zinc-400">{signal.synopsis}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>
    </div>
  );
}
