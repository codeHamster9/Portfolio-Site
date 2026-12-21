export type CaseStudy = {
  id: string
  company: string
  period: string
  role: string
  summary: string
  tags: string[]
  accent?: 'acid' | 'cyan' | 'magenta'
}

export type StackGroup = {
  label: string
  items: string
}

export type Role = {
  period: string
  company: string
  role: string
  detail: string
}

export const profile = {
  name: 'Idan Sagi',
  role: 'Senior Fullstack / Frontend Engineer',
  location: 'Tel Aviv · Hybrid / Remote',
  status: 'Open to new roles',
  email: 'idansagi@gmail.com',
  linkedin: 'https://linkedin.com/in/idansagi',
  bio: 'Senior fullstack and frontend engineer with 15+ years turning complex product requirements into fast, reliable web systems. Deep in React, TypeScript and Node.js — building end-to-end, and currently working AI-first with Claude Code and local LLM workflows.',
} as const

export const caseStudies: CaseStudy[] = [
  {
    id: '01',
    company: 'Snappy',
    period: '2020—2023',
    role: 'Senior Fullstack Engineer',
    summary:
      "Sole owner of the company's primary client-facing web app — architecture, feature delivery, performance and stability. Built serverless Node.js services on AWS and integrated internal APIs and third-party providers.",
    tags: ['PRIMARY_APP', 'REACT', 'NODE.JS', 'AWS'],
    accent: 'acid',
  },
  {
    id: '02',
    company: 'StreamSec',
    period: '2024—2025',
    role: 'Senior Frontend Engineer',
    summary:
      'Architected a real-time cybersecurity SPA with WebSocket data feeds, interactive graph visualizations and complex filtering across large datasets. Raised code quality through ESLint, Vitest and structured reviews.',
    tags: ['REAL_TIME', 'WEBSOCKETS', 'GRAPHQL', 'VITEST'],
    accent: 'magenta',
  },
  {
    id: '03',
    company: 'Dome9',
    period: '2014—2017',
    role: 'Frontend Engineer',
    summary:
      'Owned client-side infrastructure and the full deployment pipeline. Introduced a build process that cut deployment time by 50% and built interactive charts, graphs and data visualizations for cloud-security dashboards.',
    tags: ['−50% DEPLOY', 'AWS', 'CI/CD', 'ANGULARJS'],
    accent: 'cyan',
  },
  {
    id: '04',
    company: 'Fundbox',
    period: '2017—2020',
    role: 'Senior Frontend Engineer',
    summary:
      'Spearheaded a company-wide AngularJS → Vue.js migration — evaluated options, defined the new stack and guided the team through adoption. Built a role-based back-office system from scratch and mentored engineers.',
    tags: ['VUE.JS', 'MIGRATION', 'MENTORING'],
  },
  {
    id: '05',
    company: 'Freelance',
    period: '2025—now',
    role: 'Fullstack Engineer',
    summary:
      'Deliver production fullstack apps end-to-end. Use Claude Code as a daily development partner and design n8n workflow automations with locally hosted Ollama models.',
    tags: ['AI_FIRST', 'CLAUDE CODE', 'n8n + OLLAMA'],
    accent: 'acid',
  },
]

export const stackGroups: StackGroup[] = [
  {
    label: 'Frontend',
    items:
      'React · Vue.js · TypeScript · TanStack · Redux Toolkit · Zustand · Material UI · Tailwind · Shadcn · Vite',
  },
  {
    label: 'Component UI',
    items: 'in-house & external component libraries including shadcn/ui · design systems',
  },
  {
    label: 'Backend',
    items: 'Node.js · Python · serverless · AWS · Supabase · .NET · SQL Server',
  },
  {
    label: 'Quality',
    items: 'Vitest · Jest · Playwright · ESLint · Git · CI/CD',
  },
  {
    label: 'AI workflow',
    items: 'Claude Code daily · n8n + Ollama agent pipelines · local LLMs',
  },
  {
    label: 'Languages',
    items: 'Hebrew (native) · English (fluent)',
  },
]

export const roles: Role[] = [
  {
    period: '2025—now',
    company: 'Freelance',
    role: 'Fullstack Engineer',
    detail: 'AI-first delivery · n8n + Ollama · fullstack',
  },
  {
    period: '2024—2025',
    company: 'StreamSec',
    role: 'Senior Frontend Engineer',
    detail: 'real-time cybersecurity SPA · graph visualizations',
  },
  {
    period: '2020—2023',
    company: 'Snappy',
    role: 'Senior Fullstack Engineer',
    detail: 'primary client app · serverless Node.js on AWS',
  },
  {
    period: '2017—2020',
    company: 'Fundbox',
    role: 'Senior Frontend Engineer',
    detail: 'AngularJS → Vue.js migration · standards',
  },
  {
    period: '2014—2017',
    company: 'Dome9',
    role: 'Frontend Engineer',
    detail: 'cloud security dashboards · deployment pipeline',
  },
  {
    period: '2010—2014',
    company: 'Q-nomy',
    role: 'Software Engineer',
    detail: 'enterprise queue platform · SQL stored procedures',
  },
]
