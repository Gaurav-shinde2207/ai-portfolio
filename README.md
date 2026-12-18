# GAURAV.AI — Gaurav Shinde

Personal portfolio of Gaurav Shinde, an AI Engineer focused on Generative AI, retrieval-augmented generation (RAG), LLM fine-tuning, agentic systems, and evaluation.

This site presents selected engineering work through project case studies, architecture visualisations, implementation details, evaluation evidence, and limitations.

## Links

- Portfolio: https://ai-portfolio-gs.web.app/
- GitHub: https://github.com/Gaurav-shinde2207
- LinkedIn: https://linkedin.com/in/gaurav-shinde-2182b51a1
- X: https://x.com/shindegaurav22

## Featured projects

Project descriptions are maintained in `src/data/projects.ts`.

| Project | Focus | Engineering details |
| --- | --- | --- |
| SQLMind | Self-correcting text-to-SQL agent | LangGraph workflow, SQL allowlist validation, read-only execution, bounded correction, threat modelling, and offline tests. The portfolio documents a 60.7% held-out baseline and 57.1% for retry variants. |
| SQL2NL | Fine-tuned small language model | QLoRA fine-tuning, GGUF export, local serving, and held-out evaluation: 6/8 passes, 0.774 semantic similarity, and 65.1% keyword coverage. |
| FinSight | Financial document RAG | PDF extraction, section-aware chunking, BGE embeddings, ChromaDB retrieval, citation-grounded answers, insufficient-context refusal, and RAGAS/NDCG evaluation. |
| CafeMind | AI-powered café workflow | Conversational ordering, database-grounded menu recommendations, server-side price validation, kitchen operations, and Google Cloud deployment. |

The portfolio also describes a client-facing RAG chatbot built at Tata Consultancy Services. Do not publish client-confidential implementation details or data.

## Technology

- React 19 and TypeScript
- Vite 8
- Tailwind CSS 4 (Vite plugin)
- GSAP and ScrollTrigger
- Framer Motion
- Custom Canvas visualisation
- Lucide React icons

**Architecture note:** this repository is a Vite + React application, not an Astro project.

## Requirements

- Node.js 22 or later
- npm

## Run locally

```bash
git clone https://github.com/Gaurav-shinde2207/ai-portfolio.git
cd ai-portfolio
npm install
npm run dev
```

Vite prints the local development URL in the terminal.

## Quality checks

```bash
npm run typecheck
npm run build
npm run preview
```

The production build runs TypeScript checking before generating the static bundle.

## Project structure

The application entry point is `src/main.tsx`, which mounts `src/App.tsx`.

```text
.
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
└── src/
    ├── App.tsx
    ├── main.tsx
    ├── data/
    │   ├── profile.ts
    │   └── projects.ts
    ├── components/
    │   ├── layout/
    │   ├── sections/
    │   ├── ui/
    │   └── visualizations/
    ├── lib/
    └── styles/
        └── index.css
```

## Design and motion

The visual language uses a dark technical-lab palette with amber and cyan accents, Space Grotesk display typography, Inter body text, and JetBrains Mono technical labels.

The interface includes animated hero text, a neural-network Canvas background, scroll-triggered reveals, architecture-flow visualisations, and responsive layouts. Reduced-motion styles are provided through `prefers-reduced-motion`; the neural Canvas pauses when offscreen or when the document is hidden.

## Updating content

- Personal details, experience, education, and contact channels: `src/data/profile.ts`
- Project descriptions, architecture steps, evaluation values, limitations, and repository links: `src/data/projects.ts`
- Global styles and design tokens: `src/styles/index.css`
- Sections and reusable visual components: `src/components/`

Keep metrics tied to reproducible evaluations. Report unsuccessful experiments and limitations accurately rather than presenting them as improvements.

## Environment configuration

The documented local start and build commands do not require environment variables. If future integrations add private API keys or configuration, keep secrets out of source control and document variable names in an example environment file.

## Deploy to Vercel

This is a Vite static frontend. Use these Vercel settings:

- Framework preset: Vite
- Install command: `npm install`
- Build command: `npm run build`
- Output directory: `dist`
- Root directory: repository root

Connect the GitHub repository to Vercel to enable automatic preview deployments and production deployments from the configured production branch. Review build logs and test the deployed site after each release.

## Accessibility and performance

- Reduced-motion styling and keyboard focus indicators are included.
- The neural Canvas is decorative and hidden from assistive technology.
- Canvas animation pauses when it is outside the viewport or the page is hidden.
- Recheck mobile and desktop layouts after changing animation or responsive styles.

## CYRIX 3D mascot

The Hero contains a lazy-loaded Three.js scene and a keyboard-accessible guide panel. The scene uses one renderer, caps device pixel ratio, pauses outside the viewport and while the tab is hidden, and respects reduced motion. If WebGL is unavailable, a static inline character poster and the guide controls remain available. The panel uses predefined dialogue and section links; it does not call an external AI service.

No rigged character asset is included yet. Until `public/models/cyrix/cyrix.glb` is added, the app displays a clearly identified procedural Three.js stand-in for layout and interaction testing. See `public/models/cyrix/README.md` for the model scale, orientation, animation clip names, and replacement steps. Do not describe the stand-in as the finished character. When a rigged GLB is supplied, the loader uses matching clips through `AnimationMixer` with crossfades.

## Contributing

This is a personal portfolio. For corrections or technical suggestions, open an issue or submit a pull request with a clear description.

## License

No license file was present when this README was prepared. Unless the repository owner adds a license, treat the source as all rights reserved; do not assume it is open source.

