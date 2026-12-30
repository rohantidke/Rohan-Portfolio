import React, { useState, useRef, useEffect } from 'react';

export default function TerminalCLI({ isOpen, onClose }) {
  const [history, setHistory] = useState([
    { type: 'system', text: '==================================================' },
    { type: 'system', text: '  🚀 ROHAN TIDKE DEVELOPER CLI [Version 2.0.0]' },
    { type: 'system', text: "  Type 'help' or 'ls' to view all available commands." },
    { type: 'system', text: '==================================================' },
  ]);
  const [inputVal, setInputVal] = useState('');
  const outputRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => {
        if (inputRef.current) inputRef.current.focus();
      }, 50);
    }
  }, [isOpen]);

  useEffect(() => {
    if (outputRef.current) {
      outputRef.current.scrollTop = outputRef.current.scrollHeight;
    }
  }, [history]);

  if (!isOpen) return null;

  const handleCommand = (e) => {
    e.preventDefault();
    const rawCmd = inputVal.trim();
    const cmd = rawCmd.toLowerCase();
    if (!cmd) return;

    const newLogs = [...history, { type: 'user', text: `> ${rawCmd}` }];

    switch (cmd) {
      case 'help':
      case '?':
      case 'ls':
      case 'dir':
        newLogs.push({
          type: 'output',
          text: `--------------------------------------------------
AVAILABLE CLI COMMANDS & SYSTEM DIRECTORIES:
--------------------------------------------------
  • about        - Full bio, background & summary of Rohan Tidke
  • skills       - Categorized technical skills (Languages, Backend, Cloud, DBs)
  • projects     - Detailed architecture breakdown of featured projects
  • exp          - Work experience & Java Full Stack internships
  • edu          - Academic degrees, CGPA (8.5), and college details
  • certs        - AWS Cloud Computing, Java & AI credentials
  • leetcode     - Problem-solving analytics (200+ solved) & profile
  • github       - Live GitHub telemetry, commits & repository stats
  • resume       - Resume document details & download link
  • contact      - Direct email, phone number (+91-8208391705) & socials
  • clear        - Clear terminal logs
  • sudo hire    - Recruit & accept software engineering offer!
  • exit         - Close interactive terminal window`
        });
        break;

      case 'about':
      case 'whoami':
      case 'bio':
        newLogs.push({
          type: 'output',
          text: `==================================================
ROHAN TIDKE - FULL STACK DEVELOPER
==================================================
• Status: Computer Engineering Student (B.E. graduating 2027, CGPA 8.5)
• Institution: Bharati Vidyapeeth’s College of Engineering, Lavale, Pune
• Summary:
  Targeting Full Stack Developer roles, with hands-on experience building end-to-end
  applications using JavaScript, HTML5, CSS3, React, Node.js, Java, and Spring Boot.
  Delivered 37 REST endpoints and 26 React pages during an internship, built microservices-
  based platforms, containerized with Docker, tested with JUnit 5 and Mockito, and solved
  200+ LeetCode problems. Comfortable with Git/GitHub, Linux, unit testing, Agile/Scrum,
  and AI-assisted development workflows.`
        });
        break;

      case 'skills':
      case 'stack':
      case 'tech':
        newLogs.push({
          type: 'output',
          text: `==================================================
TECHNICAL SKILLS MATRIX (FROM ATTACHED RESUME)
==================================================
[1] Core Technologies:
    • JavaScript, HTML5, CSS3

[2] Frontend Frameworks:
    • Angular, React, Next.js, TypeScript, Vite

[3] Backend Development:
    • Java (Primary), Spring Boot 3, Spring MVC, Spring Security (JWT), REST APIs,
      Microservices, FastAPI, Node.js, Express.js

[4] Languages & Databases:
    • Python, C++, SQL, MySQL, PostgreSQL, MongoDB, Redis, JPA/Hibernate

[5] Testing & Debugging:
    • JUnit 5, Mockito, JaCoCo, k6 (load testing), Postman, Unit Testing,
      Debugging & Troubleshooting

[6] Version Control & Collaboration:
    • Git, GitHub, Code Review, Technical Documentation, Swagger/OpenAPI, Agile/Scrum

[7] AI-Assisted Development:
    • GitHub Copilot, Cursor, Claude Code, AI-assisted debugging,
      validating AI suggestions against source code

[8] DevOps & Cloud:
    • Azure DevOps, Docker, Container Technologies, Kubernetes, Jenkins, CI/CD,
      AWS (EC2, S3, VPC, IAM), Linux/Unix

[9] Domain & Core Concepts:
    • Financial Services Knowledge, Data Structures & Algorithms, OOP, Computer Networks`
        });
        break;

      case 'projects':
      case 'work':
      case 'repo':
        newLogs.push({
          type: 'output',
          text: `==================================================
FEATURED ENGINEERING PROJECTS
==================================================
[1] Credential Validator Platform – Microservices-Based Fraud Detection
    • Stack: Spring Boot 3, FastAPI, React, TypeScript, MySQL, Solidity
    • Architecture: 5 independent microservices (Spring Boot 3, FastAPI, React) with JWT-secured RBAC endpoints, multi-tenant MySQL schemas, ZXing QR generation, and automated PDF/ZIP batch verification.
    • 7-Layer Fraud Engine: Tesseract OCR, OpenCV, SHA-256, and Merkle-root proofs on an Ethereum/Hardhat network (95% accuracy across 40-doc test suite, verifying 50 docs in ∼20 seconds).

[2] Full-Stack RAG Chat Platform
    • Stack: Next.js, React, Spring Boot, FastAPI, LangChain, ChromaDB, FAISS
    • Architecture: 3 decoupled microservices (Next.js frontend, Spring Boot API gateway with JWT & rate limiting, FastAPI backend with SSE-based streaming).
    • Retrieval Pipeline: Page-aware chunking, ChromaDB, and cross-encoder reranking achieving 83.3% Recall@5, 0.83 MRR, and 76 ms average retrieval latency on a golden evaluation set.`
        });
        break;

      case 'exp':
      case 'experience':
        newLogs.push({
          type: 'output',
          text: `==================================================
PROFESSIONAL WORK EXPERIENCE
==================================================
[1] Java Full Stack Development Intern
    • Company: Shorat Innovations Pvt. Ltd., Pune (Cert. No. SI-INT2025/304)
    • Timeline: Jan 2026 – Feb 2026
    • Highlights:
      - Full-stack Complaint Management System for 3 roles: 37 REST endpoints, 10 Spring Boot controllers, 26 React pages (Java 21, JPA/Hibernate, React 19, Vite).
      - Stateless RBAC across 32 protected endpoints using Spring Security & JWT; OpenAPI/Swagger docs.
      - Cut query time 25 ms → <1 ms (96% reduction) on 100k-row tables (composite indexes, Pageable); raised throughput 110% (80 → 168 req/sec) with Spring Cache; k6 load-tested Dockerized API (121 req/sec, p95 <633 ms, 50 concurrent users, 0% errors).
      - Reached 85% service-layer test coverage (JaCoCo) with JUnit 5 and Mockito.
      - Fixed MySQL/PostgreSQL enum mapping with custom JPA AttributeConverters; standardized 6 exception types via global @RestControllerAdvice.
      - Deployed to Render, Supabase, Vercel with multi-stage Dockerfiles & 3-container Docker Compose stack (MySQL, Spring Boot, Nginx/React).

[2] Java Developer Intern (Industrial Training)
    • Company: Shri Software Solutions & Training Center (MSME, Govt. of India) | during Diploma
    • Timeline: Aug 2023 – Nov 2023
    • Highlights:
      - Developed complaint lifecycles, department routing, and SLA escalations: 30 REST endpoints validated via Postman.
      - Polyglot persistence: MySQL via JPA/Hibernate for relational data, MongoDB via Spring Data for high-volume audit logs.
      - Resolved 15+ authentication and validation edge cases; centralized @ControllerAdvice, API docs, and Git code reviews.`
        });
        break;

      case 'edu':
      case 'education':
        newLogs.push({
          type: 'output',
          text: `==================================================
ACADEMIC QUALIFICATIONS
==================================================
1. Bachelor of Engineering in Computer Engineering
   • Institution: Bharati Vidyapeeth’s College of Engineering, Lavale, Pune
   • Timeline: Expected 2027 | Grade: CGPA 8.5 / 10

2. Diploma in Computer Engineering
   • Institution: Yogeshwari Polytechnic, Ambajogai
   • Timeline: 2021 – 2024 | Grade: 88.46%

3. SSC Secondary Education
   • Institution: Shri Yogeshwari Nutan Vidyalaya, Ambajogai
   • Year: 2021 | Grade: 95.60%`
        });
        break;

      case 'certs':
      case 'certifications':
        newLogs.push({
          type: 'output',
          text: `==================================================
CERTIFICATIONS & TRAINING
==================================================
• AWS Cloud Computing Workshop (EC2, S3, VPC, IAM) – Tech Bodhi, Pune (Oct 2024)
• Advanced Java Programming – Shri Software Solutions & Training Center (Aug–Nov 2023)
• AI Applications Workflow using MATLAB – BVCOE Lavale, with MathWorks (Jan–Feb 2025)`
        });
        break;

      case 'leetcode':
      case 'lc':
        newLogs.push({
          type: 'output',
          text: `==================================================
LEETCODE PROBLEM SOLVING METRICS
==================================================
• Profile URL: https://leetcode.com/u/rohan6086/
• Username: @rohan6086
• Total Problems Solved: 200+ Solved
• Key Topics: Algorithms, Data Structures, Arrays, Hash Tables, Dynamic Programming, Strings`
        });
        break;

      case 'github':
      case 'gh':
        newLogs.push({
          type: 'output',
          text: `==================================================
LIVE GITHUB TELEMETRY
==================================================
• Profile URL: https://github.com/rohantidke
• Username: @rohantidke
• Repositories: Full-Stack Complaint Management, Credential Validator, RAG Pipeline`
        });
        break;

      case 'resume':
      case 'cv':
      case 'cat resume':
        newLogs.push({
          type: 'output',
          text: `==================================================
RESUME DOCUMENT INFORMATION
==================================================
• File Path: /Rohan_Tidke_Resume.pdf
• Status: 100% Exact Uploaded Resume Active
• Access: Click '📄 View Resume PDF' in top navigation or hero section to view & download.`
        });
        break;

      case 'contact':
      case 'email':
      case 'phone':
        newLogs.push({
          type: 'output',
          text: `==================================================
DIRECT CONTACT DIRECTORY
==================================================
• Location: Pune, India
• Direct Phone: +91-8208391705
• Email: rohantidke6086@gmail.com
• LinkedIn: https://linkedin.com/in/rohan-tidke-31510a26b
• GitHub: https://github.com/rohantidke`
        });
        break;

      case 'clear':
      case 'cls':
        setHistory([]);
        setInputVal('');
        return;

      case 'sudo hire':
      case 'hire':
        newLogs.push({
          type: 'success',
          text: `==================================================
🎉 OFFER ACCEPTED! 
Rohan Tidke is available for Software Engineering & Full Stack roles.
Direct Contact: rohantidke6086@gmail.com | +91-8208391705
==================================================`
        });
        break;

      case 'exit':
      case 'quit':
      case 'close':
        onClose();
        return;

      default:
        newLogs.push({
          type: 'error',
          text: `Command not found: '${rawCmd}'. Type 'help' or 'ls' for all available commands.`
        });
    }

    setHistory(newLogs);
    setInputVal('');
  };

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#000000]/80 backdrop-blur-md cursor-default"
      onClick={() => inputRef.current && inputRef.current.focus()}
    >
      <div 
        className="w-full max-w-2xl rounded-2xl bg-[#080808] border border-[#262626] shadow-2xl overflow-hidden font-mono text-xs"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="bg-[#101010] px-4 py-2.5 flex items-center justify-between border-b border-[#262626] select-none">
          <div className="flex items-center gap-2">
            <button onClick={onClose} className="h-3 w-3 rounded-full bg-red-500/80 hover:bg-red-500 cursor-pointer" title="Close"></button>
            <span className="h-3 w-3 rounded-full bg-amber-500/80"></span>
            <span className="h-3 w-3 rounded-full bg-emerald-500/80"></span>
            <span className="text-[#22D3EE] font-medium text-[11px] ml-2">rohan@developer-terminal:~</span>
          </div>
          <button onClick={onClose} className="text-[#A1A1AA] hover:text-[#FFFFFF] font-bold text-sm cursor-pointer">✕</button>
        </div>

        {/* Output Logs */}
        <div ref={outputRef} className="p-4 h-84 overflow-y-auto space-y-2 text-[#D4D4D8] bg-[#000000] select-text">
          {history.map((item, i) => (
            <div key={i}>
              {item.type === 'user' && <p className="text-[#FFFFFF] font-bold"><span className="text-[#3B82F6]">&gt;</span> {item.text.replace('> ', '')}</p>}
              {item.type === 'system' && <p className="text-[#22D3EE]">{item.text}</p>}
              {item.type === 'output' && <pre className="whitespace-pre-wrap font-mono text-[#D4D4D8] ml-2">{item.text}</pre>}
              {item.type === 'success' && <pre className="whitespace-pre-wrap font-mono text-emerald-400 font-bold ml-2">{item.text}</pre>}
              {item.type === 'error' && <p className="text-red-400 ml-2">{item.text}</p>}
            </div>
          ))}
        </div>

        {/* Form Input */}
        <form onSubmit={handleCommand} className="p-3 bg-[#101010] border-t border-[#262626] flex items-center gap-2">
          <span className="text-[#3B82F6] font-bold">&gt;</span>
          <input 
            ref={inputRef}
            type="text" 
            autoFocus 
            value={inputVal} 
            onChange={(e) => setInputVal(e.target.value)} 
            placeholder="type a command (e.g. help, skills, projects, exp, contact)..." 
            className="w-full bg-transparent text-[#FFFFFF] focus:outline-none placeholder-[#A1A1AA]/60 font-mono text-xs"
          />
        </form>

      </div>
    </div>
  );
}
