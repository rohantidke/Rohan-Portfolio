// Centralized Skills Configuration extracted 100% from Rohan's Latest Attached Resume
// Prioritized visually for Backend Developer / Software Developer roles while preserving all skills.
export const backendCoreSkills = [
  { name: 'Java / Spring Boot 3', note: 'Primary Language · Spring MVC, REST APIs & Microservices', tag: 'Backend' },
  { name: 'Spring Security (JWT)', note: 'Stateless RBAC Across 32 Protected Endpoints', tag: 'Security' },
  { name: 'MySQL / PostgreSQL', note: 'JPA/Hibernate, MongoDB, Redis & Composite Indexing', tag: 'Databases' },
  { name: 'JUnit 5 / Mockito / k6', note: 'JaCoCo (85% Coverage), Load Testing & Postman', tag: 'Testing' },
  { name: 'Docker / Azure DevOps', note: 'Kubernetes, Jenkins, CI/CD, AWS & Linux/Unix', tag: 'DevOps' },
  { name: 'Node.js / Express.js', note: 'FastAPI, REST Services & SSE Streaming', tag: 'APIs' },
  { name: 'React / Next.js / Angular', note: 'TypeScript, JavaScript, HTML5, CSS3 & Vite', tag: 'Frontend' }
];

export const skillCategories = [
  {
    id: 'backend-development',
    category: 'Backend Development',
    icon: '⚙️',
    badge: 'Primary Focus',
    badgeColor: 'border-indigo-500/30 text-indigo-300 bg-indigo-500/10',
    description: 'Server-side frameworks, RESTful APIs, microservices, and stateless JWT security.',
    skills: [
      { name: 'Java (Primary)', note: 'Java 21 · Layered Backend Architecture', priority: true },
      { name: 'Spring Boot 3', note: '37 REST Endpoints & Microservices Platforms', priority: true },
      { name: 'Spring MVC', note: 'Controller–Service–Repository Pipelines', priority: true },
      { name: 'Spring Security (JWT)', note: 'Stateless RBAC Across 32 Protected Endpoints', priority: true },
      { name: 'REST APIs', note: 'OpenAPI/Swagger Contracts & Error Standards', priority: true },
      { name: 'Microservices', note: '5-Service & 3-Service Distributed Systems', priority: true },
      { name: 'FastAPI', note: 'OCR Fraud Engine & SSE RAG Streaming Service', priority: false },
      { name: 'Node.js', note: 'JavaScript Runtime for Server-Side Services', priority: false },
      { name: 'Express.js', note: 'Lightweight Node.js Web & API Framework', priority: false }
    ]
  },
  {
    id: 'languages-databases',
    category: 'Languages & Databases',
    icon: '🗄️',
    badge: 'Data Layer',
    badgeColor: 'border-emerald-500/30 text-emerald-300 bg-emerald-500/10',
    description: 'Additional programming languages, relational & NoSQL databases, and ORM persistence.',
    skills: [
      { name: 'Python', note: 'FastAPI, OCR, OpenCV & RAG Pipelines', priority: false },
      { name: 'C++', note: 'Data Structures & Problem Solving', priority: false },
      { name: 'SQL', note: 'Composite Indexes & 100k-Row Query Tuning', priority: true },
      { name: 'MySQL', note: 'Multi-Tenant Schemas & Transactional Storage', priority: true },
      { name: 'PostgreSQL', note: 'Cross-DB Enum Mapping & Cloud Persistence', priority: true },
      { name: 'MongoDB', note: 'High-Volume Audit Log Streaming', priority: false },
      { name: 'Redis', note: 'In-Memory Caching & Performance Layer', priority: false },
      { name: 'JPA/Hibernate', note: 'AttributeConverters, Pageable & Spring Data', priority: true }
    ]
  },
  {
    id: 'testing-debugging',
    category: 'Testing & Debugging',
    icon: '🧪',
    badge: 'Quality & Perf',
    badgeColor: 'border-blue-500/30 text-blue-300 bg-blue-500/10',
    description: 'Automated unit testing, coverage measurement, API validation, and k6 load testing.',
    skills: [
      { name: 'JUnit 5', note: 'Service-Layer Unit Test Suites', priority: true },
      { name: 'Mockito', note: 'Mocking Dependencies in Spring Boot Tests', priority: true },
      { name: 'JaCoCo', note: '85% Service-Layer Test Coverage Verified', priority: true },
      { name: 'k6 (load testing)', note: '121 req/sec, p95 <633 ms, 50 VUs, 0% Errors', priority: true },
      { name: 'Postman', note: 'Validated 30+ REST Endpoints & Edge Cases', priority: false },
      { name: 'Unit Testing', note: 'Isolated Business-Logic Verification', priority: false },
      { name: 'Debugging & Troubleshooting', note: 'Query, Enum Mapping & Auth Edge-Case Fixes', priority: false }
    ]
  },
  {
    id: 'domain-core-concepts',
    category: 'Domain & Core Concepts',
    icon: '🧠',
    badge: 'Fundamentals',
    badgeColor: 'border-rose-500/30 text-rose-300 bg-rose-500/10',
    description: 'Core computer science foundations and domain knowledge listed on the resume.',
    skills: [
      { name: 'Data Structures & Algorithms', note: '200+ LeetCode Problems Solved', priority: true },
      { name: 'OOP', note: 'Clean Modular & Layered Design', priority: true },
      { name: 'Computer Networks', note: 'HTTP, REST, Stateless Security & Networking', priority: false },
      { name: 'Financial Services Knowledge', note: 'Domain Understanding Listed on Resume', priority: false }
    ]
  },
  {
    id: 'devops-cloud',
    category: 'DevOps & Cloud',
    icon: '☁️',
    badge: 'Infrastructure',
    badgeColor: 'border-amber-500/30 text-amber-300 bg-amber-500/10',
    description: 'Containerization, CI/CD pipelines, cloud platforms, and Unix/Linux environments.',
    skills: [
      { name: 'Docker', note: 'Multi-Stage Dockerfiles & 3-Container Compose', priority: true },
      { name: 'Azure DevOps', note: 'DevOps Workflows & Pipeline Tooling', priority: false },
      { name: 'Container Technologies', note: 'Reproducible MySQL, Spring Boot & Nginx Stacks', priority: false },
      { name: 'Kubernetes', note: 'Container Orchestration Fundamentals', priority: false },
      { name: 'Jenkins', note: 'Automated Build & Pipeline Servers', priority: false },
      { name: 'CI/CD', note: 'Render, Supabase & Vercel Deployments', priority: false },
      { name: 'AWS (EC2, S3, VPC, IAM)', note: 'Cloud Computing Workshop (Tech Bodhi, Pune)', priority: false },
      { name: 'Linux/Unix', note: 'CLI Operations & Server Environments', priority: false }
    ]
  },
  {
    id: 'version-control-collaboration',
    category: 'Version Control & Collaboration',
    icon: '🤝',
    badge: 'Engineering Ops',
    badgeColor: 'border-teal-500/30 text-teal-300 bg-teal-500/10',
    description: 'Collaborative workflows, API documentation, peer review, and agile delivery practices.',
    skills: [
      { name: 'Git', note: 'Structured Branching & History Hygiene', priority: true },
      { name: 'GitHub', note: 'Pull Requests & Collaborative Repositories', priority: true },
      { name: 'Code Review', note: 'Peer Review & Quality Standards', priority: false },
      { name: 'Technical Documentation', note: 'Clear Architecture & API Docs', priority: false },
      { name: 'Swagger/OpenAPI', note: 'Contract Documentation for 32+ Endpoints', priority: true },
      { name: 'Agile/Scrum', note: 'Iterative Delivery & Team Workflows', priority: false }
    ]
  },
  {
    id: 'core-technologies',
    category: 'Core Technologies',
    icon: '🌐',
    badge: 'Web Core',
    badgeColor: 'border-sky-500/30 text-sky-300 bg-sky-500/10',
    description: 'Foundational web technologies supporting end-to-end software development.',
    skills: [
      { name: 'JavaScript', note: 'Frontend & Node.js Application Development', priority: false },
      { name: 'HTML5', note: 'Semantic Markup & Accessible Page Structure', priority: false },
      { name: 'CSS3', note: 'Responsive Styling & Modern Layouts', priority: false }
    ]
  },
  {
    id: 'frontend-frameworks',
    category: 'Frontend Frameworks',
    icon: '💻',
    badge: 'Client UI',
    badgeColor: 'border-cyan-500/30 text-cyan-300 bg-cyan-500/10',
    description: 'Modern component-based frontend frameworks, TypeScript, and fast build tooling.',
    skills: [
      { name: 'React', note: 'React 19 · 26 Pages Built During Internship', priority: false },
      { name: 'Next.js', note: 'RAG Chat Platform Client Frontend', priority: false },
      { name: 'Angular', note: 'Structured Frontend Application Framework', priority: false },
      { name: 'TypeScript', note: 'Credential Validator & Type-Safe UI', priority: false },
      { name: 'Vite', note: 'Fast Development & Production Build Tooling', priority: false }
    ]
  },
  {
    id: 'ai-assisted-development',
    category: 'AI-Assisted Development',
    icon: '🤖',
    badge: 'Modern Workflow',
    badgeColor: 'border-purple-500/30 text-purple-300 bg-purple-500/10',
    description: 'Pragmatic AI coding assistants paired with disciplined source-code verification.',
    skills: [
      { name: 'GitHub Copilot', note: 'Accelerated Code Authoring & Boilerplate', priority: false },
      { name: 'Cursor', note: 'AI-Native Editor for Software Iteration', priority: false },
      { name: 'Claude Code', note: 'Agentic Refactoring & Codebase Analysis', priority: false },
      { name: 'AI-assisted debugging', note: 'Faster Root-Cause Investigation', priority: false },
      { name: 'Validating AI suggestions against source code', note: 'Manual Verification & Correctness Checks', priority: true }
    ]
  },
  {
    id: 'projects-applied-tech',
    category: 'Applied Project Technologies',
    icon: '🛠️',
    badge: 'Projects',
    badgeColor: 'border-sky-500/30 text-sky-300 bg-sky-500/10',
    description: 'Specialized technologies applied directly in Credential Validator, RAG Chat, and Internship systems.',
    skills: [
      { name: 'Solidity & Ethereum/Hardhat', note: 'Merkle-Root Proofs for Credential Verification', priority: false },
      { name: 'Tesseract OCR & OpenCV', note: '7-Layer Document Fraud Detection Engine', priority: false },
      { name: 'SHA-256 & ZXing QR', note: 'Hashing & Automated Batch Verification', priority: false },
      { name: 'LangChain, ChromaDB & FAISS', note: 'RAG Retrieval (83.3% Recall@5, 0.83 MRR, 76 ms)', priority: false },
      { name: 'Spring Cache & Pageable', note: '96% Faster Queries & 110% Throughput Gain', priority: false },
      { name: 'SSE Streaming & Nginx', note: 'Real-Time AI Responses & Reverse Proxy Stack', priority: false }
    ]
  }
];
