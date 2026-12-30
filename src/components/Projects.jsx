import React, { useState } from 'react';

export default function Projects({ onOpenCaseStudy }) {
  const [activeTab, setActiveTab] = useState('all');

  const projects = [
    {
      id: 'credential',
      badge: 'FEATURED PROJECT 01',
      badgeColor: 'border-[#262626] text-[#22D3EE] bg-[#171717]',
      title: 'Credential Fraud Detection Platform',
      tagline: 'Microservices-Based Digital Credential Verification & Anti-Tampering Engine',
      problem: 'Educational institutions and employers struggle to verify digital credentials at scale, while fraudulent PDFs and tampered transcripts frequently evade conventional checksum or manual verification.',
      solution: 'Architected a distributed microservices platform combining Spring Boot 3 REST APIs, a FastAPI computer vision service, and SHA-256 cryptographic hashing with blockchain Merkle proofs to deliver end-to-end credential integrity verification.',
      techStack: [
        'Spring Boot 3',
        'FastAPI',
        'React',
        'MySQL',
        'JWT',
        'OCR (Tesseract)',
        'SHA-256',
        'Blockchain Merkle Proofs'
      ],
      keyFeatures: [
        'Role-Based Authentication & Authorization (RBAC): Secured API endpoints with stateless JWT tokens separating student, issuer, and auditor privileges.',
        'REST APIs Secured with JWT: Decoupled client requests through modular controllers with request validation and standardized JSON error responses.',
        'Multi-Tenant Data Management: Designed isolated relational schemas in MySQL for multi-institution credential management.',
        'Document Extraction & Verification Workflows: Automated OCR text extraction, QR payload parsing, and batch PDF/ZIP processing pipeline.',
        'Hash-Based Integrity Checks: Computed SHA-256 digests and Merkle-tree root proofs to flag modified bytes and pixel-level tampering.'
      ],
      contribution: 'Engineered the core Spring Boot 3 REST backend, designed the relational database schemas with JPA/Hibernate, built JWT authentication filters, and integrated the FastAPI OCR microservice.',
      architectureSnippet: 'Client (React) → Spring Boot Gateway (JWT Filter) → FastAPI OCR Engine → MySQL DB & Merkle Verifier',
      githubUrl: 'https://github.com/rohantidke',
      liveDemoUrl: null,
      stats: [
        { label: 'Detection Accuracy', value: '95%' },
        { label: 'Architecture', value: 'Microservices' },
        { label: 'Throughput', value: '50 Docs / 20s' }
      ]
    },
    {
      id: 'forensics',
      badge: 'FEATURED PROJECT 02',
      badgeColor: 'border-[#262626] text-[#3B82F6] bg-[#171717]',
      title: 'Digital Image Forensics Tool (VeriPix)',
      tagline: 'Cryptographic Image Integrity, EXIF Auditing & Manipulation Analysis Suite',
      problem: 'Image manipulation (splicing, clone-stamping, metadata scrubbing) undermines digital evidence integrity in academic, investigative, and compliance contexts.',
      solution: 'Engineered a specialized forensics suite performing passive digital forensics across file integrity hashes, compression discrepancies, metadata anomalies, and frequency transforms.',
      techStack: [
        'FastAPI',
        'Python 3.10+',
        'OpenCV',
        'SQLite',
        'ReportLab (PDF)',
        'SHA-256 / MD5',
        'NumPy'
      ],
      keyFeatures: [
        'Metadata Extraction: Audited EXIF headers, camera model, software tags (flagging Photoshop/Canva/GIMP edits), and reverse GPS coordinates.',
        'Cryptographic Hash Calculation: Bit-level integrity verification using MD5 and SHA-256 to ensure chain-of-custody immutability.',
        'Error Level Analysis (ELA): Identified spliced regions by analyzing compression rate differentials and re-quantization artifacts.',
        'Copy-Move Clone Detection & FFT: Highlighted cloned image patches using feature clustering and computed 2D Fourier magnitude spectrums.',
        'Forensic Analysis Reports: Automated generation of court-admissible PDF evidence reports containing diagnostic heatmaps and tamper verdicts.'
      ],
      contribution: 'Implemented the FastAPI backend endpoints, engineered the ELA re-saving analysis algorithm, integrated SQLite evidence persistence, and built automated PDF report compilation.',
      architectureSnippet: 'FastAPI REST Ingress → OpenCV & NumPy Forensics Pipeline (ELA, FFT, Hashing) → SQLite Evidence Store → PDF Generator',
      githubUrl: 'https://github.com/rohantidke',
      liveDemoUrl: null,
      stats: [
        { label: 'Forensic Modules', value: '10 Techniques' },
        { label: 'Integrity Hashes', value: 'SHA-256 / MD5' },
        { label: 'Output', value: 'PDF Audit Reports' }
      ]
    },
    {
      id: 'complaint',
      badge: 'ADDITIONAL PROJECT 03',
      badgeColor: 'border-[#262626] text-[#22D3EE] bg-[#171717]',
      title: 'Full-Stack Complaint Management System',
      tagline: 'Multi-Role Grievance Lifecycle Tracking System with Stateless JWT, Caching, Testing & Docker',
      problem: 'Large organizations require robust, auditable grievance tracking systems that enforce strict role separation between citizens, department officers, and executive admins without session or database query bottlenecks.',
      solution: 'Developed an end-to-end full-stack platform with 37 REST endpoints, 10 Spring Boot controllers, and 26 React pages—tuned with composite indexing, Spring Cache, k6 load testing, JaCoCo unit tests, and a 3-container Docker Compose stack.',
      techStack: [
        'Java 21',
        'Spring Boot 3',
        'Spring Security (JWT)',
        'JPA / Hibernate',
        'MySQL / PostgreSQL',
        'React 19 / Vite',
        'JUnit 5 / Mockito / JaCoCo',
        'k6',
        'Docker Compose',
        'OpenAPI / Swagger'
      ],
      keyFeatures: [
        '37 REST Endpoints & 26 React Pages: Layered controller–service–repository architecture supporting 3 user roles across 10 Spring Boot controllers.',
        'Stateless RBAC Security: Configured 32 protected endpoints with stateless Spring Security and JWT, documented via OpenAPI/Swagger.',
        'Performance & Load Testing: Cut query time from 25 ms to under 1 ms (96% reduction) on 100k-row tables with composite indexes & Pageable; raised throughput 110% (80 to 168 req/sec) with Spring Cache; k6 load test achieved 121 req/sec, p95 <633 ms, 50 VUs, 0% errors.',
        'Testing & Reliability: Reached 85% service-layer test coverage (JaCoCo) with JUnit 5 and Mockito; fixed MySQL/PostgreSQL enum mapping via custom JPA AttributeConverters and standardized 6 exception types via @RestControllerAdvice.',
        'Containerized Deployment: Multi-stage Dockerfiles and reproducible 3-container Docker Compose stack (MySQL, Spring Boot, Nginx/React) deployed to Render, Supabase, and Vercel.'
      ],
      contribution: 'Built the full-stack application, authored 37 REST endpoints and 26 React pages, optimized SQL queries and caching, wrote JUnit 5/Mockito tests, ran k6 load tests, and containerized deployments.',
      architectureSnippet: 'React 19 (Nginx) → Spring Security JWT + Cache → 10 Spring Boot Controllers → JPA/Hibernate → MySQL / PostgreSQL',
      githubUrl: 'https://github.com/rohantidke',
      liveDemoUrl: null,
      stats: [
        { label: 'Query Speedup', value: '96% Faster' },
        { label: 'JaCoCo Coverage', value: '85%' },
        { label: 'REST Endpoints', value: '37 + 26 Pages' }
      ]
    },
    {
      id: 'rag',
      badge: 'ADDITIONAL PROJECT 04',
      badgeColor: 'border-[#262626] text-[#3B82F6] bg-[#171717]',
      title: 'Full-Stack RAG Chat Platform',
      tagline: 'Retrieval-Augmented Generation & Distributed AI Semantic Search Platform',
      problem: 'General-purpose LLMs hallucinate when queried on domain-specific private manuals and lack verifiable citations.',
      solution: 'Architected a decoupled 3-microservice platform with page-aware chunking, ChromaDB/FAISS vector retrieval, and cross-encoder reranking with SSE-based streaming responses.',
      techStack: [
        'Next.js',
        'React',
        'Spring Boot',
        'FastAPI',
        'LangChain',
        'ChromaDB',
        'FAISS'
      ],
      keyFeatures: [
        'Decoupled 3-Microservice Architecture: Next.js frontend, Spring Boot API gateway with JWT security and rate limiting, and FastAPI backend with SSE streaming.',
        'Page-Aware Semantic Chunking: Segmented multi-page PDF documents into overlapping chunks with source citation tracking.',
        'Vector Search & Reranking: ChromaDB and FAISS retrieval combined with cross-encoder reranking achieving 83.3% Recall@5 and 0.83 MRR.',
        'Low-Latency Streaming: Achieved 76 ms average retrieval latency on a golden evaluation set with real-time Server-Sent Events (SSE).'
      ],
      contribution: 'Architected the 3-microservice pipeline including the Spring Boot API gateway, FastAPI RAG service, vector indexing workflows, and cross-encoder reranking.',
      architectureSnippet: 'Next.js / React UI → Spring Boot API Gateway (JWT & Rate Limit) → FastAPI Engine (ChromaDB/FAISS) → SSE Stream',
      githubUrl: 'https://github.com/rohantidke',
      liveDemoUrl: null,
      stats: [
        { label: 'Recall@5 / MRR', value: '83.3% / 0.83' },
        { label: 'Avg Retrieval', value: '76 ms' },
        { label: 'Architecture', value: '3 Microservices' }
      ]
    }
  ];

  return (
    <section id="projects" className="relative px-5 py-14 md:px-8 md:py-20 border-t border-[#262626] bg-[#080808]">
      <div className="mx-auto w-full max-w-6xl space-y-12">
        
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <span className="font-mono text-xs text-[#3B82F6] font-semibold uppercase tracking-widest flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-[#3B82F6]"></span>
              Verified Software Engineering Systems
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#FFFFFF] tracking-tight mt-1">Featured Projects</h2>
            <p className="mt-1 text-sm text-[#A1A1AA]">
              Distributed microservices, anti-fraud engines, digital forensics, and layered REST API architectures.
            </p>
          </div>

          <div className="flex items-center gap-2 font-mono text-xs text-[#A1A1AA]">
            <span>Built with real codebases & production standards</span>
          </div>
        </div>

        {/* Project Cards Grid */}
        <div className="space-y-8">
          {projects.map((proj) => (
            <article 
              key={proj.id} 
              className="rounded-2xl border border-[#262626] bg-[#101010] p-6 sm:p-8 space-y-6 hover:border-[#3F3F46] transition-all shadow-md"
            >
              {/* Card Top: Badges & Title */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#262626] pb-4">
                <div>
                  <div className="flex items-center gap-2.5 flex-wrap">
                    <span className={`text-[11px] font-mono font-bold px-3 py-1 rounded-full border ${proj.badgeColor}`}>
                      {proj.badge}
                    </span>
                    <span className="text-xs font-mono text-[#A1A1AA]">
                      ID: #{proj.id}
                    </span>
                  </div>
                  <h3 className="text-xl sm:text-2xl font-bold text-[#FFFFFF] mt-2">
                    {proj.title}
                  </h3>
                  <p className="text-xs sm:text-sm font-mono text-[#3B82F6] mt-0.5">
                    {proj.tagline}
                  </p>
                </div>

                {/* Quick Metrics */}
                <div className="flex items-center gap-2 sm:gap-3 shrink-0">
                  {proj.stats.map((s, sIdx) => (
                    <div key={sIdx} className="rounded-xl border border-[#262626] bg-[#171717] px-3 py-1.5 text-center">
                      <p className="text-xs sm:text-sm font-mono font-bold text-[#FFFFFF]">{s.value}</p>
                      <p className="text-[10px] text-[#A1A1AA] font-sans">{s.label}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Problem & Solution Breakdown */}
              <div className="grid gap-4 md:grid-cols-2 text-xs sm:text-sm leading-relaxed">
                <div className="rounded-xl border border-[#262626] bg-[#171717] p-4 space-y-1.5">
                  <p className="font-mono text-xs uppercase tracking-wider text-[#FFFFFF] font-semibold flex items-center gap-1.5">
                    <span>⚠️</span> The Problem
                  </p>
                  <p className="text-[#D4D4D8]">
                    {proj.problem}
                  </p>
                </div>

                <div className="rounded-xl border border-[#262626] bg-[#171717] p-4 space-y-1.5">
                  <p className="font-mono text-xs uppercase tracking-wider text-[#22D3EE] font-semibold flex items-center gap-1.5">
                    <span>💡</span> The Solution
                  </p>
                  <p className="text-[#D4D4D8]">
                    {proj.solution}
                  </p>
                </div>
              </div>

              {/* Technologies Badges */}
              <div className="space-y-2">
                <p className="font-mono text-xs text-[#A1A1AA] uppercase tracking-wider">Technology Stack:</p>
                <div className="flex flex-wrap gap-1.5">
                  {proj.techStack.map((tech, tIdx) => (
                    <span 
                      key={tIdx} 
                      className="rounded-lg border border-[#262626] bg-[#171717] px-2.5 py-1 text-xs font-mono text-[#D4D4D8]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Key Implemented Features */}
              <div className="space-y-2 pt-1">
                <p className="font-mono text-xs text-[#A1A1AA] uppercase tracking-wider">Key Implemented Features:</p>
                <ul className="space-y-2 text-xs sm:text-sm text-[#D4D4D8]">
                  {proj.keyFeatures.map((feat, fIdx) => (
                    <li key={fIdx} className="flex items-start gap-2.5">
                      <span className="text-[#3B82F6] font-bold shrink-0 mt-0.5">▹</span>
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Architecture Snippet Illustration */}
              <div className="rounded-xl border border-[#262626] bg-[#171717] p-3.5 space-y-1 font-mono text-xs">
                <p className="text-[11px] text-[#A1A1AA] uppercase tracking-wider flex items-center gap-1.5">
                  <span>📐</span> Architecture Pipeline:
                </p>
                <p className="text-[#22D3EE] text-[11px] sm:text-xs">
                  {proj.architectureSnippet}
                </p>
              </div>

              {/* Actual Contribution */}
              <div className="text-xs text-[#A1A1AA] pt-1">
                <strong className="text-[#D4D4D8] font-mono">My Contribution:</strong> {proj.contribution}
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-[#262626]">
                <div className="flex items-center gap-2">
                  <a
                    href={proj.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#262626] bg-[#171717] px-4 py-2 text-xs font-mono text-[#D4D4D8] hover:text-[#FFFFFF] hover:border-[#3F3F46] transition-colors"
                  >
                    <span>View Repository ↗</span>
                  </a>

                  {proj.liveDemoUrl && (
                    <a
                      href={proj.liveDemoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full border border-[#3B82F6]/50 bg-[#3B82F6]/10 px-4 py-2 text-xs font-mono text-[#3B82F6] hover:bg-[#3B82F6] hover:text-[#FFFFFF] transition-colors"
                    >
                      <span>Live Demo ↗</span>
                    </a>
                  )}
                </div>

                <button
                  onClick={() => onOpenCaseStudy(proj.id)}
                  type="button"
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#3B82F6]/10 border border-[#3B82F6]/50 px-5 py-2 text-xs font-mono font-bold text-[#3B82F6] hover:bg-[#3B82F6] hover:text-[#FFFFFF] transition-all cursor-pointer shadow-sm"
                >
                  <span>🔍 View Architecture & Deep Dive</span>
                  <span>→</span>
                </button>
              </div>

            </article>
          ))}
        </div>

      </div>
    </section>
  );
}
