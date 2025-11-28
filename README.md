## ChatPT Atlas

ChatPT Atlas is a prompt-operations cockpit for cross-functional teams who are building high-trust AI workflows. Explore modular prompt sectors, curated activation journeys, and a dynamic planner that suggests the best prompt choreography for your next initiative.

### ✨ Highlights

- Sector map covering research, product, and growth prompt constellations
- Proven multi-step journeys with success signals and step-by-step guidance
- Interactive planner that remixes sectors and horizons into actionable blueprints
- Signal radar and mission ops kits to translate strategy into execution

### 🧱 Tech Stack

- [Next.js 16](https://nextjs.org/) App Router
- React 19
- Tailwind CSS v4 (inline theme) with custom gradients and glassmorphism styling
- TypeScript-first data modelling for the atlas content

### 🚀 Local Development

```bash
npm install
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000) to explore the Atlas. Edit files inside `src/`—hot reloading is enabled.

### 🧪 Quality

```bash
npm run lint
npm run build
```

These commands verify the app against ESLint rules and ensure it can be bundled for production.

### ☁️ Deployment

The project is wired for Vercel. Deployments can be triggered with:

```bash
vercel deploy --prod --yes --token $VERCEL_TOKEN --name agentic-a14d1c83
```

The current production deployment lives at **https://agentic-a14d1c83.vercel.app**.
