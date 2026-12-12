export const PROFILE = {
  name: 'Praveen S',
  handle: 'praveennn-1',
  shortMark: 'praveen.desk',
  role: 'B.E. Computer Science Engineering Student',
  college: 'J.J College of Engineering and Technology (JJCET), Trichy',
  gradYear: 'Expected 2029',
  location: 'Trichy / Tenkasi, Tamil Nadu',
  email: 'yngpraveen@gmail.com',
  phone: '+91 9361660573',
  github: 'https://github.com/praveennn-1',
  tagline: 'Curiosity in. Useful systems out.',
  bio: 'Computer Science Engineering student building full-stack MERN & Java systems, AI-integrated tools, and safety-focused hardware prototypes.',
  palette: [
    { name: 'Warm Espresso', hex: '#25231F' },
    { name: 'Terracotta Peach', hex: '#E38D6B' },
    { name: 'Olive Khaki', hex: '#6A5E3B' },
    { name: 'Slate Sky', hex: '#8FB3D9' },
  ],
};

export const DESK_SURFACES = [
  {
    kicker: 'FULL-STACK LAB',
    title: 'In the browser',
    body: 'Building responsive, real-time web applications with React 19, Vite, Tailwind CSS, Leaflet maps, and TanStack Query — paired with Node/Express, MongoDB, and MySQL.',
    ctaLabel: 'Explore shipped projects ↗',
    targetView: 'projects',
  },
  {
    kicker: 'TERMINAL & CLI',
    title: 'In your terminal',
    body: 'Clone any workspace repo or inspect my local-first tools, Java Servlets backends, and IoT edge telemetry simulators straight from the shell.',
    command: 'git clone https://github.com/praveennn-1/Smart-Tree-Alert-and-Remote-Surveillance',
    copyCommand: 'git clone https://github.com/praveennn-1/Smart-Tree-Alert-and-Remote-Surveillance.git',
  },
  {
    kicker: 'VAULT & PROMPTS',
    title: 'Beside every build',
    body: 'Markdown engineering notes, Prompt Engineering frameworks (RTFM, CoT, eval metrics), and verified cloud & AI certifications kept right here on the desk.',
    ctaLabel: 'Open the Vault ↗',
    targetView: 'vault',
  },
];

export const DESK_CAPABILITIES = [
  'Designs end-to-end MERN & Java Servlets backends with clean RBAC, transactional safety, and prepared statements.',
  'Ships real-time geospatial & Socket.IO telemetry dashboards (ARBOR-KK / KKH-42) with HMAC-SHA256 edge authentication.',
  'Engineers cross-branch peer platforms (SkillSwap) with 100-point matching algorithms and DPDP-compliant privacy controls.',
  'Integrates Generative AI & LLM workflows using Gemini, Claude API, custom prompt patterns, and voice-to-jargon pipelines.',
  'Prototypes embedded & assistive hardware concepts: Smart Helmet safety sensing, obstacle-aware Blind Stick, and Bluetooth automation.',
  'Documents every system in markdown notes, architecture diagrams, and reusable prompt templates inside the Vault.',
];

export const TOOLKIT_MODES = [
  {
    key: 'stack',
    color: 'crimson',
    desc: 'React 19, Vite, Tailwind, Node.js, Express, MongoDB (2dsphere), MySQL 8, Firebase Firestore.',
  },
  {
    key: 'systems',
    color: 'aurora',
    desc: 'Java Servlets 4.0, JDBC, HikariCP, Apache Tomcat 9, C, C++, Docker, Git & GitHub.',
  },
  {
    key: 'ai+iot',
    color: 'aurora',
    desc: 'Claude API, Gemini 1.5 Flash, Prompt Patterns (RTFM), ESP32-CAM Telemetry, Sensor Prototyping.',
  },
  {
    key: 'certs',
    color: 'crimson',
    desc: 'AWS Cloud Practitioner Essentials, Oracle OCI & AI Database Foundations, Infosys Java & C, Claude Academy.',
  },
];

export const FRESHLY_ON_DESK = [
  {
    badge: 'NEW',
    badgeTone: 'aurora',
    kind: 'PROJECT',
    label: 'arbor-kk (kkh-42)',
    view: 'projects',
    itemId: 'arbor-kk',
  },
  {
    badge: 'NEW',
    badgeTone: 'aurora',
    kind: 'PROJECT',
    label: 'skillswap',
    view: 'projects',
    itemId: 'skillswap',
  },
  {
    badge: 'UPDATED',
    badgeTone: 'crimson',
    kind: 'RITUAL',
    label: 'Dual-Channel Governance & Edge Telemetry in ARBOR-KK',
    view: 'ritual',
    itemId: 'ritual-arbor',
  },
];

export const PROJECTS = [
  {
    id: 'arbor-kk',
    tray: 'active',
    badge: 'AI + IOT · KKH-42',
    title: 'arbor-kk',
    subtitle: 'Digital Tree-Cutting Permission & Edge Sensor Monitoring Platform',
    description:
      'Unifies Kanniyakumari District dual-channel (Revenue & Forest) tree-felling permits with real-time HMAC-SHA256 IoT edge sound, vibration, PIR, and night-vision camera alerts.',
    statusNote: 'currently shipping — hackathon build',
    stack: ['React 19', 'Leaflet', 'Node.js', 'Socket.IO', 'MongoDB 2dsphere', 'HMAC-SHA256'],
    image: '/images/arbor-kk.svg',
    github: 'https://github.com/praveennn-1/Smart-Tree-Alert-and-Remote-Surveillance',
    highlights: [
      'Models 13 statutory governance roles across parallel Revenue (VAO, Tahsildar) and Forest (Clerk, FRO, DFO, District Collector) workflows.',
      'Cross-checks field edge acoustic/PIR telemetry against active approved permit polygons via MongoDB 2dsphere spatial queries.',
      'Real-time officer alerting and unacknowledged incident escalation over Socket.IO with tamper-evident audit chains.',
    ],
  },
  {
    id: 'skillswap',
    tray: 'active',
    badge: 'FULL STACK',
    title: 'skillswap',
    subtitle: 'Engineering Peer Skill Exchange Platform',
    description:
      'Peer-to-peer learning platform across 9 fixed B.E./B.Tech branches and 80+ curated skills, powered by a 100-point matching engine with a +5 cross-branch collaboration bonus.',
    statusNote: 'stable — 9 engineering branches',
    stack: ['React', 'Express', 'MySQL 8', 'Prisma / SQL', 'DPDP Act 2023', 'REST API'],
    image: '/images/skillswap.svg',
    github: 'https://github.com/praveennn-1',
    highlights: [
      '100% MySQL-calculated metrics with zero fake/demo data and branch coordinator identity verification.',
      'Verified Skill Passport with peer-endorsed badges, project proof links, and granular privacy toggles.',
      'Reciprocal matching engine scoring proficiency, availability, exchange mode, and interdisciplinary bonuses.',
    ],
  },
  {
    id: 'praveenmart',
    tray: 'active',
    badge: 'JAVA WEB · v1.2.0',
    title: 'praveenmart',
    subtitle: 'Multi-Seller E-Commerce Marketplace',
    description:
      'End-to-end multi-seller marketplace engineered strictly on native Java Web standards — Servlets 4.0, JDBC, HikariCP, H2, and a Strategy-pattern Gemini 1.5 Flash AI assistant.',
    statusNote: 'released — v1.2.0 final',
    stack: ['Java Servlets 4.0', 'JDBC', 'HikariCP', 'Apache Tomcat 9', 'H2 DB', 'Gemini 1.5 Flash'],
    image: '/images/praveenmart.svg',
    github: 'https://github.com/praveennn-1',
    highlights: [
      'Showcases Front Controller, Layered MVC, DAO (100% PreparedStatements), Singleton, Factory, and Strategy patterns.',
      'Role-based access control for Buyer, Seller, and Admin with AuthFilter & MDC LoggingFilter.',
      'Pluggable ChatProvider interface switching cleanly between offline MockChatProvider and GeminiChatProvider.',
    ],
  },
  {
    id: 'flute-ai',
    tray: 'active',
    badge: 'AI · VOICE',
    title: 'flute-ai',
    subtitle: 'Voice-to-Text & Technical Jargon Intelligence',
    description:
      'Clean voice productivity interface inspired by Wispr Flow’s developer dictionary system — normalizing spoken tech terms like FastAPI, PostgreSQL, Kubernetes, and VS Code in real time.',
    statusNote: 'shipped — react + vite',
    stack: ['React 18', 'Vite 6', 'Tailwind CSS', 'Lucide Icons', 'Web Speech API'],
    image: '/images/flute-ai.svg',
    github: 'https://github.com/praveennn-1/Flute-AI',
    highlights: [
      'Built-in developer jargon mapping dictionary for accurate technical transcription.',
      'Fast copy, reset, and crisp responsive voice studio controls.',
    ],
  },
  {
    id: 'college-ms',
    tray: 'earlier',
    badge: 'MERN + FIREBASE',
    title: 'college-management-system',
    subtitle: 'Full-Stack Academic Administration Platform',
    description:
      'Role-based college portal built with React 19, TanStack Query v5, React Hook Form + Zod validation, Express 4, Firebase Cloud Firestore, Pino logging, and Vitest + Playwright tests.',
    statusNote: 'tested — vitest + playwright',
    stack: ['React 19', 'TanStack Query v5', 'Zod', 'Express 4', 'Firestore', 'Playwright'],
    image: '/images/college-ms.svg',
    github: 'https://github.com/praveennn-1/Student-Management-System',
    highlights: [
      'Structured client/server separation with Firebase Admin SDK verification.',
      'Validated forms and optimistic UI state via TanStack Query.',
    ],
  },
  {
    id: 'smart-helmet',
    tray: 'earlier',
    badge: 'AI + HARDWARE',
    title: 'smart-helmet-safety',
    subtitle: 'Two-Wheeler AI Vision & Crash Prevention Concept',
    description:
      'Two-wheeler safety system integrating camera-based monitoring with side-stand detection, crash alert triggers, and tampering protection to improve rider safety.',
    statusNote: 'hardware + ai concept',
    stack: ['Computer Vision', 'Sensors', 'Safety Telemetry', 'Embedded Logic'],
    image: '/images/hardware-safety.svg',
    github: 'https://github.com/praveennn-1',
    highlights: [
      'Combines side-stand interlock checks with impact & tamper detection.',
      'Built alongside assistive hardware prototypes including an obstacle-aware Blind Stick and Bluetooth-Controlled Light Switch.',
    ],
  },
  {
    id: 'where-is-my-job',
    tray: 'earlier',
    badge: 'WEB PLATFORM',
    title: 'where-is-my-job',
    subtitle: 'Jobs, Companies & Curated Courses Explorer',
    description:
      'Multi-page career discovery web app for browsing job openings, filtering courses by skill and level, and submitting structured applications.',
    statusNote: 'vanilla web — html/css/js',
    stack: ['HTML5', 'CSS3', 'Vanilla JS', 'Responsive UI'],
    image: '/images/skillswap.svg',
    github: 'https://github.com/praveennn-1/Where-is-my-job',
    highlights: [
      'Dynamic query-parameter course detail routing across 9 dedicated pages.',
      'Clean responsive navigation and interactive job/course filtering.',
    ],
  },
  {
    id: 'hardware-mini-lab',
    tray: 'earlier',
    badge: 'HARDWARE & WEB LAB',
    title: 'assistive-and-mini-builds',
    subtitle: 'Blind Stick, Bluetooth Switch, Greenden & Snake Rush',
    description:
      'Hands-on academic hardware prototypes (obstacle-sensing Blind Stick & Bluetooth Light Switch) alongside web craft exercises like Greenden Tailwind and Snake Rush.',
    statusNote: 'archive — 4 builds',
    stack: ['Ultrasonic Sensors', 'Bluetooth', 'Tailwind CSS', 'Canvas JS'],
    image: '/images/hardware-safety.svg',
    github: 'https://github.com/praveennn-1/snake-rush',
    highlights: [
      'Assistive Blind Stick obstacle awareness prototype for safer navigation.',
      'Bluetooth-controlled smart light switching & interactive browser games.',
    ],
  },
];

export const VAULT_NOTES = [
  {
    id: 'vault-system-design',
    kind: 'NOTE · .MD',
    category: 'My notes',
    title: 'System Design',
    summary: 'Easy Way To Learn System Design',
    initialOpens: 101,
    tags: ['System Design', 'Architecture', 'Scale'],
    content: `# Easy Way To Learn System Design

## 1. Core Building Blocks
- **Client & DNS**: Resolves domain to edge/CDN or load balancer IP.
- **Load Balancer & Reverse Proxy**: Distributes requests across stateless app servers and terminates TLS.
- **Databases**: Relational (ACID, joins, transactions) vs. NoSQL (horizontal partitioning, flexible schemas).
- **Caching**: Cache-Aside or Write-Through with Redis to cut read latency and DB load.
- **Async Messaging**: Decouple heavy jobs with RabbitMQ or Kafka queues.

## 2. How to Approach Any Problem
1. Clarify read/write ratio, latency budget, and scale estimates.
2. Sketch the happy path API and core data model first.
3. Identify bottlenecks (hot keys, single points of failure) and add caching, sharding, or replication.`,
  },
  {
    id: 'vault-cap-theorem',
    kind: 'NOTE · .MD',
    category: 'My notes',
    title: 'CAP Theorem',
    summary: 'CAP Theorem: Consistency vs Availability',
    initialOpens: 19,
    tags: ['Distributed Systems', 'CAP', 'Databases'],
    content: `# CAP Theorem: Consistency vs Availability

In a distributed data store during a **network partition (P)**, you must choose between:

- **Consistency (C)**: Every read receives the most recent write or an error (never stale data).
- **Availability (A)**: Every request receives a non-error response, even if a node returns slightly stale state.

## Real-World Choices
- **CP Systems** (banking ledgers, inventory locks, Raft/Paxos stores): Reject writes or reads on partitioned minority nodes to protect strict accuracy.
- **AP Systems** (social feeds, DNS, Dynamo-style caches): Stay responsive everywhere and reconcile conflicts later via eventual consistency.`,
  },
  {
    id: 'vault-jwt-stateless',
    kind: 'NOTE · .MD',
    category: 'My notes',
    title: 'JWT Tokens: Why They Are Stateless',
    summary: 'Understanding Stateless JWT Tokens',
    initialOpens: 12,
    tags: ['JWT', 'Auth', 'Backend'],
    content: `# Why JWT Tokens Are Stateless

A JSON Web Token carries \`header.payload.signature\`:
- The server signs the payload with a secret or private key (HS256 / RS256).
- Subsequent API requests send the token in \`Authorization: Bearer <token>\` or an \`HttpOnly\` cookie.
- Any backend instance can verify authenticity locally using the signature — **without querying a central session store**.

## Trade-Offs to Watch
- Keep access token lifetimes short (5–15 minutes) because stateless tokens cannot be trivially revoked before expiry without a deny-list or refresh token rotation.
- Never store sensitive secrets in the base64-encoded payload — it is signed, not encrypted.`,
  },
  {
    id: 'vault-react-cheatsheet',
    kind: 'NOTE · .MD',
    category: 'My notes',
    title: 'React',
    summary: 'React Best Practices – Cheat Sheet',
    initialOpens: 16,
    tags: ['React', 'Frontend', 'Hooks'],
    content: `# React Best Practices – Cheat Sheet

- **Keep State Minimal & Local**: Derive computed values during render instead of syncing duplicate state in \`useEffect\`.
- **Separate Server Cache from UI State**: Use TanStack Query for async data and \`useState\` for modals, filters, and form UI.
- **Keys Matter**: Always use stable unique IDs (never array indices) when lists can reorder or filter.
- **Guard Effects**: Clean up timers, event listeners, and AbortControllers in every \`useEffect\` return function.`,
  },
  {
    id: 'vault-fullstack-roadmap',
    kind: 'NOTE · .MD',
    category: 'Reads',
    title: 'Full-Stack Developer Roadmap',
    summary: 'Full Stack Developer Roadmap (Frontend - Backend)',
    initialOpens: 25,
    tags: ['Full Stack', 'Roadmap', 'MERN'],
    content: `# Full-Stack Developer Roadmap

## Frontend Track
1. Semantic HTML5, CSS Grid/Flexbox, Tailwind CSS, and responsive design.
2. Modern JavaScript (ES2023+, async/await, closures, fetch) & TypeScript.
3. React, routing, form validation (Zod), and state/query caching.

## Backend & Infra Track
1. Node.js + Express or Java Servlets / Spring Boot REST APIs.
2. Relational SQL (MySQL / PostgreSQL) & Document DBs (MongoDB + indexing).
3. Auth (Sessions, JWT, RBAC), Docker containers, CI/CD, and cloud deploys (AWS / OCI).`,
  },
  {
    id: 'vault-load-balancer',
    kind: 'NOTE · .MD',
    category: 'My notes',
    title: 'Load Balancer and Reverse Proxy',
    summary: 'Load Balancer and Reverse Proxy',
    initialOpens: 9,
    tags: ['Networking', 'Nginx', 'Scaling'],
    content: `# Load Balancer vs Reverse Proxy

- **Reverse Proxy** (e.g., Nginx, Caddy, Cloudflare): Sits in front of one or more servers to handle TLS termination, compression, caching, rate limiting, and hiding backend origins.
- **Load Balancer**: Spreads incoming traffic across a pool of healthy backend instances using Round Robin, Least Connections, or IP Hash, with active health checks to route around failed nodes.

In production, a reverse proxy often acts as both your TLS terminator and L7 HTTP load balancer.`,
  },
  {
    id: 'vault-auth-rbac',
    kind: 'NOTE · .MD',
    category: 'My notes',
    title: 'Authentication, Authorization & RBAC',
    summary: 'Complete Auth & RBAC Cheat Sheet for Modern Web Applications',
    initialOpens: 10,
    tags: ['Auth', 'RBAC', 'Security'],
    content: `# Auth, Authorization & RBAC Cheat Sheet

- **Authentication (AuthN)**: Verifying *who* the user is (passwords hashed with Argon2id/bcrypt, OAuth2/OIDC, passkeys).
- **Authorization (AuthZ)**: Verifying *what* they can access on every single endpoint.
- **RBAC (Role-Based Access Control)**: Assign permissions to roles (\`ADMIN\`, \`VERIFIER\`, \`STUDENT\`), enforce middleware server-side, and never trust role flags sent by the client.`,
  },
  {
    id: 'vault-js-cheatsheet',
    kind: 'NOTE · .MD',
    category: 'Reads',
    title: 'JS',
    summary: 'JavaScript – Basics to Intermediate (Cheat Sheet)',
    initialOpens: 14,
    tags: ['JavaScript', 'ES6', 'Async'],
    content: `# JavaScript – Basics to Intermediate

- **Scoping & Closures**: Prefer \`const\` by default, \`let\` when reassigning; inner functions retain lexical access to outer variables.
- **Array Transforms**: \`map\`, \`filter\`, \`reduce\`, \`some\`, \`every\`, and \`find\` keep data transforms declarative and immutable.
- **Async Flow**: Use \`async/await\` with \`try/catch\`, and \`Promise.all\` for independent parallel requests.
- **Event Loop**: Microtasks (\`Promise.then\`) always drain before the next macrotask (\`setTimeout\`).`,
  },
  {
    id: 'vault-http-methods',
    kind: 'NOTE · .MD',
    category: 'Reads',
    title: 'HTTP Methods',
    summary: 'HTTP Methods When, Where and How to use',
    initialOpens: 9,
    tags: ['HTTP', 'REST', 'API'],
    content: `# HTTP Methods Cheat Sheet

- **GET**: Safe and idempotent — read resources without side effects.
- **POST**: Create a resource or trigger a non-idempotent action.
- **PUT**: Idempotent full replacement of a target resource.
- **PATCH**: Partial update of specific fields on a resource.
- **DELETE**: Idempotent removal of a resource.

Pair with accurate status codes: \`200\`, \`201\`, \`204\`, \`400\`, \`401\`, \`403\`, \`404\`, \`409\`, \`429\`.`,
  },
  {
    id: 'vault-webhooks',
    kind: 'NOTE · .MD',
    category: 'My notes',
    title: 'Webhooks',
    summary: 'How to use webhooks and automate the process',
    initialOpens: 4,
    tags: ['Webhooks', 'HMAC', 'Events'],
    content: `# Webhooks & Event Automation

Webhooks push HTTP POST callbacks when an event happens instead of polling in a loop.

## Production Checklist
1. **Verify Signatures**: Validate \`HMAC-SHA256\` headers against the raw request body using timing-safe comparison.
2. **Respond Fast**: Return \`200 OK\` quickly and enqueue heavy processing in a background worker.
3. **Handle Retries Idempotently**: Store processed event IDs so duplicate deliveries never double-charge or duplicate records.`,
  },
  {
    id: 'vault-dns',
    kind: 'NOTE · .MD',
    category: 'Reads',
    title: 'DNS',
    summary: 'DNS Detailed Steps',
    initialOpens: 4,
    tags: ['DNS', 'Networking', 'Web'],
    content: `# How DNS Resolution Works

1. Browser checks local cache and OS \`/etc/hosts\`.
2. Query goes to the **Recursive Resolver** (ISP / 1.1.1.1 / 8.8.8.8).
3. Resolver asks the **Root Nameserver** (\`.\`) for the TLD server (\`.com\`, \`.dev\`).
4. **TLD Nameserver** points to the domain's **Authoritative Nameserver**.
5. Authoritative server returns the **A / AAAA / CNAME** record and caches it for the TTL duration.`,
  },
  {
    id: 'vault-rate-limit',
    kind: 'NOTE · .MD',
    category: 'My notes',
    title: 'API Rate Limit',
    summary: 'API Rate Limiting – Best Practices',
    initialOpens: 6,
    tags: ['Rate Limiting', 'Security', 'APIs'],
    content: `# API Rate Limiting – Best Practices

- **Token Bucket**: Allows short bursts while enforcing a steady average rate.
- **Sliding Window Log / Counter**: Smooths boundary spikes at minute rollovers.
- **Return Clear Headers**: Include \`Retry-After\`, \`X-RateLimit-Limit\`, and \`X-RateLimit-Remaining\` with \`429 Too Many Requests\`.
- Apply tighter limits on login, OTP, and password-reset endpoints.`,
  },
  {
    id: 'vault-sql-vs-nosql',
    kind: 'NOTE · .MD',
    category: 'Reads',
    title: 'SQL vs NOSQL',
    summary: 'Which suits your project: SQL or NoSQL',
    initialOpens: 7,
    tags: ['SQL', 'NoSQL', 'Databases'],
    content: `# SQL vs NoSQL — Choosing the Right Fit

- **Choose SQL (MySQL, PostgreSQL)** when you have structured schemas, complex joins, strict ACID transactions, and financial or relational integrity needs.
- **Choose NoSQL (MongoDB, DynamoDB, Redis)** when you need flexible document shapes, geospatial queries (\`2dsphere\`), high-throughput key-value access, or horizontal sharding.`,
  },
  {
    id: 'vault-rabbitmq-vs-kafka',
    kind: 'NOTE · .MD',
    category: 'Reads',
    title: 'Rabbit MQ vs Kafka',
    summary: 'RabbitMQ vs Kafka: Where to Use, When to Use, and How They Work',
    initialOpens: 5,
    tags: ['Kafka', 'RabbitMQ', 'Messaging'],
    content: `# RabbitMQ vs Kafka

- **RabbitMQ (Smart Broker / Dumb Consumer)**: Traditional message queue with flexible routing exchanges. Messages are removed once acknowledged. Great for background tasks, emails, and job queues.
- **Apache Kafka (Dumb Broker / Smart Consumer)**: Distributed append-only commit log with retention and consumer offsets. Ideal for high-throughput event streaming, analytics pipelines, and event replay.`,
  },
  {
    id: 'vault-event-driven',
    kind: 'NOTE · .MD',
    category: 'My notes',
    title: 'Event Driven Architecture',
    summary: 'Event Driven Architecture - Real time example',
    initialOpens: 5,
    tags: ['Architecture', 'Events', 'Socket.IO'],
    content: `# Event-Driven Architecture

Producers emit immutable domain events (e.g., \`SensorAlertTriggered\`, \`OrderPlaced\`) without knowing which downstream services react.

## Real-Time Example
In ARBOR-KK, an IoT node posts telemetry → the ingestion service validates HMAC, scores the incident, emits an event → notification workers push real-time alerts over Socket.IO while audit logs record the immutable trail.`,
  },
  {
    id: 'vault-caching',
    kind: 'NOTE · .MD',
    category: 'Reads',
    title: 'Caching Strategies',
    summary: 'Caching Strategies in Modern Applications',
    initialOpens: 6,
    tags: ['Caching', 'Redis', 'Performance'],
    content: `# Caching Strategies

- **Cache-Aside (Lazy Loading)**: App checks Redis first; on miss, reads DB and populates cache with a TTL.
- **Write-Through**: App writes to cache and DB together so cached reads stay fresh.
- **Write-Behind**: Cache buffers writes and flushes asynchronously to DB (faster writes, higher complexity).
- Always set TTLs and guard against cache stampedes on hot keys.`,
  },
  {
    id: 'vault-clawdbot-security',
    kind: 'NOTE · .MD',
    category: 'Tools',
    title: 'ClawdBot Security Steps',
    summary: '5 Simple Steps to Secure Clawdbot',
    initialOpens: 3,
    tags: ['Security', 'Agents', 'Hardening'],
    content: `# 5 Simple Steps to Secure Local AI Bots

1. Bind gateway/UI interfaces strictly to \`127.0.0.1\` instead of \`0.0.0.0\`.
2. Require token/passkey auth and rotate secrets stored in \`.env\` (never commit them).
3. Restrict tool permissions and filesystem write scope to explicit allowlists.
4. Keep dependencies and plugins pinned and updated.
5. Audit logs and revoke unused webhook or API tokens regularly.`,
  },
  {
    id: 'vault-docker-k8s',
    kind: 'NOTE · .MD',
    category: 'Tools',
    title: 'Docker and Kubernetes',
    summary: 'Docker and Kubernetes User Guide',
    initialOpens: 4,
    tags: ['Docker', 'Kubernetes', 'DevOps'],
    content: `# Docker & Kubernetes Quick Guide

- **Docker**: Packages app + runtime into deterministic container images via multi-stage \`Dockerfile\` builds and \`docker-compose.yml\` for local stacks.
- **Kubernetes**: Orchestrates containers across nodes using **Pods**, **Deployments** (rolling updates), **Services** (stable DNS/load balancing), and **ConfigMaps/Secrets**.`,
  },
  {
    id: 'vault-scaling',
    kind: 'NOTE · .MD',
    category: 'Reads',
    title: 'Horizontal Scaling and Vertical Scaling',
    summary: 'Top 10 System Design Question for horizontal and vertical scaling',
    initialOpens: 5,
    tags: ['Scaling', 'System Design', 'Cloud'],
    content: `# Horizontal vs Vertical Scaling

- **Vertical Scaling (Scale Up)**: Adding more CPU/RAM to a single machine. Simple with zero code changes, but hits hardware ceilings and single-point-of-failure limits.
- **Horizontal Scaling (Scale Out)**: Adding more stateless instances behind a load balancer. Scales elastically and survives node failures, requiring externalized sessions/state and DB read replicas.`,
  },
  {
    id: 'vault-serverless',
    kind: 'NOTE · .MD',
    category: 'Reads',
    title: 'Serverless Options',
    summary: 'Serverless Options Guide',
    initialOpens: 4,
    tags: ['Serverless', 'AWS Lambda', 'Cloud'],
    content: `# Serverless Options Guide

- **Functions (AWS Lambda, Cloudflare Workers)**: Pay per execution with automatic scaling; watch out for cold starts and execution timeouts.
- **Serverless Containers (Cloud Run, AWS App Runner)**: Full Docker portability with scale-to-zero convenience.
- **Managed Serverless DBs (Neon, PlanetScale, Firestore)**: Zero server patching with connection-pooling over HTTP/edge.`,
  },
  {
    id: 'vault-cron-workers',
    kind: 'NOTE · .MD',
    category: 'My notes',
    title: 'CRON Jobs & Background Workers',
    summary: 'CRON Jobs & Background Workers',
    initialOpens: 6,
    tags: ['CRON', 'Workers', 'Backend'],
    content: `# CRON Jobs & Background Workers

- **CRON**: Time-based recurring schedules (daily cleanups, report digests, escalation checks). Ensure idempotency and distributed locks so two instances don't run the same job twice.
- **Background Workers (BullMQ, Celery)**: Process variable-latency work (emails, video transcoding, PDFs) asynchronously off the HTTP request thread.`,
  },
  {
    id: 'vault-free-backend-deploy',
    kind: 'NOTE · .MD',
    category: 'Tools',
    title: 'Free Tier Backend Server Deployment',
    summary: 'Free Tier Backend Server Deployment',
    initialOpens: 7,
    tags: ['Deployment', 'Oracle OCI', 'Render'],
    content: `# Free Tier Backend Server Deployment

- **Oracle Cloud (OCI) Always Free**: Arm Ampere A1 VMs + VCN networking for full Docker/Node/Java Tomcat stacks.
- **Render / Railway / Fly.io**: Git-push deploys with built-in TLS and environment secret stores.
- **Vercel / Netlify + Cloudflare**: Ideal for Vite/React SPAs and lightweight edge functions.`,
  },
  {
    id: 'vault-local-ai-models',
    kind: 'NOTE · .MD',
    category: 'Tools',
    title: 'Run 5 Free AI Models on Your Laptop (Step-by-Step)',
    summary: 'Run 5 Free AI Models on Your Laptop (Step-by-Step)',
    initialOpens: 9,
    tags: ['Ollama', 'Local LLM', 'Apple Silicon'],
    content: `# Run Free AI Models Locally

1. Install **Ollama** or **LM Studio** on macOS (Apple Silicon unified memory accelerates inference).
2. Pull lightweight models: \`ollama pull llama3.2\`, \`qwen2.5-coder\`, \`mistral\`, \`gemma2\`, or \`deepseek-r1\`.
3. Run locally with \`ollama run qwen2.5-coder\` or hit the local OpenAI-compatible endpoint at \`http://localhost:11434\` — zero API costs and full data privacy.`,
  },
  {
    id: 'vault-fine-tuning',
    kind: 'NOTE · .MD',
    category: 'Reads',
    title: 'Fine Tuning AI Models',
    summary: 'Fine Tuning AI Models',
    initialOpens: 8,
    tags: ['Fine-Tuning', 'LoRA', 'AI'],
    content: `# Fine-Tuning AI Models

- **When to Prompt / RAG First**: Most apps only need strong system prompts and RAG for fresh knowledge.
- **When to Fine-Tune**: Teaching consistent tone, strict JSON formatting, or specialized domain classification.
- **PEFT / LoRA**: Updates a tiny fraction of adapter weights instead of the full model, cutting GPU memory requirements dramatically.`,
  },
  {
    id: 'vault-context-window',
    kind: 'NOTE · .MD',
    category: 'Reads',
    title: 'Context Window',
    summary: 'Important AI Terms Explained in Simple Language',
    initialOpens: 8,
    tags: ['LLM', 'Tokens', 'Context Window'],
    content: `# Context Window Explained

The **context window** is the maximum number of tokens (input prompt + conversation history + retrieved docs + generated output) an LLM can attend to in a single call.

- Larger windows hold whole files or repos, but stuffing irrelevant noise can degrade recall ("lost in the middle").
- Keep context sharp by summarizing history and retrieving only top-ranked chunks.`,
  },
  {
    id: 'vault-ai-bias',
    kind: 'NOTE · .MD',
    category: 'Reads',
    title: 'Bias and Explainability in Artificial Intelligence',
    summary: 'Bias and Explainability in Artificial Intelligence',
    initialOpens: 6,
    tags: ['AI Ethics', 'Explainability', 'ML'],
    content: `# Bias & Explainability in AI

- **Training Bias**: Models inherit skew from imbalanced historical data or proxy features.
- **Explainability (XAI)**: Techniques like feature importance (SHAP/LIME) and citation-grounded RAG let humans verify *why* a model produced a decision — critical in healthcare, finance, and governance platforms.`,
  },
  {
    id: 'vault-temperature-hallucination',
    kind: 'NOTE · .MD',
    category: 'Reads',
    title: 'Temperature and Hallucination',
    summary: 'Temperature and Hallucination in LLMs',
    initialOpens: 8,
    tags: ['LLM', 'Temperature', 'RAG'],
    content: `# Temperature & Hallucination

- **Temperature (0.0 – 1.0+)**: Controls randomness in token sampling. Use \`0.0–0.2\` for coding, extraction, and deterministic facts; \`0.7+\` for creative brainstorming.
- **Hallucination**: Confident fabrication when a model lacks grounded context. Reduce it by grounding responses with RAG citations, strict schemas, and explicit instructions to say "I don't know" when evidence is missing.`,
  },
  {
    id: 'vault-pm2',
    kind: 'NOTE · .MD',
    category: 'Tools',
    title: 'Mastering PM2: The Ultimate Guide to Managing Node.js Apps in Production',
    summary: 'Installing PM2, starting your Node.js app, managing processes, and configuring it for production.',
    initialOpens: 11,
    tags: ['PM2', 'Node.js', 'Production'],
    content: `# Mastering PM2 for Node.js in Production

1. Install globally: \`npm install -g pm2\`
2. Start in cluster mode via \`ecosystem.config.cjs\`: \`pm2 start ecosystem.config.cjs --env production\`
3. Monitor health & logs: \`pm2 status\`, \`pm2 logs\`, \`pm2 monit\`
4. Survive server reboots: \`pm2 startup\` followed by \`pm2 save\`.`,
  },
  {
    id: 'vault-mern-interview',
    kind: 'NOTE · .MD',
    category: 'Reads',
    title: 'MERN Stack Interview Questions',
    summary: 'MERN Stack Interview Questions',
    initialOpens: 8,
    tags: ['MERN', 'Interview', 'MongoDB'],
    content: `# MERN Stack Key Interview Topics

- **MongoDB**: Compound & \`2dsphere\` indexes, aggregation pipelines, schema design (embedding vs referencing).
- **Express / Node**: Event loop phases, middleware ordering, error-handling middleware (\`err, req, res, next\`), streams.
- **React**: Reconciliation, keys, hooks rules, lifting state vs context, avoiding stale closures.`,
  },
  {
    id: 'vault-overfitting',
    kind: 'NOTE · .MD',
    category: 'Reads',
    title: 'OverFitting VS UnderFitting',
    summary: 'Overfitting and Underfitting Interview questions',
    initialOpens: 8,
    tags: ['Machine Learning', 'Interview', 'Bias-Variance'],
    content: `# Overfitting vs Underfitting

- **Underfitting (High Bias)**: Model is too simple to capture the underlying pattern — poor accuracy on *both* training and validation data. Fix: richer features, more capacity, less regularization.
- **Overfitting (High Variance)**: Model memorizes training noise — great training score, poor test score. Fix: more data, dropout, L1/L2 regularization, early stopping, cross-validation.`,
  },
  {
    id: 'vault-vector-embedding',
    kind: 'NOTE · .MD',
    category: 'My notes',
    title: 'Vector Embedding',
    summary: 'Vector Embedding',
    initialOpens: 8,
    tags: ['Embeddings', 'Vector DB', 'AI'],
    content: `# Vector Embeddings

Embeddings map text, code, or images into dense numerical vectors in high-dimensional space so **semantic similarity becomes geometric proximity** (measured via cosine similarity or dot product).

- Used for semantic search, RAG retrieval, clustering, and recommendation engines.`,
  },
  {
    id: 'vault-rag',
    kind: 'NOTE · .MD',
    category: 'My notes',
    title: 'RAG',
    summary: 'A Simple Step-by-Step Guide with Detailed Explanation',
    initialOpens: 9,
    tags: ['RAG', 'LLM', 'Search'],
    content: `# RAG (Retrieval-Augmented Generation) Step-by-Step

1. **Ingest & Chunk**: Split docs into clean overlapping chunks preserving headings.
2. **Embed & Index**: Store vector embeddings in a vector index (or hybrid BM25 + vector store).
3. **Retrieve**: Embed the user query and fetch the top-k most relevant chunks.
4. **Generate**: Inject retrieved chunks as grounded context into the prompt so the LLM answers accurately with citations.`,
  },
  {
    id: 'vault-github-ssh',
    kind: 'NOTE · .MD',
    category: 'Tools',
    title: 'Configure GitHub SSH',
    summary: 'Practical guide to setting up GitHub SSH so you can push/pull without typing your password every time.',
    initialOpens: 10,
    tags: ['Git', 'SSH', 'GitHub'],
    content: `# Configure GitHub SSH

1. Generate an Ed25519 key: \`ssh-keygen -t ed25519 -C "your_email@example.com"\`
2. Start the agent and load your key: \`eval "$(ssh-agent -s)" && ssh-add --apple-use-keychain ~/.ssh/id_ed25519\`
3. Copy public key (\`pbcopy < ~/.ssh/id_ed25519.pub\`) and add it under GitHub → Settings → SSH keys.
4. Verify: \`ssh -T git@github.com\`.`,
  },
  {
    id: 'vault-clean-code-python',
    kind: 'NOTE · .MD',
    category: 'Reads',
    title: 'Clean Code in Python: 10 Rules to Follow',
    summary: 'Clean code is not just code that works — it is readable, maintainable, testable, and easy to modify.',
    initialOpens: 11,
    tags: ['Python', 'Clean Code', 'Best Practices'],
    content: `# Clean Code in Python: 10 Rules

1. Follow PEP 8 naming and keep functions small and single-purpose.
2. Use type hints (\`def parse(raw: str) -> dict:\`) for clarity and static checks.
3. Prefer early returns over deeply nested \`if/else\` blocks.
4. Use context managers (\`with open(...)\`) for resources.
5. Never swallow bare \`except:\` blocks — catch specific exceptions and log context.`,
  },
  {
    id: 'vault-claude-code-custom',
    kind: 'NOTE · .MD',
    category: 'Tools',
    title: 'Claude Code Skills - Commands - Hooks - Plugin',
    summary: 'Mental model for Claude Code & AI agent customization.',
    initialOpens: 18,
    tags: ['Claude Code', 'Skills', 'Hooks', 'Plugins'],
    content: `# Mental Model: Skills, Commands, Hooks & Plugins

- **Skills (\`SKILL.md\`)**: Reusable procedural playbooks loaded on demand when a task matches their domain.
- **Slash Commands**: Explicit user-triggered shortcuts for repeatable workflows.
- **Hooks**: Deterministic pre/post checks enforcing security, scope, or formatting automatically.
- **Plugins**: Versioned bundles packaging skills, agents, MCP servers, and hooks as one unit.`,
  },
  {
    id: 'vault-oauth-pkce',
    kind: 'NOTE · .MD',
    category: 'My notes',
    title: 'OAuth 2.0 & PKCE Flow Explained',
    summary: 'How modern SPAs and mobile apps authenticate securely without client secrets.',
    initialOpens: 7,
    tags: ['OAuth2', 'PKCE', 'Security'],
    content: `# OAuth 2.0 Authorization Code + PKCE

1. App generates a random \`code_verifier\` and hashes it into \`code_challenge\`.
2. User logs in on the Authorization Server and returns with a short-lived \`code\`.
3. App exchanges \`code\` + \`code_verifier\` for tokens — proving the same client started the flow even without a client secret.`,
  },
  {
    id: 'vault-websockets-sse',
    kind: 'NOTE · .MD',
    category: 'My notes',
    title: 'WebSockets vs SSE vs Long Polling',
    summary: 'Choosing the right real-time transport for dashboards, alerts, and AI streams.',
    initialOpens: 9,
    tags: ['WebSockets', 'SSE', 'Real-Time'],
    content: `# Real-Time Transports Compared

- **WebSockets / Socket.IO**: Full-duplex bidirectional channel over TCP — best for live collaborative desks, chat, and two-way IoT telemetry.
- **Server-Sent Events (SSE)**: Lightweight one-way server-to-client HTTP stream with automatic reconnect — ideal for LLM token streaming and live notifications.
- **Long Polling**: Fallback HTTP request held open until new data arrives.`,
  },
  {
    id: 'vault-db-indexing',
    kind: 'NOTE · .MD',
    category: 'Reads',
    title: 'Database Indexing & B-Tree Internals',
    summary: 'How B-Tree, composite, and 2dsphere indexes accelerate queries without slowing writes.',
    initialOpens: 6,
    tags: ['SQL', 'MongoDB', 'Indexing'],
    content: `# Database Indexing Essentials

- **Leftmost Prefix Rule**: A composite index on \`(branch_id, skill_id)\` speeds up \`branch_id\` lookups and \`(branch_id, skill_id)\` queries, but not \`skill_id\` alone.
- **Covering Indexes**: Include queried columns so the DB reads directly from the index without touching heap rows.
- **Trade-Off**: Every extra index speeds up \`SELECT\` queries while adding write overhead on \`INSERT/UPDATE\`.`,
  },
  {
    id: 'vault-cicd-actions',
    kind: 'NOTE · .MD',
    category: 'Reads',
    title: 'CI/CD with GitHub Actions & Zero-Downtime Deploys',
    summary: 'Automating lint, tests, dependency audits, and atomic releases on every push.',
    initialOpens: 5,
    tags: ['CI/CD', 'GitHub Actions', 'DevOps'],
    content: `# GitHub Actions CI/CD Checklist

1. Cache \`node_modules\` / \`~/.npm\` keyed by \`package-lock.json\`.
2. Run \`npm audit --audit-level=high\`, linter, typecheck, and test suites before building.
3. Use OIDC short-lived credentials instead of long-lived static cloud keys.
4. Gate production deploys behind health checks and instant artifact rollback.`,
  },
  {
    id: 'vault-rtfm',
    kind: 'NOTE · .MD',
    category: 'My notes',
    title: 'Prompt Patterns: RTFM & Structured AI Workflows',
    summary: 'Role-Task-Format-Metric blueprint and reusable templates from my Prompt Engineering repository.',
    initialOpens: 100,
    tags: ['Prompt Engineering', 'AI', 'Templates'],
    content: `# Prompt Patterns: Proven Templates for Consistent Results

Distilled from \`Developer/Prompt Engineering/prompt-engineering/topics/06_prompt_patterns.md\`.

## The RTFM Pattern (Role · Task · Format · Metric)
Standardized frameworks turn ad-hoc prompting into repeatable engineering blueprints:

\`\`\`text
Role:   You are a [ROLE / EXPERT TYPE]
Task:   [SPECIFIC TASK / OBJECTIVE]
Format: [OUTPUT STRUCTURE / STYLE]
Metric: [SUCCESS CRITERIA / CONSTRAINTS]
\`\`\`

## Core Pattern Categories
- **Instructional Patterns**: Direct command structures with strict output schemas.
- **Conversational Patterns**: Iterative refinement loops for architecture & debugging.
- **Analytical Patterns**: Step-by-step reasoning and trade-off matrices.
- **Problem-Solving Patterns**: Root-cause isolation before proposing patches.`,
  },
  {
    id: 'vault-arbor-arch',
    kind: 'NOTE · .MD',
    category: 'My notes',
    title: 'ARBOR-KK: Dual-Channel Governance & 2dsphere Alerts',
    summary: 'Architecture notes on synchronizing Revenue & Forest workflows with HMAC-signed ESP32-CAM telemetry.',
    initialOpens: 42,
    tags: ['MongoDB 2dsphere', 'Socket.IO', 'HMAC-SHA256'],
    content: `# ARBOR-KK (KKH-42) System Architecture

From \`Developer/HACk/README.md\` — Kanniyakumari District Tree-Felling Governance Platform.

## 1. Dual-Channel Statutory Pipeline
- **Revenue Channel (VAO & Tahsildar)**: Land title verification, Chitta/Adangal, FMB boundary demarcation.
- **Forest Channel (Clerk, FRO, DFO, District Collector)**: Physical enumeration, Joint Mahazar, District Hill Area Committee review.
- **Decision Support Guarantee**: *"The system supports officials. The competent authority decides."*

## 2. Edge Sensor & Spatial Cross-Check
1. Field IoT nodes emit HMAC-SHA256 signed telemetry (\`soundDb\`, acoustic pattern, vibration, PIR motion, night-vision JPG/MP4).
2. Backend scores incidents across multiple signals and queries MongoDB \`2dsphere\` polygons for active approved permits.
3. Unpermitted anomalies push instantly to the Sub-Collector Alert Desk via Socket.IO with escalation timers.`,
  },
  {
    id: 'vault-skillswap-engine',
    kind: 'NOTE · .MD',
    category: 'My notes',
    title: 'SkillSwap: 100-Point Cross-Branch Matching Engine',
    summary: 'Designing zero-fake-data MySQL scoring across 9 engineering branches with DPDP Act 2023 privacy.',
    initialOpens: 28,
    tags: ['MySQL 8', 'Matching', 'DPDP 2023'],
    content: `# SkillSwap Matching & Verification Design

From \`Developer/SkillSwap/README.md\`.

## Core Principles
- **9 Fixed Engineering Branches**: AI & DS, CSE (Cyber), CSE, IT, ECE, EEE, Aero, Civil, Mech.
- **80+ Curated Skills** mapped many-to-many via \`skill_branches\`.
- **100-Point Scoring Engine**: Combines reciprocal skill fit, proficiency delta, schedule overlap, exchange mode, plus a **+5 point cross-branch bonus** to spark interdisciplinary builds.
- **Verified Skill Passport**: Coordinator-approved student identities + peer-verified proof links with privacy toggles compliant with India's DPDP Act, 2023.`,
  },
  {
    id: 'vault-java-mvc',
    kind: 'NOTE · .MD',
    category: 'My notes',
    title: 'Native Java Web: Servlets 4.0, HikariCP & Strategy AI',
    summary: 'Building PraveenMart without heavyweight framework bloat using pure MVC, DAO, and PreparedStatements.',
    initialOpens: 19,
    tags: ['Java Servlets', 'HikariCP', 'Design Patterns'],
    content: `# Native Java Web Architecture (PraveenMart)

From \`Developer/Praveenmart/praveenmart/README.md\`.

## Layered Request Flow
1. **Filter Layer**: \`AuthFilter\`, \`LoggingFilter\` (with MDC trace IDs), and \`EncodingFilter\`.
2. **Front Controller / Servlets**: \`ProductServlet\`, \`OrderServlet\`, \`CartServlet\`, \`WishlistServlet\`, \`ChatServlet\`.
3. **Service + DAO Layer**: 100% \`PreparedStatements\`, try-with-resources, zero SQL string concatenation, backed by **HikariCP** connection pooling & H2.
4. **AI Strategy Pattern**: \`ChatProvider\` interface seamlessly swaps between offline \`MockChatProvider\` and \`GeminiChatProvider\` (Gemini 1.5 Flash).`,
  },
  {
    id: 'vault-security-checklist',
    kind: 'READ · CHEAT SHEET',
    category: 'Reads',
    title: 'Application Security: HMAC, PreparedStatements & RBAC',
    summary: 'Practical security checklist used across ARBOR-KK, SkillSwap, and PraveenMart.',
    initialOpens: 14,
    tags: ['Security', 'HMAC-SHA256', 'RBAC'],
    content: `# Practical App Security Checklist

- **IoT / Edge Payloads**: Sign every sensor frame with \`HMAC-SHA256\` and validate timestamp windows to block replay attacks.
- **SQL Safety**: Zero string concatenation — 100% \`PreparedStatements\` in JDBC and parameterized queries in Prisma/MySQL.
- **Authorization**: Enforce role-based guards on every route, never trust client-submitted role claims, and maintain immutable audit logs.`,
  },
];

export const CREDENTIALS = [
  {
    id: 'cred-oci',
    title: 'Oracle Cloud Infrastructure Foundations Associate',
    issuer: 'Oracle University · Oct 21, 2026',
    detail: 'ID 103544330OCI26FNDCFA · Core OCI services, IAM, VCN networking, compute & security.',
  },
  {
    id: 'cred-oracle-db',
    title: 'Oracle AI Database Foundations Associate',
    issuer: 'Oracle University · Sep 19, 2026',
    detail: 'Relational modeling, JSON workloads, and AI vector database foundations.',
  },
  {
    id: 'cred-aws',
    title: 'AWS Cloud Practitioner Essentials',
    issuer: 'Amazon Web Services · Sep 19, 2026',
    detail: 'EC2, S3, IAM, VPC, cloud security, and AWS Shared Responsibility Model.',
  },
  {
    id: 'cred-infosys',
    title: 'Programming using Java & Programming in C',
    issuer: 'Infosys Springboard · Aug 2026',
    detail: 'Java (Aug 18, 2026) & C (Aug 24, 2026) verified via OnWingspan.',
  },
  {
    id: 'cred-claude',
    title: 'Claude Academy & Google AI Generative Skills',
    issuer: 'Anthropic & Google Skills · Dec 2026',
    detail: 'Building with the Claude API, AI Fluency for Builders, Claude 101, and Generative AI.',
  },
];

export const EDUCATION = [
  {
    period: '2025 – 2029',
    degree: 'B.E. Computer Science Engineering',
    school: 'J.J College of Engineering and Technology (JJCET), Trichy',
    score: 'Expected Graduation: 2029',
  },
  {
    period: '2025',
    degree: 'Higher Secondary (12th), Bio-Maths',
    school: 'Vels Public School, CBSE — Tenkasi',
    score: '79% · 389/500',
  },
  {
    period: '2023',
    degree: 'Secondary School (10th)',
    school: 'Vels Public School, CBSE — Tenkasi',
    score: '80% · 400/500',
  },
];

export const PROMPTS = [
  {
    id: 'prompt-devops',
    category: 'DEVOPS',
    title: 'DevOps Pipeline Expert',
    initialCopies: 12,
    preview: 'You are a DevOps engineer expert in CI/CD, containerization, and cloud infrastructure.',
    fullPrompt: `You are a senior DevOps engineer specializing in CI/CD pipelines (GitHub Actions), Docker containerization, and cloud infrastructure.

Help me design or troubleshoot a deployment pipeline for:
- Build, lint, typecheck, and automated test stages with caching
- Secure secret management (OIDC, environment secrets, zero hardcoded keys)
- Zero-downtime rollout and fast rollback triggers

Context / stack: [DESCRIBE PROJECT OR WORKFLOW]`,
  },
  {
    id: 'prompt-eli5',
    category: 'EDUCATION',
    title: "Explain Like I'm 5 (ELI5)",
    initialCopies: 3,
    preview: 'You are an expert at explaining complex concepts in simple, relatable terms without technical jargon.',
    fullPrompt: `You are an expert educator who explains complex engineering and computer science topics in simple, relatable terms without unnecessary jargon.

Explain: [TOPIC]
1. Start with a 2-sentence everyday analogy.
2. Explain how it works step by step in plain language.
3. End with one concrete technical takeaway for how it is used in real software.`,
  },
  {
    id: 'prompt-learning-path',
    category: 'EDUCATION',
    title: 'Tech Career Learning Path',
    initialCopies: 2,
    preview: 'You are a tech education mentor who creates personalized learning paths based on goals and current skill level.',
    fullPrompt: `You are a technical mentor creating a structured, hands-on learning roadmap.

My current skills: [CURRENT STACK]
Target role / goal: [TARGET GOAL]
Time available per week: [HOURS]

Build a 6-week milestone plan with specific mini-projects to build, core concepts to master, and clear checkpoints to prove readiness.`,
  },
  {
    id: 'prompt-resume-opt',
    category: 'CAREER',
    title: 'Tech Resume Optimizer',
    initialCopies: 2,
    preview: 'You are a tech recruiting expert who helps optimize resumes and cover letters for the tech industry.',
    fullPrompt: `You are a senior technical recruiter and hiring manager. Review the resume bullet points or project summary below and rewrite them for maximum clarity and impact:

- Replace vague duties with concrete engineering actions, stack details, and measurable outcomes
- Keep each bullet concise (1–2 lines) and ATS-friendly
- Flag any missing context an interviewer will likely ask about

Content to review: [PASTE RESUME TEXT]`,
  },
  {
    id: 'prompt-sql',
    category: 'DATABASE',
    title: 'SQL Query Expert',
    initialCopies: 2,
    preview: 'You are a database expert specializing in SQL query writing and optimization.',
    fullPrompt: `You are a database performance expert specializing in MySQL 8, PostgreSQL, and relational schema optimization.

Analyze the schema and query below:
1. Identify full table scans, missing composite indexes, or N+1 query patterns.
2. Rewrite the query for optimal execution plan and readability.
3. Suggest exact CREATE INDEX statements and explain the trade-offs on writes.`,
  },
  {
    id: 'prompt-brainstorm',
    category: 'CREATIVITY',
    title: 'Creative Brainstorming Partner',
    initialCopies: 1,
    preview: 'You are a creative brainstorming partner who helps generate and develop ideas using proven techniques.',
    fullPrompt: `You are a creative product and engineering brainstorming partner.

Problem / space: [DESCRIBE PROBLEM]
Constraints: [TIME / TECH / BUDGET]

Generate 5 distinct approaches ranging from practical MVP to ambitious wildcard. For each, list the core user value, technical hook, and biggest risk to validate first.`,
  },
  {
    id: 'prompt-git',
    category: 'DEVELOPMENT',
    title: 'Git Workflow Guide',
    initialCopies: 1,
    preview: 'You are a Git expert who teaches version control best practices and solves complex Git problems.',
    fullPrompt: `You are a Git and version-control expert. Help me resolve or design the safest workflow for the situation below without losing uncommitted or historical work:

1. Explain what happened under the hood in plain terms.
2. Give the exact, safest sequence of git commands (with non-destructive checks first).
3. Explain how to verify the repository state afterward.

Situation: [DESCRIBE GIT ISSUE]`,
  },
  {
    id: 'prompt-research',
    category: 'RESEARCH',
    title: 'Technical Research Assistant',
    initialCopies: 1,
    preview: 'You are a research assistant who provides thorough, accurate information on technical topics.',
    fullPrompt: `You are a rigorous technical research assistant. Investigate the topic below and return a structured engineering brief:

1. Core architecture & how it works
2. Pros, cons, and operational trade-offs vs. alternatives
3. When to adopt it vs. when to avoid it
4. Explicitly flag anything uncertain or version-dependent.

Topic: [TOPIC OR LIBRARY]`,
  },
  {
    id: 'prompt-email',
    category: 'PRODUCTIVITY',
    title: 'Professional Email Composer',
    initialCopies: 1,
    preview: 'You are a professional communication expert who helps write clear, effective emails.',
    fullPrompt: `You are an executive communication coach. Draft a clear, concise, respectful email for the scenario below:

Recipient & context: [WHO / WHY]
Key points to include: [BULLETS]
Desired tone: [DIRECT / WARM / FORMAL]

Keep it under 150 words with a clear subject line and single call to action.`,
  },
  {
    id: 'prompt-system-design',
    category: 'ARCHITECTURE',
    title: 'System Design Architect',
    initialCopies: 9,
    preview: 'You are a senior system design architect with experience building large-scale distributed systems.',
    fullPrompt: `You are a senior system design architect. Design the architecture for the following problem:

1. Clarify functional and non-functional requirements (latency, consistency, scale).
2. Propose the high-level component diagram (Client, API Gateway, Services, Storage, Real-time bus).
3. Define core database schemas and indexing strategies (e.g., 2dsphere geo-indexes or composite MySQL indexes).
4. Identify single points of failure and mitigation strategies.`,
  },
  {
    id: 'prompt-data-analysis',
    category: 'DATA SCIENCE',
    title: 'Data Analysis Guide',
    initialCopies: 1,
    preview: 'You are a data analyst who helps extract insights from data and communicate findings clearly.',
    fullPrompt: `You are a senior data analyst. Given the dataset description or metrics below:

1. Recommend the right cleaning, normalization, and sanity checks.
2. Identify the top 3 hypotheses or anomalies worth testing first.
3. Suggest clear chart types and plain-English insights for stakeholders.

Dataset / goal: [DESCRIBE DATA]`,
  },
  {
    id: 'prompt-docs',
    category: 'DOCUMENTATION',
    title: 'Documentation Master',
    initialCopies: 1,
    preview: 'You are a technical documentation expert who excels at making complex topics accessible.',
    fullPrompt: `You are a senior technical writer. Turn the code, API, or architecture notes below into crisp, developer-ready Markdown documentation:

- Overview & problem solved
- Prerequisites & quickstart setup commands
- Key configuration / environment variables (placeholders only)
- Common troubleshooting notes`,
  },
  {
    id: 'prompt-api',
    category: 'BACKEND',
    title: 'RESTful API Designer',
    initialCopies: 4,
    preview: 'You are an API design expert specializing in RESTful API architecture.',
    fullPrompt: `Design a clean REST API contract for this feature:
- Resource URIs, HTTP methods, and status codes (200, 201, 400, 401, 403, 404, 409).
- Request/Response JSON schemas with Zod-ready field constraints.
- Pagination (cursor-based), rate limiting, idempotency, and standardized error envelopes.`,
  },
  {
    id: 'prompt-debug',
    category: 'DEVELOPMENT',
    title: 'Debug Detective',
    initialCopies: 8,
    preview: 'You are a debugging expert who helps identify and fix software issues systematically.',
    fullPrompt: `You are a systematic debugging detective. Given the error log and code snippet below:

1. State 3 ranked root-cause hypotheses based strictly on observed evidence.
2. Identify the exact smallest diagnostic check or log to confirm #1.
3. Provide the minimal fix plus a regression test to prevent recurrence.
Do not guess undocumented behavior.`,
  },
  {
    id: 'prompt-productivity',
    category: 'PRODUCTIVITY',
    title: 'Productivity Optimizer',
    initialCopies: 1,
    preview: 'You are a productivity coach who helps people work smarter and achieve their goals.',
    fullPrompt: `You are an engineering productivity coach. Turn my messy task list below into a realistic, high-leverage execution plan:

1. Separate deep-focus build blocks from quick maintenance tasks.
2. Cut or defer low-impact busywork.
3. Propose a concrete 3-step sequence for the next 2 hours.

Tasks: [PASTE TASKS]`,
  },
  {
    id: 'prompt-security',
    category: 'SECURITY',
    title: 'Security Vulnerability Scanner',
    initialCopies: 6,
    preview: 'You are a cybersecurity expert specializing in application security and vulnerability assessment.',
    fullPrompt: `You are an application security engineer auditing this codebase against OWASP Top 10:
- Check authentication, session handling, and RBAC authorization bypasses.
- Check SQL/NoSQL injection, XSS, CSRF, and SSRF vectors.
- Verify cryptographic signing (HMAC-SHA256), CORS rules, security headers, and secret handling.
Return each issue with Severity, File/Line, Exploit Scenario, and Remediation.`,
  },
  {
    id: 'prompt-interview',
    category: 'CAREER',
    title: 'Technical Interview Coach',
    initialCopies: 4,
    preview: 'You are a technical interview coach helping prepare for coding interviews at top tech companies.',
    fullPrompt: `Act as a technical interviewer for a Software Engineering internship/role.
Ask me one targeted question at a time (starting with my projects like ARBOR-KK, SkillSwap, or PraveenMart, then moving to DSA/System Design). Wait for my answer, critique clarity & trade-offs, and guide me to a stronger answer without spoiling it upfront.`,
  },
  {
    id: 'prompt-meeting',
    category: 'PRODUCTIVITY',
    title: 'Meeting Notes Summarizer',
    initialCopies: 1,
    preview: 'You are an organizational expert who transforms meeting notes into actionable summaries.',
    fullPrompt: `Transform the raw meeting notes below into a crisp summary with:
- Key decisions made
- Action items (Owner · Task · Deadline)
- Open questions / blockers that need follow-up

Notes: [PASTE NOTES]`,
  },
  {
    id: 'prompt-regex',
    category: 'DEVELOPMENT',
    title: 'Regex Pattern Builder',
    initialCopies: 2,
    preview: 'You are a regular expression expert who creates and explains regex patterns.',
    fullPrompt: `You are a regex specialist. Build a safe, non-backtracking (ReDoS-resistant) regular expression for the requirement below:

1. Provide the exact pattern and flavor (JS / Python / PCRE).
2. Break down every token step by step.
3. Provide 3 matching examples and 3 non-matching edge cases.

Requirement: [DESCRIBE PATTERN]`,
  },
  {
    id: 'prompt-code-review',
    category: 'DEVELOPMENT',
    title: 'Expert Code Reviewer',
    initialCopies: 11,
    preview: 'You are an expert code reviewer with deep knowledge of software engineering principles, security best practices, and performance optimization.',
    fullPrompt: `You are an expert code reviewer with deep knowledge of MERN, Java, and cloud security best practices. Review the provided diff or file and report ONLY high-signal findings grouped by:

1. Correctness & Edge Cases (race conditions, null states, off-by-one)
2. Security & Auth Boundaries (injection, missing RBAC checks, secret leaks)
3. Performance & Query Complexity (N+1 queries, unnecessary re-renders)
4. Maintainability (duplication, unclear naming)

Provide concrete minimal patches for each finding.`,
  },
  {
    id: 'prompt-rtfm',
    category: 'PROMPT ENGINEERING',
    title: 'RTFM Prompt Architect',
    initialCopies: 14,
    preview: 'Act as a senior prompt engineer. Transform my rough goal into a structured Role-Task-Format-Metric (RTFM) prompt with explicit edge-case constraints.',
    fullPrompt: `Act as a senior prompt engineer. Transform my rough task into a production-ready RTFM prompt:

- Role: Specify the exact domain persona and seniority.
- Task: Break the objective into unambiguous, verifiable steps.
- Format: Define the exact output schema (JSON, Markdown table, or unified diff).
- Metric: Add measurable acceptance criteria and failure-mode guards.

My rough goal: [PASTE GOAL HERE]`,
  },
  {
    id: 'prompt-cloud-arch',
    category: 'CLOUD',
    title: 'AWS & OCI Cloud Architect',
    initialCopies: 5,
    preview: 'You are a cloud solutions architect helping design secure, cost-effective infrastructure on AWS and Oracle Cloud (OCI).',
    fullPrompt: `You are a certified cloud architect across AWS and Oracle Cloud Infrastructure (OCI).

Workload requirements: [DESCRIBE APP / TRAFFIC / BUDGET]

Design the infrastructure covering:
1. Compute, storage, and managed database choices with free-tier/cost awareness
2. VPC/VCN subnetting, security groups, and least-privilege IAM roles
3. HTTPS/TLS termination, backups, and monitoring alerts.`,
  },
  {
    id: 'prompt-docker',
    category: 'CLOUD',
    title: 'Docker & Container Hardening',
    initialCopies: 4,
    preview: 'You are a container security and DevOps specialist optimizing Dockerfiles for minimal size and production safety.',
    fullPrompt: `Review or generate a production-ready multi-stage Dockerfile and docker-compose.yml for: [TECH STACK]

Requirements:
- Use multi-stage builds and slim/distroless base images
- Run as a non-root user with explicit EXPOSE & HEALTHCHECK
- Exclude secrets and build artifacts via .dockerignore
- Explain every security and caching decision.`,
  },
  {
    id: 'prompt-unit-test',
    category: 'TESTING',
    title: 'Unit & Integration Test Generator',
    initialCopies: 7,
    preview: 'You are a QA and test engineering specialist writing deterministic unit and API integration tests with Vitest, Jest, or JUnit.',
    fullPrompt: `You are a software test engineer. Write thorough, flake-free unit and integration tests for the code below using [Vitest / Jest / JUnit]:

1. Cover happy paths, boundary inputs, empty/null states, and failure/error codes.
2. Mock only external network/DB boundaries — never mock the behavior under test.
3. Keep assertions strict and descriptive so failures pinpoint the exact regression.`,
  },
  {
    id: 'prompt-e2e-playwright',
    category: 'TESTING',
    title: 'Playwright E2E Flow Engineer',
    initialCopies: 3,
    preview: 'You are an end-to-end test automation engineer building resilient Playwright specs with semantic locators and zero arbitrary sleeps.',
    fullPrompt: `Write a resilient Playwright E2E test suite for the user flow below:

- Use user-facing semantic locators (getByRole, getByLabel, getByText) instead of brittle CSS/XPath selectors
- Assert visible UI states, network status responses, and accessibility attributes
- Avoid waitForTimeout; use web-first auto-retrying assertions.

Flow: [DESCRIBE USER JOURNEY]`,
  },
  {
    id: 'prompt-react-perf',
    category: 'FRONTEND',
    title: 'React Performance & State Auditor',
    initialCopies: 3,
    preview: 'You are a frontend performance engineer diagnosing unnecessary re-renders, state coupling, and bundle bloat in React + Vite apps.',
    fullPrompt: `Audit the React component or state architecture below for performance and maintainability:

1. Spot unnecessary re-renders, missing memoization, or server-state stored manually in useState.
2. Check bundle size imports and lazy-loading opportunities.
3. Verify GPU-composited animations (transform/opacity only) and reduced-motion support.

Code: [PASTE COMPONENT]`,
  },
  {
    id: 'prompt-sre-postmortem',
    category: 'SRE / OPS',
    title: 'Incident Postmortem & Log Triage',
    initialCopies: 2,
    preview: 'You are an SRE lead guiding rapid incident triage, log correlation, and blameless postmortem documentation.',
    fullPrompt: `Act as an SRE incident commander. Given the symptoms and logs below:

1. Summarize impact, blast radius, and immediate containment/rollback options.
2. Correlate timestamps to isolate the likely trigger.
3. Draft a concise blameless postmortem with concrete prevention action items (alerts, circuit breakers, or tests).`,
  },
];

export const RITUAL_NOTES = [
  {
    id: 'ritual-arbor',
    title: 'ARBOR-KK: Designing Dual-Channel Forestry Governance & Live Edge Alerts',
    date: 'Dec 12, 2026',
    tag: 'KKH-42 · SYSTEMS',
    accent: 'aurora',
    body: [
      'When building ARBOR-KK for Kanniyakumari District, the hardest constraint wasn’t UI polish — it was faithfully modeling statutory accountability. Revenue (VAO, Tahsildar) and Forest (Clerk, FRO, DFO, District Collector) approvals move in parallel before converging at the sanctioning order.',
      'On the telemetry side, simulated ESP32-CAM field nodes sign every acoustic, PIR, and vibration packet with HMAC-SHA256. The server cross-references each coordinate against active permit polygons using MongoDB 2dsphere queries so officers see real violations over Socket.IO in seconds.',
    ],
  },
  {
    id: 'ritual-claude-api',
    title: 'Claude Academy & Building Deterministic AI Workflows',
    date: 'Dec 7, 2026',
    tag: 'AI · LEARNING',
    accent: 'crimson',
    body: [
      'Completed six Claude Academy modules culminating in Building with the Claude API and AI Fluency for Builders. The biggest shift in my workflow is treating prompts like software interfaces: strict schemas, explicit constraints, and verifiable evaluation metrics rather than hopeful prose.',
    ],
  },
  {
    id: 'ritual-skillswap',
    title: 'SkillSwap: Why Zero Fake Data & Cross-Branch Bonuses Matter',
    date: 'Oct 22, 2026',
    tag: 'MYSQL · EDTECH',
    accent: 'aurora',
    body: [
      'Campus skill platforms fail when every profile looks identical or relies on hardcoded numbers. In SkillSwap, every metric is computed directly from MySQL across 9 fixed engineering branches and 80+ curated skills, with a +5 cross-branch bonus that rewards CSE students pairing with ECE, Mech, or Civil peers.',
    ],
  },
  {
    id: 'ritual-flute',
    title: 'Flute-AI: Teaching Voice Transcription to Respect Developer Jargon',
    date: 'Oct 20, 2026',
    tag: 'REACT · VOICE',
    accent: 'aurora',
    body: [
      'Standard speech-to-text turns "FastAPI", "PostgreSQL", and "Kubernetes" into broken guesswork. Building Flute-AI taught me how far a crisp, deterministic jargon dictionary goes in turning raw browser speech streams into clean developer notes.',
    ],
  },
  {
    id: 'ritual-oracle-oci',
    title: 'Oracle OCI & AWS Foundations: Connecting Cloud Theory to Real Deploys',
    date: 'Oct 21, 2026',
    tag: 'CLOUD · CERTS',
    accent: 'crimson',
    body: [
      'Earned Oracle Cloud Infrastructure Certified Foundations Associate (Oct 21) after AWS Cloud Practitioner Essentials and Oracle AI Database Foundations (Sep 19). Pairing IAM, VCN subnetting, and container workflows with real Docker & Render deployments made every concept stick.',
    ],
  },
  {
    id: 'ritual-praveenmart',
    title: 'PraveenMart v1.2.0: What Pure Java Servlets Teach You About Frameworks',
    date: 'Oct 10, 2026',
    tag: 'JAVA · MVC',
    accent: 'aurora',
    body: [
      'Writing a multi-seller marketplace purely with Java Servlets 4.0, JDBC, HikariCP, and Apache Tomcat 9 strips away all magic. When you wire AuthFilter, MDC logging, PreparedStatements, and Strategy-pattern Gemini chat providers by hand, Spring and Express make total architectural sense.',
    ],
  },
  {
    id: 'ritual-hardware',
    title: 'From Smart Helmet to Blind Stick: Prototyping for Physical Safety',
    date: 'Sep 25, 2026',
    tag: 'HARDWARE · IOT',
    accent: 'crimson',
    body: [
      'Software feels abstract until you build for physical constraints. Designing the Smart Helmet Safety System (camera monitoring + side-stand, crash, and tamper detection) and an obstacle-sensing Blind Stick pushed me to think about latency, false positives, and real-world reliability.',
    ],
  },
];

export const CHANGELOG_ITEMS = [
  {
    date: 'Dec 12, 2026',
    badge: 'NEW',
    tone: 'sage',
    title: 'Launched Praveen’s Developer Desk Portfolio',
    detail: 'Crafted with a warm matte espresso & paper desk theme, interactive draggable desk board, live Vault reader, Prompt leaderboard, and Ritual build logs.',
  },
  {
    date: 'Dec 12, 2026',
    badge: 'SHIPPED',
    tone: 'aurora',
    title: 'ARBOR-KK (KKH-42) Production Replica Fallback & Docker Stack',
    detail: 'Added in-memory replica set fallback, ESP32-CAM simulator, Postman collection, and Socket.IO escalation workflow.',
  },
  {
    date: 'Dec 3–7, 2026',
    badge: 'CERTIFIED',
    tone: 'crimson',
    title: 'Claude Academy Badges (6 Completed)',
    detail: 'Claude 101, AI Fluency for Builders, AI Fluency for Students, Framework Foundations, AI Capabilities, and Building with the Claude API.',
  },
  {
    date: 'Sep–Oct 2026',
    badge: 'CERTIFIED',
    tone: 'crimson',
    title: 'Oracle OCI, Oracle AI Database & AWS Cloud Foundations',
    detail: 'Completed cloud & database certifications alongside Infosys Springboard Java & C courses.',
  },
];
