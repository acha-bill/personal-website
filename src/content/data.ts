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

export const profile = {
  name: 'Bill Acha',
  title: 'Senior Software Engineer',
  tagline:
    'Backend engineer with 6+ years building high-performance, distributed systems in Go and Node.js — across distributed ledgers, fintech, and health tech.',
  location: 'Mississauga, ON · Canada',
  email: 'achabill12@gmail.com',
  cvPath: 'cv.pdf',
  links: [
    { label: 'GitHub', href: 'https://github.com/acha-bill' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/bill-acha/' },
    { label: 'Email', href: 'mailto:achabill12@gmail.com' },
  ] satisfies Link[],
};

export const about = `Results-oriented software engineer with 6+ years of experience building scalable backend services and distributed systems. Deep expertise in Go and Node.js across decentralized storage networks, secure document signing, distributed ledger protocols, and fintech platforms. Passionate about performance, observability, and clean systems design.`;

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
    url: 'https://nkwa.app/',
    highlights: [
      'Designed scalable RESTful APIs with Node.js and NestJS powering secure savings and investments features.',
      'Led the full backend migration from legacy PHP to TypeScript/NestJS — 40% faster response times and far better maintainability.',
      'Built MySQL schemas optimized for efficient access patterns and transactional integrity in financial flows.',
      'Integrated AI-powered fraud detection and AML-compliant security protocols, reducing fraud by 20%.',
      'Set up CI/CD pipelines with GitHub Actions and managed AWS infrastructure for rapid, scalable delivery.',
    ],
  },
];

export const skills: SkillGroup[] = [
  {
    title: 'Backend',
    items: ['Go', 'Node.js', 'NestJS', 'TypeScript', 'JavaScript', 'REST', 'gRPC', 'Microservices', 'WebAssembly', 'Testing', 'Security'],
  },
  {
    title: 'DevOps & Infra',
    items: ['AWS', 'GCP', 'Azure', 'Docker', 'Kubernetes', 'GitHub Actions', 'Git', 'Prometheus', 'Grafana', 'Jaeger'],
  },
  {
    title: 'Databases',
    items: ['PostgreSQL', 'MySQL', 'MongoDB', 'Redis', 'LevelDB'],
  },
  {
    title: 'Frontend',
    items: ['React', 'HTML', 'CSS'],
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
