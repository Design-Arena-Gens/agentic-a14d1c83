export type PromptNode = {
  title: string;
  summary: string;
  tags: string[];
};

export type PromptSector = {
  id: string;
  name: string;
  description: string;
  nodes: PromptNode[];
};

export type JourneyStep = {
  title: string;
  detail: string;
};

export type PromptJourney = {
  id: string;
  title: string;
  goal: string;
  horizon: "exploratory" | "iterative" | "deployment";
  steps: JourneyStep[];
  metric: string;
};

export type Signal = {
  id: string;
  label: string;
  type: "trend" | "framework" | "toolkit";
  synopsis: string;
  link: string;
};

export type QuickAction = {
  id: string;
  label: string;
  description: string;
  outcome: string;
};

export const promptSectors: PromptSector[] = [
  {
    id: "research-foundry",
    name: "Research Foundry",
    description:
      "Rigorously test hypotheses with structured prompting patterns for discovery sprints and desk research.",
    nodes: [
      {
        title: "Concept Scaffolder",
        summary:
          "Layer context, voice, and citation rules to produce academically styled concept notes.",
        tags: ["analysis", "citations", "formal"],
      },
      {
        title: "Contrarian Radar",
        summary:
          "Generate opposing viewpoints to stress-test findings before socializing them with stakeholders.",
        tags: ["debate", "stress-test", "alignment"],
      },
      {
        title: "Source Map Summaries",
        summary:
          "Condense long-form reports into digestible matrices with context-sensitive key takeaways.",
        tags: ["summaries", "long-form"],
      },
    ],
  },
  {
    id: "product-lab",
    name: "Product Lab",
    description:
      "Go from fuzzy ideas to launch-ready specs with blueprints tailored to product thinkers.",
    nodes: [
      {
        title: "User Story Atlas",
        summary:
          "Craft multidimensional user stories including motivations, tensions, and success indicators.",
        tags: ["ux", "sprints"],
      },
      {
        title: "Release Narrative",
        summary:
          "Translate roadmap milestones into messaging pillars for customer-facing comms.",
        tags: ["marketing", "roadmap"],
      },
      {
        title: "Feasibility Triad",
        summary:
          "Balance desirability, viability, and feasibility with structured prompts that surface constraints.",
        tags: ["prioritization", "decision-making"],
      },
    ],
  },
  {
    id: "growth-forge",
    name: "Growth Forge",
    description:
      "Architect acquisition experiments and lifecycle messaging with prompts that adapt to performance signals.",
    nodes: [
      {
        title: "Cold Outreach Combinator",
        summary:
          "Create outreach scripts that remix tone, proof points, and CTAs to match different persona energies.",
        tags: ["sales", "personalization"],
      },
      {
        title: "Lifecycle Canvas",
        summary:
          "Draft retention campaigns that align message timing to product telemetry moments.",
        tags: ["retention", "automation"],
      },
      {
        title: "Experiment Loop Generator",
        summary:
          "Outline end-to-end A/B experiments including hypotheses, measurement, and follow-up prompts.",
        tags: ["experiments", "analytics"],
      },
    ],
  },
];

export const promptJourneys: PromptJourney[] = [
  {
    id: "northstar-discovery",
    title: "North Star Discovery",
    goal: "Turn ambiguous executive mandate into a clarified initiative charter.",
    horizon: "exploratory",
    metric: "4 insight vectors validated",
    steps: [
      {
        title: "Situational Baseline",
        detail:
          "Document the current state narrative using the Concept Scaffolder prompt with a 3-paragraph limit.",
      },
      {
        title: "Tension Surfacing",
        detail:
          "Run Contrarian Radar to surface 5 strategic risks and countermeasures per risk.",
      },
      {
        title: "Opportunity Matrix",
        detail:
          "Use Source Map Summaries to compare three opportunity corridors with value vs. effort commentary.",
      },
      {
        title: "Leadership Brief",
        detail:
          "Synthesize into a 6-slide outline targeted at executive stakeholders with call-to-action prompts.",
      },
    ],
  },
  {
    id: "velocity-shiproom",
    title: "Velocity Shiproom",
    goal: "Accelerate a weekly release cycle with higher narrative clarity.",
    horizon: "iterative",
    metric: "Cycle time under 5 days",
    steps: [
      {
        title: "Backlog Calibration",
        detail:
          "Invoke User Story Atlas to rephrase top backlog items with test acceptance criteria.",
      },
      {
        title: "Scope Signals",
        detail:
          "Apply Feasibility Triad prompts to flag resourcing risks ahead of sprint planning.",
      },
      {
        title: "Narrative Alignment",
        detail:
          "Spin up Release Narrative sequences for customer update emails and PMM briefs.",
      },
      {
        title: "Learning Loop",
        detail:
          "Embed Experiment Loop Generator outputs into sprint review agenda to champion evidence.",
      },
    ],
  },
  {
    id: "pipeline-wake",
    title: "Pipeline Wake",
    goal: "Reboot outbound performance with targeted prompt choreography.",
    horizon: "deployment",
    metric: "+18% meeting rate",
    steps: [
      {
        title: "Persona Remix",
        detail:
          "Run the Cold Outreach Combinator for three persona archetypes and variant proof stacks.",
      },
      {
        title: "Cadence Architecture",
        detail:
          "Use Lifecycle Canvas prompts to map a 6-touch sequence tied to product usage signals.",
      },
      {
        title: "Drift Guardrails",
        detail:
          "Install alignment reminders and escalation triggers directly into each prompt block.",
      },
      {
        title: "Feedback Diff",
        detail:
          "Loop Experiment Loop Generator outputs to compare script versions against reply tone shifts.",
      },
    ],
  },
];

export const signalRadar: Signal[] = [
  {
    id: "prompt-lint",
    label: "Prompt Linting Protocols",
    type: "framework",
    synopsis:
      "Automate QA passes that score prompts for clarity, grounding data, and failsafe instructions.",
    link: "https://promptingguide.ai/frameworks/prompt-linting",
  },
  {
    id: "context-weaving",
    label: "Context Weaving",
    type: "trend",
    synopsis:
      "New orchestration tools stitch real-time telemetry into prompts, expanding adaptive interfaces.",
    link: "https://magazine.promptops.io/context-weaving",
  },
  {
    id: "guardrails-sdk",
    label: "Guardrails SDKs",
    type: "toolkit",
    synopsis:
      "Libraries like NeMo Guardrails and Guidance now abstract away moderation discipline and output specs.",
    link: "https://github.com/NVIDIA/NeMo-Guardrails",
  },
];

export const quickActions: QuickAction[] = [
  {
    id: "workshop",
    label: "Host a Prompt Workshop",
    description:
      "Pull a curated 45-minute session outline with live remixing exercises and follow-up templates.",
    outcome: "Your team gets a reusable working session kit tuned to your domain.",
  },
  {
    id: "audit",
    label: "Audit Your Playbooks",
    description:
      "Run a fast inventory to score prompt coverage against the Prompt Linting Protocols rubric.",
    outcome: "Receive gap analysis with prioritized remediation paths.",
  },
  {
    id: "pilot",
    label: "Launch a Prompt Pilot",
    description:
      "Draft a four-week pilot plan with guardrails, measurement scaffolding, and champion roles.",
    outcome: "Ship a validated workflow with risk controls and signal tracking baked in.",
  },
];
