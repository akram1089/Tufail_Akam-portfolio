/**
 * All page copy.
 *
 * Every fact here comes from the latest LinkedIn profile (Jan 2027).
 * Nothing is invented — in particular, no metric appears anywhere, because the
 * LinkedIn summary's own numbers are still unfilled placeholders.
 *
 * Style rules (PORTFOLIO_SEO_AUDIT_AND_PLAN.md §3.1): no "innovative / seamless /
 * robust / crafting / journey", every sentence carries a name, a decision or a
 * result. `npm run verify` fails the build if a banned word gets in.
 *
 * See content/FACTS.md for optional details that render only when filled.
 */

export const HERO = {
  name: 'Tufail Akram',
  role: 'Senior Backend & AI Engineer',
  tagline:
    'I build production Python backends, Agentic AI & RAG workflows, and Snowflake/BigQuery pipelines — currently building enterprise AI for HSBC.',
  /**
   * Eight LinkedIn-backed skills; six show on narrow phones so CTAs stay above
   * the fold, all eight from `sm:` upward.
   */
  stack: [
    'Python',
    'FastAPI',
    'Pydantic',
    'Django',
    'PostgreSQL',
    'Snowflake',
    'BigQuery',
    'Agentic AI',
  ],
  status: 'Open to backend, data and AI engineering roles',
  currentRole: 'Senior SWE · HSBC (via TEKsystems)',
};

export const ABOUT = {
  paragraphs: [
    'I’m a Senior Software Engineer with 5+ years of turning messy, high-volume problems into Python systems that stay up: REST APIs, cloud data pipelines, and production AI automation.',
    'At TEKsystems I build enterprise AI and backend services for HSBC — FastAPI and Pydantic APIs, RAG pipelines, Agentic AI workflows, AI-powered test automation, automated root-cause analysis, and Google Cloud / BigQuery integrations.',
    'Previously I advised on GRC architecture and database design at Assured Consulting Group, built the FastAPI and PostgreSQL backend plus LLM/RAG asset intelligence for Cisco’s asset-management platform at BayRock Labs, ran Snowflake and Snowpark ETL at FinInfocom, and spent three and a half years shipping Django, React and Node applications at Kozy Kreative Concepts.',
    'What I like most is the part that has to hold up in production — clean API contracts, sane data models, observability, and wiring LLMs and RAG into real operational workflows instead of demos.',
  ],
  /** Quick trajectory strip rendered at the base of the About card. */
  arc: [
    { org: 'HSBC', sub: 'TEKsystems · Present' },
    { org: 'Assured', sub: 'GRC · 2026' },
    { org: 'Cisco', sub: 'BayRock · 2025–26' },
    { org: 'FinInfocom', sub: 'Snowflake · 2024–25' },
    { org: 'Kozy Kreative', sub: 'Full-stack · 2021–24' },
  ],
  /** FACT NEEDED — one strong tool opinion. Renders only when filled. */
  opinion: '',
  /** FACT NEEDED — one non-technical detail. Renders only when filled. */
  personal: '',
};

export type ProjectCategory = 'AI' | 'Backend' | 'Data' | 'Full-stack';

export interface Project {
  slug: string;
  title: string;
  /** Where the work happened — grounds the claim. */
  context: string;
  tag: string;
  category: ProjectCategory;
  problem: string;
  built: string;
  stack: string[];
  /** Optional inline architecture pipeline rendered on the flagship card. */
  architecture?: {
    title: string;
    subtitle: string;
    steps: { heading: string; lines: [string, string]; accent?: boolean }[];
  };
  /** 2–3 decisions and why. FACT NEEDED — renders only when filled. */
  decisions?: string[];
  /** One measurable outcome. FACT NEEDED — renders only when filled. */
  result?: string;
  /** One honest "what I'd do differently". FACT NEEDED — renders only when filled. */
  retro?: string;
  links?: { live?: string; repo?: string };
  /** Real screenshot, once one exists. Stock photos were removed on purpose. */
  image?: { src: string; alt: string; width: number; height: number };
}

export const PROJECTS: Project[] = [
  {
    slug: 'hsbc-enterprise-ai',
    title: 'Enterprise AI, RAG & Agentic Automation Services',
    context: 'HSBC (via TEKsystems) · Dec 2026 — Present',
    tag: 'AI & Agents',
    category: 'AI',
    problem:
      'Enterprise data processing, test automation and incident triage required reliable AI orchestration tied directly into existing banking APIs and cloud data warehouses.',
    built:
      'High-performance backend services in Python, FastAPI and Pydantic powering RAG pipelines, LLM integrations, Agentic AI workflows, automated root-cause analysis and third-party API integrations backed by Google Cloud and BigQuery.',
    stack: ['Python', 'FastAPI', 'Pydantic', 'RAG', 'Agentic AI', 'Google Cloud', 'BigQuery'],
    architecture: {
      title: 'System flow',
      subtitle: 'Python · FastAPI · Pydantic · GCP',
      steps: [
        { heading: 'Enterprise Sources', lines: ['3rd-party APIs', 'GCP · BigQuery'] },
        { heading: 'Backend Layer', lines: ['FastAPI services', 'Pydantic schemas'] },
        { heading: 'AI Core', lines: ['RAG pipelines', 'Agentic workflows'], accent: true },
        { heading: 'Automation Out', lines: ['AI test suites', 'Root-cause triage'] },
      ],
    },
  },
  {
    slug: 'cisco-asset-platform',
    title: 'Cisco Enterprise Asset Management Platform',
    context: 'BayRock Labs · Oct 2025 — Oct 2026',
    tag: 'Backend',
    category: 'Backend',
    problem:
      'Hardware and software assets sat with different Cisco teams, regions and systems of record, and no single service kept them agreeing with each other.',
    built:
      'FastAPI services over a PostgreSQL schema I owned — migrations, indexing and query tuning included — plus asynchronous, API-driven workflows for ingestion, synchronisation, validation and lifecycle, each with retry and error handling.',
    stack: ['Python', 'FastAPI', 'PostgreSQL', 'Docker', 'Kubernetes', 'CI/CD'],
  },
  {
    slug: 'asset-intelligence-rag',
    title: 'LLM/RAG asset intelligence',
    context: 'BayRock Labs · Oct 2025 — Oct 2026',
    tag: 'AI',
    category: 'AI',
    problem:
      'Finding an asset meant knowing its identifier and the right filter, so anyone outside the team had to ask someone who did.',
    built:
      'A retrieval layer over the asset data that answers in natural language — search, classification and retrieval — built into the same platform rather than bolted on as a separate tool.',
    stack: ['Python', 'LLM', 'RAG', 'FastAPI', 'PostgreSQL'],
  },
  {
    slug: 'snowflake-financial-etl',
    title: 'Financial ETL on Snowflake',
    context: 'FinInfocom · Oct 2024 — Oct 2025',
    tag: 'Data',
    category: 'Data',
    problem:
      'Financial and transactional data arrived in volume and had to be validated before reporting or analytics could rely on it.',
    built:
      'Snowpark pipelines for ingestion, transformation and validation, with FastAPI and Django endpoints exposing the processed datasets to internal dashboards. Queries, warehouse usage and data models were tuned to bring compute cost down.',
    stack: ['Snowflake', 'Snowpark', 'Python', 'FastAPI', 'Django', 'AWS'],
  },
  {
    slug: 'reconciliation-automation',
    title: 'Reconciliation & reporting automation',
    context: 'FinInfocom · Oct 2024 — Oct 2025',
    tag: 'Data',
    category: 'Data',
    problem:
      'Reconciliation, validation and report generation were manual steps that had to happen before every reporting cycle.',
    built:
      'Python workflows that run those steps end to end, deployed on AWS EC2, S3 and Lambda with logging and alerting on pipeline health and data quality. A separate LLM/RAG prototype answers questions over the financial documents and reports.',
    stack: ['Python', 'AWS Lambda', 'S3', 'EC2', 'LLM', 'RAG'],
  },
  {
    slug: 'geolocation-features',
    title: 'Geolocation & mapping features',
    context: 'Kozy Kreative Concepts · May 2021 — Oct 2024',
    tag: 'Full-stack',
    category: 'Full-stack',
    problem:
      'Client products needed location search and distance-based results, not just an address stored on a record.',
    built:
      'Location search, mapping and distance-based services using Google Maps APIs and geospatial queries, inside Django REST Framework backends with React front ends.',
    stack: ['Django', 'DRF', 'React.js', 'Google Maps API', 'PostgreSQL', 'MySQL'],
  },
];

export interface OpenSourceRepo {
  slug: string;
  name: string;
  subtitle: string;
  summary: string;
  language: string;
  license?: string;
  updated: string;
  repo: string;
  stack: string[];
}

/**
 * Verified original repositories from github.com/akram1089 (forks and
 * third-party re-uploads excluded).
 */
export const OPEN_SOURCE: OpenSourceRepo[] = [
  {
    slug: 'freeup',
    name: 'FreeUp',
    subtitle: 'Windows-native AI computer-use agent',
    summary:
      'Model-agnostic voice and screen assistant built with Tauri v2, Rust and Python. Pairs Windows.Graphics.Capture frames with IUIAutomation semantic trees, checks actions through a Rust safety gate, and supports Guide, Safe and Drive modes with an Esc×2 kill switch.',
    language: 'Python · Rust',
    license: 'MIT',
    updated: 'Dec 2026',
    repo: 'https://github.com/akram1089/freeup',
    stack: ['Python', 'Rust', 'Tauri v2', 'TypeScript', 'WASAPI', 'IUIAutomation'],
  },
  {
    slug: 'streamline',
    name: 'StreamLine',
    subtitle: 'Self-hosted multi-user media downloader',
    summary:
      'Full-stack web app built around yt-dlp with multi-user auth, URL format probing, playlist batch queues, WebSocket live progress, cookie uploads and retention cleanup — deployed with Docker and nginx.',
    language: 'Python · TypeScript',
    updated: 'Aug 2026',
    repo: 'https://github.com/akram1089/sl-downlaoder',
    stack: ['FastAPI', 'ARQ', 'Next.js', 'PostgreSQL', 'Redis', 'WebSocket', 'Docker'],
  },
];

export interface MergedPr {
  number: number;
  title: string;
  merged: string;
  url: string;
}

export interface UpstreamContribution {
  repo: string;
  repoUrl: string;
  category: string;
  prs: MergedPr[];
}

/**
 * Verified merged pull requests authored by akram1089 on external GitHub
 * repositories (checked via GitHub Search API, Jan 2027). Open and unmerged
 * PRs are intentionally excluded.
 */
export const CONTRIBUTIONS: UpstreamContribution[] = [
  {
    repo: 'BerriAI/litellm',
    repoUrl: 'https://github.com/BerriAI/litellm',
    category: 'AI Gateway · Python',
    prs: [
      {
        number: 43594,
        title: 'fix(proxy): track and drain management audit log writes on shutdown',
        merged: 'Oct 2026',
        url: 'https://github.com/BerriAI/litellm/pull/43594',
      },
    ],
  },
  {
    repo: 'neuml/txtai',
    repoUrl: 'https://github.com/neuml/txtai',
    category: 'Semantic Search & LLM · Python',
    prs: [
      {
        number: 1599,
        title: 'Keep empty similar() text from leaving a closing paren in WHERE',
        merged: 'Nov 2026',
        url: 'https://github.com/neuml/txtai/pull/1599',
      },
      {
        number: 1600,
        title: 'Recognize FILE:// and File:// URIs the same as file://',
        merged: 'Nov 2026',
        url: 'https://github.com/neuml/txtai/pull/1600',
      },
      {
        number: 1596,
        title: 'Fix remaining docstring Args names that do not match signatures',
        merged: 'Nov 2026',
        url: 'https://github.com/neuml/txtai/pull/1596',
      },
    ],
  },
  {
    repo: 'morluto/rea',
    repoUrl: 'https://github.com/morluto/rea',
    category: 'Reverse Engineering · TypeScript',
    prs: [
      {
        number: 2283,
        title: 'fix(ghidra): report unapplied PE CodeView PDB limitation',
        merged: 'Oct 2026',
        url: 'https://github.com/morluto/rea/pull/2283',
      },
      {
        number: 750,
        title: 'docs(browser): add an interaction example that captures the visible result',
        merged: 'Oct 2026',
        url: 'https://github.com/morluto/rea/pull/750',
      },
    ],
  },
  {
    repo: 'cathrynlavery/diagram-design',
    repoUrl: 'https://github.com/cathrynlavery/diagram-design',
    category: 'Diagramming · HTML/SVG',
    prs: [
      {
        number: 284,
        title: 'fix(import): keep spaces and brackets in compact dash and equals labels',
        merged: 'Nov 2026',
        url: 'https://github.com/cathrynlavery/diagram-design/pull/284',
      },
    ],
  },
  {
    repo: 'DuarteSantos8/openGym',
    repoUrl: 'https://github.com/DuarteSantos8/openGym',
    category: 'Workout Tracker · JavaScript',
    prs: [
      {
        number: 446,
        title: 'Pyramid sets: a weight field per set (#445)',
        merged: 'Oct 2026',
        url: 'https://github.com/DuarteSantos8/openGym/pull/446',
      },
      {
        number: 425,
        title: 'Offer clubbell and macebell as loaded equipment',
        merged: 'Oct 2026',
        url: 'https://github.com/DuarteSantos8/openGym/pull/425',
      },
    ],
  },
];

export interface Role {
  company: string;
  /** Company website. FACT NEEDED — renders as plain text until set. */
  url?: string;
  position: string;
  period: string;
  tenure?: string;
  location: string;
  current?: boolean;
  /** One line on what the work was. */
  focus: string;
  bullets: string[];
  stack: string[];
}

export const ROLES: Role[] = [
  {
    company: 'TEKsystems',
    position: 'Senior Software Engineer',
    period: 'Dec 2026 — Present',
    tenure: 'Current',
    location: 'Hyderabad, India',
    current: true,
    focus: 'HSBC — Enterprise AI & scalable backend services',
    bullets: [
      'Build enterprise AI solutions and backend applications for HSBC using Python, FastAPI and Pydantic.',
      'Develop Retrieval-Augmented Generation (RAG) pipelines, LLM integrations and Agentic AI workflows.',
      'Contribute to AI-powered test automation, intelligent data processing and automated root-cause analysis.',
      'Integrate enterprise platforms, third-party APIs and cloud-based data pipelines on Google Cloud and BigQuery.',
    ],
    stack: ['Python', 'FastAPI', 'Pydantic', 'RAG', 'Agentic AI', 'Google Cloud', 'BigQuery'],
  },
  {
    company: 'Assured Consulting Group',
    position: 'SDE II',
    period: 'Oct 2026 — Nov 2026',
    tenure: '2 mos',
    location: 'India',
    focus: 'GRC platform — architecture, database design & code quality',
    bullets: [
      'Focused on project architecture, database design and code quality standards across the GRC project.',
      'Reviewed pull requests and applied AI-assisted engineering workflows alongside cross-functional teams.',
    ],
    stack: ['System Design', 'Database Design', 'Code Review', 'AI Tooling'],
  },
  {
    company: 'BayRock Labs',
    position: 'Software Engineer',
    period: 'Oct 2025 — Oct 2026',
    tenure: '1 yr 1 mo',
    location: 'India',
    focus: 'Cisco — Enterprise Asset Management Platform',
    bullets: [
      'Designed and built FastAPI backend services for an asset-management platform tracking hardware and software across multiple Cisco teams and regions.',
      'Owned the PostgreSQL layer: schema design, migrations, indexing and query optimisation for critical asset and reporting queries.',
      'Built integrations with enterprise inventory and ITSM systems, plus async workflows for ingestion, synchronisation, validation and lifecycle with retries.',
      'Implemented an LLM/RAG asset intelligence feature — natural-language search, classification and retrieval across enterprise asset data.',
      'Containerised the services with Docker on Kubernetes, and set up Git-based CI/CD for build, test and deploy.',
    ],
    stack: ['Python', 'FastAPI', 'PostgreSQL', 'LLM/RAG', 'Docker', 'Kubernetes', 'CI/CD'],
  },
  {
    company: 'FinInfocom Pvt. Ltd.',
    position: 'Python Developer',
    period: 'Oct 2024 — Oct 2025',
    tenure: '1 yr 1 mo',
    location: 'Hyderabad, India',
    focus: 'Financial data platform — ETL, analytics and APIs',
    bullets: [
      'Built ETL pipelines on Snowflake and Snowpark to ingest, transform and validate financial and transactional data for reporting and analytics.',
      'Exposed processed datasets to internal dashboards through REST APIs in FastAPI and Django.',
      'Automated reconciliation, validation and report generation in Python, cutting manual processing effort out of each reporting cycle.',
      'Tuned Snowflake queries, warehouse usage and data models to improve pipeline performance and reduce compute cost.',
      'Deployed services on AWS EC2, S3 and Lambda with logging and alerting, and prototyped a RAG assistant over financial documents.',
    ],
    stack: ['Python', 'Snowflake', 'Snowpark', 'FastAPI', 'Django', 'AWS'],
  },
  {
    company: 'Kozy Kreative Concepts Pvt Ltd',
    position: 'Full Stack Engineer',
    period: 'May 2021 — Oct 2024',
    tenure: '3 yrs 6 mos',
    location: 'India',
    focus: 'Client web applications, end to end',
    bullets: [
      'Shipped production web applications with Django, Django REST Framework, React.js and Node.js for e-commerce, services and content clients.',
      'Designed REST APIs, authentication systems and relational data models on PostgreSQL and MySQL.',
      'Implemented geolocation features — location search, mapping, distance-based services — with Google Maps APIs and geospatial queries.',
      'Set up Docker-based deployments and CI/CD on AWS, and mentored junior developers on the same codebases.',
    ],
    stack: ['Django', 'DRF', 'React.js', 'Node.js', 'PostgreSQL', 'MySQL', 'Docker', 'AWS'],
  },
];

/**
 * Four plain lists in a balanced 2×2 grid — no percentage bars (§3.5).
 * Split follows the latest LinkedIn profile and current role stack.
 */
export const SKILLS: { title: string; note: string; items: string[] }[] = [
  {
    title: 'Core backend',
    note: 'Used daily in production services',
    items: [
      'Python',
      'FastAPI',
      'Pydantic',
      'Django',
      'Django REST Framework',
      'REST & microservices',
      'Async workflows',
    ],
  },
  {
    title: 'AI & agentic systems',
    note: 'Building with now at HSBC',
    items: [
      'Agentic AI workflows',
      'RAG pipelines',
      'LLM integration',
      'AI test automation',
      'Root-cause analysis',
      'Natural-language search',
    ],
  },
  {
    title: 'Data & cloud',
    note: 'Pipelines, warehouses and infrastructure',
    items: [
      'Google Cloud',
      'BigQuery',
      'ClickHouse',
      'Snowflake',
      'Snowpark',
      'AWS (EC2, S3, Lambda)',
      'PostgreSQL',
      'MySQL',
      'ETL pipelines',
    ],
  },
  {
    title: 'Delivery & full-stack',
    note: 'Shipping and earlier client work',
    items: ['Docker', 'Kubernetes', 'CI/CD', 'Git', 'React.js', 'Node.js', 'Google Maps APIs'],
  },
];

export const EDUCATION = [
  {
    qualification: 'BCA, Computer Software and Media Applications',
    institution: 'NIIS Institute of Business Administration (IBA), Bhubaneswar',
    period: '2018 — 2021',
  },
  {
    qualification: 'Full Stack Development, Information Technology',
    institution: 'wemakecoders',
    period: 'Oct 2022 — May 2023',
  },
];

export interface Certification {
  name: string;
  issuer?: string;
  url?: string;
}

export const CERTIFICATIONS: Certification[] = [
  {
    name: 'Certified ClickHouse Developer',
    issuer: 'ClickHouse · Credly',
    url: 'https://www.credly.com/badges/e7b7f9d5-a514-4ed0-af43-b884d5a1b5f5/public_url',
  },
  { name: 'AI Coding Agents with GitHub Copilot and Cursor' },
  { name: 'Advanced Django Project: Build High-Traffic Websites with Django' },
  { name: 'Advanced Python: Practical Database Examples' },
  { name: 'Building RESTful Web APIs with Django' },
  { name: 'Vibe Coding Fundamentals: Tools and Best Practices' },
];

export const LANGUAGES = [
  { name: 'Urdu', level: 'Native or bilingual' },
  { name: 'Hindi', level: 'Native or bilingual' },
  { name: 'Odia', level: 'Native or bilingual' },
  { name: 'English', level: 'Full professional' },
];
