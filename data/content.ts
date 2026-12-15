// ---------------------------------------------------------------------------
// All page copy lives here. Edit this file to update the site — no component
// changes needed. Items marked TODO are waiting on you.
// ---------------------------------------------------------------------------

export const profile = {
  name: 'Chia Lin (Ellen) Chen',
  role: 'Frontend Engineer',
  location: 'Taipei, Taiwan · UTC+8',
  status: 'open to work',
  headline: 'Frontend Engineer building complex web products.',
  intro:
    'Frontend engineer with 4 years of React, TypeScript, and Next.js, owning product frontends end to end across AI-native SaaS and Web3. Uses Claude Code and Cursor daily, encoding architecture decisions in project rules so AI-generated code arrives review-ready.',
  links: {
    github: 'https://github.com/ellenchialin',
    repo: 'https://github.com/ellenchialin/portfolio',
    linkedin: 'https://www.linkedin.com/in/ellenchialinchen',
    email: 'mailto:chialin76@gmail.com',
    resume: '/Resume.pdf'
  }
}

// The hero "review panel" — profile rendered as AI-extracted fields.
// Inspired by the document-extraction review work at Qlo.
export const reviewFields = [
  { field: 'name', value: 'Chia Lin (Ellen) Chen' },
  { field: 'role', value: 'Frontend Engineer' },
  { field: 'stack', value: 'React · Next.js · TypeScript' },
  { field: 'experience', value: '4 yrs · AI-native SaaS / Web3' },
  { field: 'location', value: 'Taipei · UTC+8' },
  { field: 'status', value: 'open_to_work' }
]

export type CaseStudy = {
  id: string
  label: string
  company: string
  period: string
  title: string
  summary: string
  sections: { heading: string; body: string }[]
  metrics: { value: string; caption: string }[]
  note?: string
  hasDiagram?: boolean
  links?: { label: string; href: string }[]
  diagramImage?: {
    src: string
    width: number
    height: number
    alt: string
    caption: string
  }
}

export const caseStudies: CaseStudy[] = [
  {
    id: 'qlo',
    label: 'case_study / qlo',
    company: 'Qlo — AI-native insurtech (YC S26)',
    period: 'Jan 2026 – May 2026',
    title:
      'An underwriting workstation, inherited demo to production beta in four months',
    summary:
      'Commercial insurance underwriting runs across legacy tools and spreadsheets; Qlo consolidates that work into one AI-native workstation. As the sole frontend engineer, I inherited a demo-stage frontend with no handover and took it to a production beta.',
    sections: [
      {
        heading: 'The hard part',
        body: 'Underwriting ends in documents that carry legal weight: quotes, binders, invoices. Every customer program wants its own variation of the quote form, a single field change can reprice the policy, and what reaches the broker has to match exactly what was priced.'
      },
      {
        heading: 'What I built',
        body: 'Extended the submission workflow from quote to bind, adding custom quote options, binders, and invoices. Designed a schema-driven quote form (React Hook Form + Zod) that handles per-client variations, and improved the premium calculation behind it. Outside the core workflow, I redesigned the login flow with 2FA and built broker management.'
      },
      {
        heading: 'Decisions that mattered',
        body: 'Per-client quote schemas lived in the frontend; I proposed serving them from the backend as a contract, so onboarding a new client becomes configuration rather than a frontend release. I also proposed rendering quote letters as PDF instead of HTML, so every recipient sees the same fixed document and the issued version can be retained as-is for compliance — and the team shipped it that way. Separately, I brought engineering into design reviews before spec sign-off, so implementation constraints surfaced while the spec was still cheap to change; the team adopted it.'
      },
      {
        heading: 'Outcome',
        body: 'From an inherited demo to a production beta in roughly four months, tested by a design partner whose feedback informed ongoing iterations. The product is internal and non-public, so this page shows the architecture rather than screenshots — the diagram below is the shape of the submission workflow.'
      }
    ],
    metrics: [
      { value: 'demo → beta', caption: 'in ~4 months' },
      { value: 'quote → bind', caption: 'end-to-end workflow' },
      { value: 'sole', caption: 'frontend engineer' }
    ],
    hasDiagram: true
  },
  {
    id: 'lootex',
    label: 'case_study / lootex',
    company: 'Lootex — Web3 marketplace',
    period: 'Jul 2022 – Dec 2025',
    title: 'Trading, claims, and a game economy on-chain',
    summary:
      'Three and a half years shipping consumer-facing Web3 products where a frontend bug can cost users real money — an NFT trading platform, a no-code NFT launch platform, and the frontend for a Web3 game.',
    sections: [
      {
        heading: 'Trading platform',
        body: 'Developed the NFT trading platform that processed over $1M in transaction volume and 100K+ on-chain claims, integrating smart contracts directly with wagmi and viem. Wallet interactions demand exactness: precise price and balance calculations with BigNumber precision end to end, defensive error handling around every signature and transaction state, and UIs that never show a user a number the chain would disagree with.'
      },
      {
        heading: 'No-code NFT launch platform (Lootex Studio)',
        body: "Solely built the creator studio that let projects launch NFT collections without writing code — asset upload, sale rules, and a four-step on-chain publish flow: contract deploy, IPFS sync, lazy mint, claim conditions. The interesting work was failure recovery. Any step can die mid-flight — gas spikes, dropped wallets, closed tabs — so the flow re-derives its progress from chain state on load, and creators resume instead of starting over. Shipped in production campaigns, including an official collaboration with Soneium, Sony's blockchain."
      },
      {
        heading: 'Design system & delivery',
        body: "Co-built the team's Storybook design system of accessible, responsive Tailwind components, and reviewed code to keep usage consistent. Built and maintained the frontend deployment and release pipeline, with preview environments so other teams could validate changes independently before release."
      },
      {
        heading: 'FizzPop',
        body: 'Led frontend for the Web3 game FizzPop, focusing on rendering performance for smooth gameplay; the game reached 39% Day-1 retention, roughly 3–4x the category average.'
      }
    ],
    metrics: [
      { value: '$1M+', caption: 'transaction volume' },
      { value: '100K+', caption: 'on-chain claims' },
      { value: '39%', caption: 'D1 retention (3–4x avg)' }
    ]
    // TODO: Lootex is public — add 1–2 screenshots to /public and wire them
    // into the CaseStudy component (an <Image> slot is stubbed there).
  },
  {
    id: 'music-recs',
    label: 'side_project / music-recs',
    company: 'Music Recs — personal project',
    period: 'Nov – Dec 2026',
    title: 'A music recommender that proves it beats random',
    summary:
      'Name up to three artists, or describe a vibe and let an AI agent find artists for you, then flip through ten records with previews and a one-line reason for each, streamed as it is written, and save the songs you like. A blind "Taste Check" measures whether the picks beat random songs from the same genre: with 32 listeners, they scored about a point higher on a five-point scale. Test-driven; the first version was live in under a week.',
    sections: [
      {
        heading: 'Ranking and reasons',
        body: "Each seed artist brings its own similar-artist list from ListenBrainz, built from what its listeners play together, and every artist is keyed by its MusicBrainz ID so two artists with one name never mix. The lists are merged with Reciprocal Rank Fusion, so artists several seeds agree on rise and no single seed dominates; an Obscure / Balanced / Mainstream setting re-ranks by listener count. Claude Haiku then writes a one-line reason per record in one call per list, streamed over Server-Sent Events so the record on screen gets its reason first."
      },
      {
        heading: 'An agent that only suggests real artists',
        body: '"By vibe" takes a sentence like "lazy jazz for a rainy afternoon". Claude Haiku runs as an agent with four read-only tools over MusicBrainz and ListenBrainz and streams each lookup to the page as it happens. It names artists by MusicBrainz ID and may only suggest IDs its lookups returned, so anything invented goes back for another try. Each run is capped at six lookups and 30 seconds, with daily and per-visitor limits, and stops when the visitor leaves.'
      },
      {
        heading: 'Measuring whether it works',
        body: 'The Taste Check mixes recommended songs with popular songs from the same genre, hides names until all three are rated, and counts each visitor once. A 95% confidence interval decides what the page says. With 32 listeners on algorithm v2, picked songs scored +1.02 (95% CI +0.36 to +1.68), shown live on a public results page, with the caveat that most players found the site through me.'
      },
      {
        heading: 'API and data',
        body: 'The JSON API is documented in OpenAPI 3.2, generated from the same zod schemas that validate each request, and CI fails if the document is out of date. Every request passes route, contract, service, cache and database layers, each with one job. Rules live in Postgres constraints as well as code: one collection per visitor, at most 20 songs, no song twice. Saves lock their row for the transaction, tested by sending requests at the same time, and indexes were measured on a million saved songs with EXPLAIN ANALYZE.'
      },
      {
        heading: 'Built to stay up',
        body: 'Nuxt 4 (Vue 3, strict TypeScript), Tailwind CSS v4, Postgres with Drizzle ORM and zod, on Vercel + Neon. MusicBrainz allows about one request a second for the whole site, so calls are batched, each API has a site-wide budget, each visitor gets a share, and a circuit breaker backs off iTunes when it throttles. Written test-first, in layers that each prove something the one below can\'t: pure functions, services against a real Postgres, components, and HTTP tests that check every response against its OpenAPI contract.'
      },
      {
        heading: 'Changing course',
        body: 'When Last.fm put its API behind a paid plan, the app moved to MusicBrainz and ListenBrainz, re-keying every artist by MusicBrainz ID. A Redis job queue and a NestJS worker that warmed the cache were built, measured and removed: the idle worker sent about 24 million Redis commands a month and kept the serverless database awake, while refreshing the cache when a request reads it did the same job.'
      }
    ],
    metrics: [
      { value: '+1.02', caption: 'picked vs random songs, 1–5 scale (v2)' },
      { value: '0.3 ms', caption: "one collection's songs, indexed (64 ms without)" },
      { value: '< 1 week', caption: 'to the first live version' }
    ],
    links: [
      { label: 'Live site', href: 'https://musicrecs.ellenchen.dev' },
      { label: 'Source', href: 'https://github.com/ellenchialin/music-recs' }
    ],
    diagramImage: {
      src: '/music-recs-architecture.png',
      width: 2336,
      height: 1510,
      alt: 'Architecture: Nuxt pages call API routes (rate limit, zod, Server-Sent Events). Five services read and write Postgres on Neon, which holds ratings and saved songs and caches MetaBrainz (MusicBrainz and ListenBrainz) and iTunes data, calling them on a miss: Recommendations builds the list, Reasons streams optional AI reasons from Claude Haiku, the By vibe agent lets Claude Haiku choose MusicBrainz and ListenBrainz lookups to find artists, the Taste Check runs the blind test, and Saved songs keeps each visitor\'s saved songs and counts the top saves',
      caption:
        'Architecture: five services share Postgres on Neon, which holds ratings and saved songs and caches MusicBrainz, ListenBrainz and iTunes data, calling them only on a miss. Claude Haiku is optional, behind an API key and a daily cap.'
    }
  }
]

export const skills = [
  {
    group: 'Frontend',
    items: 'React · Next.js · Vue · Nuxt · TypeScript · JavaScript · Tailwind CSS'
  },
  {
    group: 'Forms & state',
    items: 'TanStack Query · React Hook Form · Zod · Zustand'
  },
  { group: 'Data', items: 'Postgres · Drizzle ORM · OpenAPI' },
  { group: 'Web3', items: 'wagmi · viem · smart contract integration' },
  { group: 'Deployment', items: 'GitHub Actions · Vercel' },
  { group: 'Tools', items: 'Git · Figma · Storybook · Claude Code · Cursor' },
  {
    group: 'Spoken languages',
    items: 'Mandarin (native) · English (professional working proficiency)'
  }
]

export const education = [
  {
    name: 'AppWorks School — Frontend Engineer Program',
    detail: '1,000+ hrs immersive training · Jan – Jun 2022'
  },
  {
    name: 'UNSW Sydney — Master of Public Relations & Advertising',
    detail: 'Jul 2015'
  },
  {
    name: 'Fu Jen Catholic University — Bachelor of Business Administration',
    detail: 'Jun 2013'
  }
]
