export type Link = { label: string; href: string; icon?: string };

export type ExperienceEntry = {
  company: string;
  role: string;
  start: string;
  end: string;
  url?: string;
  highlights: string[];
};

export type SkillGroup = { title: string; items: string[] };

export type ExpertiseArea = {
  title: string;
  description: string;
};

export const profile = {
  name: 'Bill Acha',
  title: 'Senior Software Engineer',
  tagline:
    'Backend engineer with 8+ years building high-performance, distributed systems in Go and Node.js — across distributed ledgers, fintech, and health tech.',
  location: 'Mississauga, ON · Canada',
  email: 'achabill12@gmail.com',
  cvPath: 'cv.pdf',
  links: [
    { label: 'GitHub', href: 'https://github.com/acha-bill' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/bill-acha/' },
    { label: 'Email', href: 'mailto:achabill12@gmail.com' },
  ] satisfies Link[],
};

export const about = `Results-oriented software engineer with 8+ years of experience building scalable backend services and distributed systems. Deep expertise in Go and Node.js across decentralized storage networks, secure document signing, distributed ledger protocols, and fintech platforms. Passionate about performance, observability, and clean systems design.`;

export const experience: ExperienceEntry[] = [
  {
    company: 'Ethereum Swarm',
    role: 'Senior Software Engineer',
    start: 'Aug 2022',
    end: 'Sep 2025',
    url: 'https://www.ethswarm.org/',
    highlights: [
      'Built Go services for a decentralized file storage network using gRPC for service comms, libp2p for peer connectivity, and LevelDB as the local storage engine.',
      'Refactored critical components, improving upload and retrieval speeds by up to 50%.',
      'Implemented erasure encoding to improve data availability and fault tolerance with redundant uploads.',
      'Instrumented the system with Grafana, Prometheus, Jaeger, and OpenTracing — cutting debugging time by 30%.',
      'Shipped UX-focused features that simplified onboarding for developers and node operators.',
    ],
  },
  {
    company: 'Certifaction',
    role: 'Software Engineer',
    start: 'Jun 2020',
    end: 'Aug 2022',
    url: 'https://certifaction.com/',
    highlights: [
      'Built Go backend services for secure digital signatures meeting SES, AES, and QES standards.',
      'Improved API performance up to 15% by introducing a caching layer.',
      'Designed data models and tuned PostgreSQL queries supporting complex signing workflows.',
      'Built collaborative signing features for multi-party real-time co-signing and tracking.',
      'Implemented async job processing for signature validation and document verification.',
      'Built WebAssembly Go modules for client-side PDF manipulation in the browser.',
    ],
  },
  {
    company: 'IOTA Foundation',
    role: 'Software Engineer',
    start: 'Mar 2018',
    end: 'Jun 2020',
    url: 'https://www.iota.org/',
    highlights: [
      'Developed Go features for the distributed node software powering the IOTA v2 protocol.',
      'Engineered optimizations yielding 14x IO throughput and 80% lower transaction confirmation latency via deterministic ordering.',
      'Led a network reputation system hardening defenses against Sybil attacks and malicious nodes.',
      'Drove the protocol roadmap toward full decentralization while preserving consensus integrity.',
      'Designed an adaptive network congestion control system combining rate-setting and intelligent request scheduling.',
    ],
  },
  {
    company: 'Nkwa',
    role: 'Software Engineer · Consultant',
    start: 'Jan 2017',
    end: 'Present',
    url: 'https://mynkwa.com/',
    highlights: [
      'Designed scalable RESTful APIs with Node.js and NestJS powering secure savings and investments features.',
      'Led the full backend migration from legacy PHP to TypeScript/NestJS — 40% faster response times and far better maintainability.',
      'Built MySQL schemas optimized for efficient access patterns and transactional integrity in financial flows.',
      'Integrated AI-powered fraud detection and AML-compliant security protocols, reducing fraud by 20%.',
      'Set up CI/CD pipelines with GitHub Actions and managed AWS infrastructure for rapid, scalable delivery.',
    ],
  },
];

export const expertise: ExpertiseArea[] = [
  {
    title: 'Distributed systems',
    description:
      'Designing and shipping production peer-to-peer networks, consensus mechanisms, and replicated state. Built node software for IOTA v2 and decentralized storage on Ethereum Swarm — including gossip, libp2p transport, deterministic ordering, and Sybil-resistant reputation.',
  },
  {
    title: 'Backend APIs & microservices',
    description:
      'Idiomatic Go and TypeScript services exposing REST and gRPC. Domain-driven boundaries, contract-first design, structured error handling, and async/event-driven workflows backed by Redis and message queues.',
  },
  {
    title: 'Performance & reliability',
    description:
      'Profiling hot paths, redesigning data structures, and eliminating contention — landing wins like 14x IO throughput, 80% lower confirmation latency, and 50% faster uploads. Backpressure, rate-limiting, and adaptive congestion control under variable load.',
  },
  {
    title: 'Data & storage',
    description:
      'Schema design and query tuning in PostgreSQL and MySQL for transactional workloads. Embedded KV stores (LevelDB), document stores (MongoDB), and caching layers (Redis) for low-latency access patterns.',
  },
  {
    title: 'Cloud & DevOps',
    description:
      'Containerized services on AWS, GCP, and Azure with Docker and Kubernetes. GitHub Actions CI/CD with automated testing, security scanning, and zero-downtime deploys. Infra-as-code and observability baked in from day one.',
  },
  {
    title: 'Observability & security',
    description:
      'Instrumentation with Prometheus, Grafana, Jaeger, and OpenTelemetry — cutting debugging time by 30%. Threat modeling, OWASP-aligned hardening, AML/anti-fraud controls, and qualified electronic signature (QES) workflows.',
  },
];

export const skills: SkillGroup[] = [
  {
    title: 'Languages',
    items: ['Go', 'TypeScript', 'JavaScript', 'Node.js', 'Python', 'SQL', 'Bash'],
  },
  {
    title: 'Frameworks & runtimes',
    items: ['NestJS', 'Express', 'Gin', 'Echo', 'gRPC', 'Protocol Buffers', 'WebAssembly', 'libp2p'],
  },
  {
    title: 'Databases & caching',
    items: ['PostgreSQL', 'MySQL', 'MongoDB', 'Redis', 'LevelDB', 'BadgerDB'],
  },
  {
    title: 'Cloud & infra',
    items: ['AWS', 'GCP', 'Azure', 'Docker', 'Kubernetes', 'Terraform', 'Helm', 'NGINX'],
  },
  {
    title: 'CI/CD & tooling',
    items: ['GitHub Actions', 'Git', 'Make', 'pre-commit', 'Renovate', 'SonarQube'],
  },
  {
    title: 'Observability',
    items: ['Prometheus', 'Grafana', 'Jaeger', 'OpenTelemetry', 'Loki', 'Sentry'],
  },
  {
    title: 'Messaging & streaming',
    items: ['Kafka', 'RabbitMQ', 'NATS', 'Redis Streams', 'WebSockets'],
  },
  {
    title: 'Practices',
    items: [
      'TDD',
      'Domain-Driven Design',
      'Event-driven architecture',
      'Microservices',
      'Code review',
      'Mentoring',
      'Technical writing',
    ],
  },
];

export const education = [
  {
    degree: 'Master of Software Engineering',
    school: 'University of Dschang',
    location: 'Cameroon',
  },
];

export const languages = [
  { name: 'English', level: 'Native' },
  { name: 'French', level: 'Professional' },
];

export const nav = [
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Skills', href: '#skills' },
  { label: 'Education', href: '#education' },
  { label: 'Contact', href: '#contact' },
];
