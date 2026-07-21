export type Link = { label: string; href: string };

export type ExperienceEntry = {
  company: string;
  role: string;
  start: string;
  end: string;
  url?: string;
  highlights: string[];
};

export type SkillGroup = {
  title: string;
  items: string[];
};

export const profile = {
  name: 'Bill Acha',
  title: 'Senior Backend Engineer',
  summary:
    `I'm a backend engineer focused on distributed systems and APIs. For the past eight years, most of my work has been in Go and TypeScript. I've built software for decentralized storage, digital signatures, distributed ledgers, and financial products.`,
  location: 'Mississauga, Ontario, Canada',
  email: 'achabill12@gmail.com',
  cvPath: 'cv.pdf',
  links: [
    { label: 'GitHub', href: 'https://github.com/acha-bill' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/bill-acha/' },
  ] satisfies Link[],
};

export const experience: ExperienceEntry[] = [
  {
    company: 'Ethereum Swarm',
    role: 'Senior Software Engineer',
    start: 'Aug 2022',
    end: 'Sep 2025',
    url: 'https://www.ethswarm.org/',
    highlights: [
      'Built Go services for a peer-to-peer storage network using gRPC, libp2p, and LevelDB.',
      'Refactored upload and retrieval code, improving performance by up to 50%.',
      'Added erasure encoding to keep files available when chunks or nodes failed.',
      'Added Prometheus, Grafana, and Jaeger instrumentation, reducing debugging time by 30%.',
    ],
  },
  {
    company: 'Certifaction',
    role: 'Software Engineer',
    start: 'Jun 2020',
    end: 'Aug 2022',
    url: 'https://certifaction.com/',
    highlights: [
      'Built Go services for SES, AES, and QES compliant digital signatures.',
      'Added a caching layer that improved API response times by up to 15%.',
      'Designed PostgreSQL models for multi-party signing and document verification.',
      'Wrote Go WebAssembly modules for PDF processing in the browser.',
    ],
  },
  {
    company: 'IOTA Foundation',
    role: 'Software Engineer',
    start: 'Mar 2018',
    end: 'Jun 2020',
    url: 'https://www.iota.org/',
    highlights: [
      'Developed Go node software for the IOTA v2 distributed ledger protocol.',
      'Improved I/O throughput by 14x and reduced confirmation latency by 80%.',
      'Led development of a reputation system designed to resist Sybil attacks.',
      'Designed congestion control based on rate setting and request scheduling.',
    ],
  },
  {
    company: 'Nkwa',
    role: 'Software Engineer, consultant',
    start: 'Jan 2017',
    end: 'Present',
    url: 'https://mynkwa.com/',
    highlights: [
      'Built NestJS APIs for savings, investments, and financial transactions.',
      'Led a PHP to TypeScript migration that improved response times by 40%.',
      'Designed MySQL schemas for transactional financial data.',
      'Set up GitHub Actions pipelines and managed AWS infrastructure.',
    ],
  },
];

export const skills: SkillGroup[] = [
  {
    title: 'Languages',
    items: ['Go', 'TypeScript', 'JavaScript', 'Python', 'SQL', 'Bash'],
  },
  {
    title: 'Backend and networking',
    items: ['Node.js', 'NestJS', 'gRPC', 'Protocol Buffers', 'WebAssembly', 'libp2p'],
  },
  {
    title: 'Data',
    items: ['PostgreSQL', 'MySQL', 'MongoDB', 'Redis', 'LevelDB', 'BadgerDB'],
  },
  {
    title: 'Infrastructure',
    items: ['AWS', 'GCP', 'Docker', 'Kubernetes', 'Terraform', 'GitHub Actions'],
  },
  {
    title: 'Observability',
    items: ['Prometheus', 'Grafana', 'Jaeger', 'OpenTelemetry', 'Loki', 'Sentry'],
  },
];

export const education = {
  degree: 'Master of Software Engineering',
  school: 'University of Dschang',
  location: 'Cameroon',
};

export const languages = ['English (native)', 'French (professional)'];

export const nav = [
  { label: 'Experience', href: '#experience' },
  { label: 'Skills', href: '#skills' },
  { label: 'Education', href: '#education' },
  { label: 'Contact', href: '#contact' },
];
