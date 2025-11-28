"use client";

import { useMemo, useState } from "react";
import { promptJourneys, promptSectors } from "@/data/atlas";

const horizonLabels = {
  exploratory: "Exploratory",
  iterative: "Iterative",
  deployment: "Deployment",
} as const;

export function PromptPlanner() {
  const [selectedSectorId, setSelectedSectorId] = useState(promptSectors[0].id);
  const [selectedHorizon, setSelectedHorizon] =
    useState<(typeof promptJourneys)[number]["horizon"]>("exploratory");

  const sector = useMemo(
    () => promptSectors.find((item) => item.id === selectedSectorId),
    [selectedSectorId],
  );

  const journeys = useMemo(
    () =>
      promptJourneys.filter((journey) => journey.horizon === selectedHorizon),
    [selectedHorizon],
  );

  return (
    <section className="relative z-10 overflow-hidden rounded-3xl border border-white/10 bg-zinc-950/70 p-8 shadow-xl shadow-emerald-500/10 sm:p-10">
      <div className="absolute -right-32 -top-32 h-64 w-64 rounded-full bg-emerald-500/20 blur-3xl" />
      <div className="flex flex-col gap-10">
        <header className="space-y-2">
          <p className="text-sm uppercase tracking-[0.4em] text-emerald-300/70">
            Prompt Planner
          </p>
          <h3 className="text-2xl font-semibold text-white sm:text-3xl">
            Mix and match the atlas to design your next working session.
          </h3>
          <p className="max-w-2xl text-sm text-zinc-400 sm:text-base">
            Choose the arena you&apos;re operating in and the change horizon
            you&apos;re targeting. The planner surfaces the most relevant
            prompt journeys and building blocks so you can orchestrate a
            confident rollout.
          </p>
        </header>

        <div className="grid gap-6 lg:grid-cols-[240px_1fr]">
          <div className="space-y-6 rounded-2xl border border-white/10 bg-white/5 p-4">
            <div>
              <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-zinc-400">
                Arena
              </h4>
              <div className="mt-3 flex flex-col gap-2">
                {promptSectors.map((item) => {
                  const isActive = item.id === selectedSectorId;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setSelectedSectorId(item.id)}
                      className={`rounded-xl border px-3 py-2 text-left transition ${
                        isActive
                          ? "border-emerald-400/60 bg-emerald-500/10 text-white shadow-inner shadow-emerald-500/20"
                          : "border-white/5 bg-transparent text-zinc-300 hover:border-white/20 hover:bg-white/5"
                      }`}
                    >
                      <span className="block text-sm font-medium">
                        {item.name}
                      </span>
                      <span className="mt-0.5 block text-xs text-zinc-400">
                        {item.description}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-zinc-400">
                Horizon
              </h4>
              <div className="mt-3 grid grid-cols-3 gap-2">
                {Object.entries(horizonLabels).map(([key, label]) => {
                  const isActive = key === selectedHorizon;
                  return (
                    <button
                      key={key}
                      type="button"
                      onClick={() =>
                        setSelectedHorizon(key as typeof selectedHorizon)
                      }
                      className={`rounded-lg border px-3 py-2 text-sm transition ${
                        isActive
                          ? "border-emerald-400/60 bg-emerald-500/10 text-white"
                          : "border-white/5 text-zinc-300 hover:border-white/20 hover:bg-white/5"
                      }`}
                    >
                      {label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="space-y-8 rounded-2xl border border-white/5 bg-zinc-900/40 p-6">
            <div className="space-y-3">
              <h4 className="text-sm font-semibold text-white">
                Journey Blueprints
              </h4>
              <div className="grid gap-4 lg:grid-cols-2">
                {journeys.map((journey) => (
                  <article
                    key={journey.id}
                    className="relative overflow-hidden rounded-2xl border border-white/10 bg-zinc-950/60 p-4 transition hover:border-emerald-400/50 hover:shadow-lg hover:shadow-emerald-500/10"
                  >
                    <span className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-emerald-400/80 to-transparent" />
                    <p className="text-xs uppercase tracking-[0.3em] text-emerald-300/70">
                      {horizonLabels[journey.horizon]}
                    </p>
                    <h5 className="mt-2 text-lg font-semibold text-white">
                      {journey.title}
                    </h5>
                    <p className="mt-2 text-sm text-zinc-400">{journey.goal}</p>
                    <p className="mt-3 text-xs font-medium text-emerald-200">
                      Success Signal: {journey.metric}
                    </p>
                    <ul className="mt-4 space-y-2 text-xs text-zinc-300">
                      {journey.steps.map((step) => (
                        <li key={step.title} className="flex gap-2">
                          <span className="mt-1 h-2 w-2 rounded-full bg-emerald-300/80" />
                          <div>
                            <p className="font-semibold text-white/90">
                              {step.title}
                            </p>
                            <p className="text-zinc-400">{step.detail}</p>
                          </div>
                        </li>
                      ))}
                    </ul>
                  </article>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-white/5 bg-zinc-950/40 p-4">
              <div className="flex items-center justify-between gap-4 border-b border-white/5 pb-3">
                <div>
                  <h4 className="text-sm font-semibold text-white">
                    Building Blocks
                  </h4>
                  <p className="text-xs text-zinc-400">
                    Drop these prompts into your stack as modular components.
                  </p>
                </div>
                <span className="rounded-full border border-emerald-400/50 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-100">
                  {sector?.name}
                </span>
              </div>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {sector?.nodes.map((node) => (
                  <article
                    key={node.title}
                    className="rounded-xl border border-white/5 bg-white/5 p-4"
                  >
                    <h5 className="text-sm font-semibold text-white">
                      {node.title}
                    </h5>
                    <p className="mt-2 text-xs text-zinc-300">{node.summary}</p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {node.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-white/10 bg-zinc-950/50 px-3 py-1 text-[11px] uppercase tracking-[0.2em] text-emerald-200/80"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
