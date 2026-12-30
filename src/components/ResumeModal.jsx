import React, { useState } from 'react';

export default function ResumeModal({ isOpen, onClose }) {
  const [viewMode, setViewMode] = useState('pdf'); // 'pdf' or 'doc'

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-2 sm:p-4 bg-[#000000]/80 backdrop-blur-md">
      <div className="w-full max-w-5xl max-h-[96vh] rounded-2xl bg-[#080808] border border-[#262626] shadow-2xl flex flex-col overflow-hidden">
        
        {/* Modal Top Bar */}
        <div className="bg-[#101010] px-4 py-3 border-b border-[#262626] flex items-center justify-between shrink-0 flex-wrap gap-2">
          <div className="flex items-center gap-2">
            <span onClick={onClose} className="h-3 w-3 rounded-full bg-red-500/80 hover:bg-red-500 cursor-pointer" title="Close"></span>
            <span className="h-3 w-3 rounded-full bg-amber-500/80"></span>
            <span className="h-3 w-3 rounded-full bg-emerald-500/80"></span>
            <span className="font-mono text-xs sm:text-sm font-bold text-[#FFFFFF] ml-2">📄 Rohan_Tidke_Resume.pdf</span>
          </div>

          {/* View Mode Toggle */}
          <div className="flex items-center gap-1 rounded-full border border-[#262626] bg-[#000000] p-1 font-mono text-xs">
            <button
              onClick={() => setViewMode('pdf')}
              className={`px-3 py-1 rounded-full transition-colors font-medium cursor-pointer ${
                viewMode === 'pdf' ? 'bg-[#3B82F6] text-[#FFFFFF]' : 'text-[#A1A1AA] hover:text-[#FFFFFF]'
              }`}
            >
              📄 PDF Embed
            </button>
            <button
              onClick={() => setViewMode('doc')}
              className={`px-3 py-1 rounded-full transition-colors font-medium cursor-pointer ${
                viewMode === 'doc' ? 'bg-[#3B82F6] text-[#FFFFFF]' : 'text-[#A1A1AA] hover:text-[#FFFFFF]'
              }`}
            >
              📝 Document View
            </button>
          </div>

          <div className="flex items-center gap-2">
            <a 
              href="/Rohan_Tidke_Resume.pdf?v=20261230b" 
              target="_blank" 
              rel="noopener noreferrer"
              className="rounded-full border border-[#262626] bg-[#000000] px-4 py-1.5 text-xs text-[#D4D4D8] hover:text-[#FFFFFF] hover:border-[#3F3F46] font-mono transition-colors font-medium cursor-pointer inline-flex items-center gap-1.5"
            >
              ↗ Open Full PDF
            </a>
            <a 
              href="/Rohan_Tidke_Resume.pdf" 
              download="Rohan_Tidke_Resume.pdf"
              className="rounded-full bg-[#3B82F6] px-4 py-1.5 text-xs text-[#FFFFFF] hover:bg-[#60A5FA] font-mono transition-colors font-medium cursor-pointer inline-flex items-center gap-1.5 shadow-sm"
            >
              ⬇ Download Original PDF
            </a>
            <button onClick={onClose} className="text-[#A1A1AA] hover:text-[#FFFFFF] text-lg ml-2 cursor-pointer font-bold">✕</button>
          </div>
        </div>

        {/* MODAL CONTENT */}
        {viewMode === 'pdf' ? (
          /* EXACT ORIGINAL PDF EMBED VIEWER */
          <div className="flex-1 overflow-hidden p-2 sm:p-4 bg-[#000000] flex justify-center items-center">
            <object
              data="/Rohan_Tidke_Resume.pdf?v=20261230b#toolbar=1"
              type="application/pdf"
              className="w-full h-[82vh] rounded-xl border border-[#262626] shadow-2xl bg-white"
            >
              <iframe 
                src="/Rohan_Tidke_Resume.pdf?v=20261230b#toolbar=1" 
                title="Rohan Tidke Resume PDF"
                className="w-full h-[82vh] rounded-xl border border-[#262626] shadow-2xl bg-white"
              >
                <div className="p-8 text-center text-[#D4D4D8] space-y-4">
                  <p>Your browser does not support inline PDF viewing.</p>
                  <a 
                    href="/Rohan_Tidke_Resume.pdf?v=20261230b" 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="inline-block bg-[#3B82F6] text-[#FFFFFF] font-bold px-4 py-2 rounded-lg hover:bg-[#60A5FA] transition-colors"
                  >
                    Open PDF in New Tab
                  </a>
                </div>
              </iframe>
            </object>
          </div>
        ) : (
          /* EXACT PIXEL-PERFECT HIGH-FIDELITY DOCUMENT VIEW */
          <div className="flex-1 overflow-y-auto p-3 sm:p-6 bg-[#000000] flex justify-center items-start">
            <div 
              style={{ 
                backgroundColor: '#ffffff', 
                color: '#000000',
                fontFamily: '"Computer Modern", "Times New Roman", Georgia, serif'
              }}
              className="w-full max-w-[800px] p-6 sm:p-10 shadow-2xl text-[11px] sm:text-[11.5px] leading-relaxed select-text text-black my-auto space-y-3 border border-slate-300 rounded-sm"
            >
              {/* Header */}
              <div className="text-center space-y-0.5">
                <h1 style={{ color: '#000000' }} className="text-2xl sm:text-3xl font-bold tracking-tight">Rohan Tidke</h1>
                <p style={{ color: '#000000' }} className="text-[11px]">
                  Full Stack Developer &nbsp;|&nbsp; Pune, India &nbsp;|&nbsp; +91-8208391705 &nbsp;|&nbsp; <a href="mailto:rohantidke6086@gmail.com" style={{ color: '#000000' }} className="hover:underline">rohantidke6086@gmail.com</a>
                </p>
                <p style={{ color: '#000000' }} className="text-[11px]">
                  <a href="https://linkedin.com/in/rohan-tidke-31510a26b" target="_blank" rel="noopener noreferrer" style={{ color: '#000000' }} className="hover:underline">linkedin.com/in/rohan-tidke-31510a26b</a> &nbsp;|&nbsp; <a href="https://github.com/rohantidke" target="_blank" rel="noopener noreferrer" style={{ color: '#000000' }} className="hover:underline">github.com/rohantidke</a> &nbsp;|&nbsp; <a href="#home" onClick={onClose} style={{ color: '#000000' }} className="hover:underline">Portfolio</a>
                </p>
              </div>

              <hr className="border-t border-black my-1.5" />

              {/* Summary */}
              <div className="space-y-1">
                <h2 style={{ color: '#000000', borderColor: '#000000' }} className="font-bold text-[12.5px] border-b pb-0.5">
                  Summary
                </h2>
                <p style={{ color: '#000000' }} className="text-justify text-[11px] leading-relaxed">
                  Computer Engineering student (B.E. graduating 2027, CGPA 8.5) targeting <strong>Full Stack Developer</strong> roles, with hands-on experience building end-to-end applications using <strong>JavaScript, HTML5, CSS3, React, Node.js, Java, and Spring Boot</strong>. Delivered <strong>37 REST endpoints and 26 React pages</strong> during an internship, built <strong>microservices</strong>-based platforms, containerized with <strong>Docker</strong>, tested with <strong>JUnit 5 and Mockito</strong>, and solved <strong>200+ LeetCode problems</strong>. Comfortable with <strong>Git/GitHub, Linux, unit testing, Agile/Scrum</strong>, and <strong>AI-assisted development</strong> workflows.
                </p>
              </div>

              {/* Technical Skills */}
              <div className="space-y-1">
                <h2 style={{ color: '#000000', borderColor: '#000000' }} className="font-bold text-[12.5px] border-b pb-0.5">
                  Technical Skills
                </h2>
                <div style={{ color: '#000000' }} className="space-y-0.5 text-[11px]">
                  <p><strong>Core Technologies:</strong> JavaScript, HTML5, CSS3</p>
                  <p><strong>Frontend Frameworks:</strong> Angular, React, Next.js, TypeScript, Vite</p>
                  <p><strong>Backend Development:</strong> Java (Primary), Spring Boot 3, Spring MVC, Spring Security (JWT), REST APIs, Microservices, FastAPI, Node.js, Express.js</p>
                  <p><strong>Languages &amp; Databases:</strong> Python, C++, SQL, MySQL, PostgreSQL, MongoDB, Redis, JPA/Hibernate</p>
                  <p><strong>Testing &amp; Debugging:</strong> JUnit 5, Mockito, JaCoCo, k6 (load testing), Postman, Unit Testing, Debugging &amp; Troubleshooting</p>
                  <p><strong>Version Control &amp; Collaboration:</strong> Git, GitHub, Code Review, Technical Documentation, Swagger/OpenAPI, Agile/Scrum</p>
                  <p><strong>AI-Assisted Development:</strong> GitHub Copilot, Cursor, Claude Code, AI-assisted debugging, validating AI suggestions against source code</p>
                  <p><strong>DevOps &amp; Cloud:</strong> Azure DevOps, Docker, Container Technologies, Kubernetes, Jenkins, CI/CD, AWS (EC2, S3, VPC, IAM), Linux/Unix</p>
                  <p><strong>Domain &amp; Core Concepts:</strong> Financial Services Knowledge, Data Structures &amp; Algorithms, OOP, Computer Networks</p>
                </div>
              </div>

              {/* Experience */}
              <div className="space-y-1">
                <h2 style={{ color: '#000000', borderColor: '#000000' }} className="font-bold text-[12.5px] border-b pb-0.5">
                  Experience
                </h2>
                <div className="space-y-2 text-[11px]">
                  {/* Internship 1 */}
                  <div>
                    <div className="flex justify-between items-baseline font-bold" style={{ color: '#000000' }}>
                      <span>Java Full Stack Development Intern</span>
                      <span className="font-normal text-[10.5px]">Jan 2026 – Feb 2026</span>
                    </div>
                    <div className="flex justify-between items-baseline italic text-slate-800 text-[10.5px]">
                      <span>Shorat Innovations Pvt. Ltd., Pune</span>
                      <span>Cert. No. SI-INT2025/304</span>
                    </div>
                    <ul className="list-disc list-inside pl-2 space-y-0.5 text-[11px]" style={{ color: '#000000' }}>
                      <li>Engineered a full-stack Complaint Management System for 3 user roles, implementing <strong>37 REST endpoints</strong>, 10 Spring Boot controllers, and <strong>26 React pages</strong> across a layered controller–service–repository architecture (Java 21, JPA/Hibernate, React 19, Vite).</li>
                      <li>Architected role-based access control (<strong>RBAC</strong>) across <strong>32 protected endpoints</strong> with stateless <strong>Spring Security and JWT</strong>, enabling horizontal scalability and documenting contracts via <strong>OpenAPI/Swagger</strong>.</li>
                      <li>Cut query time from 25 ms to under 1 ms (<strong>96% reduction</strong>) on 100,000-row tables with composite indexes and <strong>Pageable</strong> pagination, and raised throughput <strong>110%</strong> (80 to 168 req/sec) on a read-heavy endpoint with Spring Cache; load-tested a Dockerized API with <strong>k6</strong> (121 req/sec, p95 under 633 ms, 50 concurrent users, 0% errors).</li>
                      <li>Reached <strong>85% service-layer test coverage</strong> (JaCoCo) by writing JUnit 5 and Mockito unit tests.</li>
                      <li>Resolved cross-database enum mapping errors between MySQL and PostgreSQL using custom JPA <strong>AttributeConverters</strong>, standardizing responses across <strong>6 exception types</strong> via a global <strong>@RestControllerAdvice</strong>.</li>
                      <li>Streamlined deployment to Render, Supabase, and Vercel by authoring multi-stage Dockerfiles and containerizing services into a reproducible <strong>3-container Docker Compose stack</strong> (MySQL, Spring Boot, Nginx/React).</li>
                    </ul>
                  </div>

                  {/* Internship 2 */}
                  <div>
                    <div className="flex justify-between items-baseline font-bold" style={{ color: '#000000' }}>
                      <span>Java Developer Intern (Industrial Training)</span>
                      <span className="font-normal text-[10.5px]">Aug 2023 – Nov 2023</span>
                    </div>
                    <p className="italic text-slate-800 text-[10.5px]">
                      Shri Software Solutions &amp; Training Center (MSME, Govt. of India) | during Diploma
                    </p>
                    <ul className="list-disc list-inside pl-2 space-y-0.5 text-[11px]" style={{ color: '#000000' }}>
                      <li>Developed core business logic for complaint lifecycles, department routing, and SLA escalations, delivering <strong>30 REST endpoints</strong> validated via Postman within a modular Spring Boot architecture.</li>
                      <li>Implemented a polyglot persistence architecture, routing relational complaint and user transactions to <strong>MySQL</strong> via JPA/Hibernate while streaming high-volume audit logs to <strong>MongoDB</strong> via Spring Data.</li>
                      <li>Resolved <strong>15+ authentication and validation edge cases</strong>, standardizing API error responses using centralized <strong>@ControllerAdvice</strong>, API documentation, and Git code reviews.</li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* Projects */}
              <div className="space-y-1">
                <h2 style={{ color: '#000000', borderColor: '#000000' }} className="font-bold text-[12.5px] border-b pb-0.5">
                  Projects
                </h2>
                <div className="space-y-2 text-[11px]">
                  <div>
                    <p className="font-bold" style={{ color: '#000000' }}>
                      Credential Validator Platform – Microservices-Based Fraud Detection
                    </p>
                    <p className="italic text-slate-800 text-[10.5px] mb-0.5">
                      Spring Boot 3, FastAPI, React, TypeScript, MySQL, Solidity
                    </p>
                    <ul className="list-disc list-inside pl-2 space-y-0.5 text-[11px]" style={{ color: '#000000' }}>
                      <li>Architected a distributed system of <strong>5 independent microservices</strong> (Spring Boot 3, FastAPI, React), integrating JWT-secured RBAC endpoints, multi-tenant MySQL schemas, ZXing QR generation, and automated PDF/ZIP batch verification.</li>
                      <li>Developed a 7-layer fraud engine using Tesseract OCR, OpenCV, SHA-256, and Merkle-root proofs on an Ethereum/Hardhat network, detecting tampered PDFs with <strong>95% accuracy</strong> across a 40-document test suite and verifying <strong>50 documents in ∼20 seconds</strong>.</li>
                    </ul>
                  </div>

                  <div>
                    <p className="font-bold" style={{ color: '#000000' }}>
                      Full-Stack RAG Chat Platform
                    </p>
                    <p className="italic text-slate-800 text-[10.5px] mb-0.5">
                      Next.js, React, Spring Boot, FastAPI, LangChain, ChromaDB, FAISS
                    </p>
                    <ul className="list-disc list-inside pl-2 space-y-0.5 text-[11px]" style={{ color: '#000000' }}>
                      <li>Architected a decoupled system across <strong>3 microservices</strong>: a Next.js frontend, a Spring Boot API gateway with JWT security and rate limiting, and a FastAPI backend with SSE-based streaming responses.</li>
                      <li>Engineered a retrieval pipeline using page-aware chunking, ChromaDB, and cross-encoder reranking, achieving <strong>83.3% Recall@5, 0.83 MRR</strong>, and a <strong>76 ms average retrieval latency</strong> on a golden evaluation set.</li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* Education */}
              <div className="space-y-1">
                <h2 style={{ color: '#000000', borderColor: '#000000' }} className="font-bold text-[12.5px] border-b pb-0.5">
                  Education
                </h2>
                <div className="space-y-1 text-[11px]">
                  <div>
                    <div className="flex justify-between items-baseline font-bold" style={{ color: '#000000' }}>
                      <span>Bharati Vidyapeeth’s College of Engineering, Lavale, Pune</span>
                      <span className="font-normal text-[10.5px]">Expected 2027</span>
                    </div>
                    <p className="italic text-slate-800 text-[10.5px]">
                      Bachelor of Engineering in Computer Engineering | <strong>CGPA: 8.5</strong>
                    </p>
                  </div>

                  <div>
                    <div className="flex justify-between items-baseline" style={{ color: '#000000' }}>
                      <span>Diploma in Computer Engineering, Yogeshwari Polytechnic, Ambajogai – <strong>88.46%</strong></span>
                      <span className="text-[10.5px]">2021 – 2024</span>
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between items-baseline" style={{ color: '#000000' }}>
                      <span>SSC, Shri Yogeshwari Nutan Vidyalaya, Ambajogai – <strong>95.60%</strong></span>
                      <span className="text-[10.5px]">2021</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Certifications & Training */}
              <div className="space-y-1">
                <h2 style={{ color: '#000000', borderColor: '#000000' }} className="font-bold text-[12.5px] border-b pb-0.5">
                  Certifications &amp; Training
                </h2>
                <ul style={{ color: '#000000' }} className="list-disc list-inside space-y-0.5 text-[11px]">
                  <li><strong>AWS Cloud Computing Workshop (EC2, S3, VPC, IAM)</strong> – Tech Bodhi, Pune (Oct 2024)</li>
                  <li><strong>Advanced Java Programming</strong> – Shri Software Solutions &amp; Training Center (Aug–Nov 2023)</li>
                  <li><strong>AI Applications Workflow using MATLAB</strong> – BVCOE Lavale, with MathWorks (Jan–Feb 2025)</li>
                </ul>
              </div>

            </div>
          </div>
        )}

      </div>
    </div>
  );
}
