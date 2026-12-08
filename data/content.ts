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
    period: 'Nov 2026',
    title: 'A music recommender that proves it beats random',
    summary:
      'Name up to three artists, or describe a vibe and let an AI agent find artists for you, then flip through ten records with previews and a one-line reason for each, streamed as it is written. A blind "Taste Check" measures whether the picks beat random songs from the same genre: with 32 listeners so far, they score about a point higher on a five-point scale. Test-driven; the first version was live in under a week.',
    sections: [
      {
        heading: 'Ranking and reasons',
        body: "Each seed artist brings its own similar-artist list from Last.fm, merged with Reciprocal Rank Fusion so artists several seeds agree on rise and no single seed dominates. An Obscure / Balanced / Mainstream setting re-ranks by listener count while staying among the most similar. Claude Haiku then writes a one-line reason per record in one call per list, streamed over Server-Sent Events so the record on screen gets its reason first. Every outcome has a visible state, and Retry asks only for the reasons still missing."
      },
      {
        heading: 'An agent that only suggests real artists',
        body: '"By vibe" takes a sentence like "lazy jazz for a rainy afternoon". Claude Haiku runs as an agent with four read-only Last.fm tools and streams each lookup to the page as it happens. It may only suggest artists its lookups returned, so an invented name goes back for another try. Each run is capped at six lookups and 30 seconds, with daily and per-visitor limits, and stops when the visitor leaves.'
      },
      {
        heading: 'Measuring whether it works',
        body: 'The Taste Check mixes recommended songs with popular songs from the same genre, hides names until all three are rated, and counts each visitor once. A 95% confidence interval decides what the page says. With 32 listeners, picked songs scored +1.02 (95% CI +0.36 to +1.68), shown live on a public results page, with the caveat that most players found the site through me.'
      },
      {
        heading: 'Built to stay up',
        body: 'Nuxt 4 (Vue 3, strict TypeScript), Tailwind CSS v4, Postgres with Drizzle ORM and zod, on Vercel + Neon. A Postgres cache caches "no preview" but never "API down"; per-IP rate limits, site-wide API budgets and a circuit breaker protect the free APIs. Written test-first: Vitest against a real Postgres, component tests, and Playwright end to end across the three main flows.'
      }
    ],
    metrics: [
      { value: '+1.02', caption: 'picked vs random songs, 1–5 scale' },
      { value: '3 flows', caption: 'Playwright E2E, written test-first' },
      { value: '< 1 week', caption: 'to the first live version' }
    ],
    links: [
      { label: 'Live site', href: 'https://musicrecs.ellenchen.dev' },
      { label: 'Source', href: 'https://github.com/ellenchialin/music-recs' }
    ],
    diagramImage: {
      src: '/music-recs-architecture.png',
      width: 2336,
      height: 1278,
      alt: 'Architecture: Nuxt pages call API routes (rate limit, zod, Server-Sent Events). Four services read and write a Postgres cache on Neon, which calls Last.fm and iTunes on a miss: Recommendations builds the list, Reasons streams optional AI reasons from Claude Haiku, the By vibe agent lets Claude Haiku choose Last.fm lookups to find artists, and the Taste Check runs the blind test',
      caption:
        'Architecture: four services share a Postgres cache on Neon. Last.fm and iTunes are called only on a cache miss, and Claude Haiku is optional, behind an API key and a daily cap.'
    }
  }
]

export const skills = [
  {
    group: 'Frontend',
    items: 'React · Next.js · TypeScript · JavaScript · Tailwind CSS'
  },
  {
    group: 'Forms & state',
    items: 'TanStack Query · React Hook Form · Zod · Zustand'
  },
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
