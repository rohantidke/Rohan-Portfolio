import React from 'react';

export default function RecruiterModal({ isOpen, onClose, showToast }) {
  if (!isOpen) return null;

  const handleCopy = () => {
    navigator.clipboard.writeText('rohantidke6086@gmail.com');
    showToast('rohantidke6086@gmail.com copied to clipboard!');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#000000]/80 backdrop-blur-md">
      <div className="max-w-xl w-full rounded-2xl p-6 space-y-5 bg-[#101010] border border-[#262626] shadow-2xl relative max-h-[90vh] overflow-y-auto">
        
        <button onClick={onClose} className="absolute top-4 right-4 text-[#A1A1AA] hover:text-[#FFFFFF]">
          ✕
        </button>

        <div className="flex items-center gap-3 border-b border-[#262626] pb-3">
          <div className="h-10 w-10 rounded-xl bg-[#171717] border border-[#262626] flex items-center justify-center text-[#22D3EE] font-bold">
            ⚡
          </div>
          <div>
            <h3 className="text-xl font-bold text-[#FFFFFF]">Recruiter 1-Minute Fast-Track</h3>
            <p className="text-xs text-[#22D3EE] font-mono">Executive Candidate Overview · Rohan Tidke</p>
          </div>
        </div>

        <div className="space-y-3 text-xs text-[#D4D4D8]">
          <div className="p-3 rounded-xl bg-[#171717] border border-[#262626] space-y-1">
            <p className="font-bold text-[#FFFFFF] font-mono">🎯 Target Role & Availability</p>
            <p>Backend Developer / Software Developer (Java, Spring Boot 3, Microservices, REST APIs, SQL/NoSQL, with full-stack delivery in React &amp; Node.js). B.E. Computer Engineering (CGPA 8.5, Expected 2027).</p>
          </div>

          <div className="p-3 rounded-xl bg-[#171717] border border-[#262626] space-y-1">
            <p className="font-bold text-[#22D3EE] font-mono">🚀 Core Highlights</p>
            <ul className="space-y-1 list-disc list-inside text-[#D4D4D8]">
              <li><strong className="text-[#FFFFFF]">Internship Impact (Shorat Innovations):</strong> 37 REST endpoints, 26 React pages, RBAC across 32 endpoints (JWT), 96% query reduction (25 ms → &lt;1 ms), 110% throughput gain with Spring Cache, k6 load-tested (121 req/sec, p95 &lt;633 ms, 0% errors), and 85% JaCoCo test coverage.</li>
              <li><strong className="text-[#FFFFFF]">Credential Validator Platform:</strong> 5 microservices &amp; 7-layer fraud engine (Tesseract OCR, OpenCV, SHA-256, Ethereum Merkle proofs) with 95% accuracy on a 40-doc test suite.</li>
              <li><strong className="text-[#FFFFFF]">Full-Stack RAG Chat Platform:</strong> 3 microservices (Next.js, React, Spring Boot, FastAPI, ChromaDB, FAISS) achieving 83.3% Recall@5, 0.83 MRR, and 76 ms avg retrieval latency.</li>
              <li><strong className="text-[#FFFFFF]">Problem Solving &amp; Testing:</strong> 200+ LeetCode problems solved, JUnit 5, Mockito, Docker Compose, Agile/Scrum, and AI-assisted development workflows.</li>
            </ul>
          </div>

          <div className="grid grid-cols-2 gap-2 text-center font-mono">
            <div className="p-2.5 rounded-xl bg-[#171717] border border-[#262626]">
              <p className="text-[#3B82F6] font-bold text-sm">8.5 / 10</p>
              <p className="text-[10px] text-[#A1A1AA]">Engineering CGPA</p>
            </div>
            <div className="p-2.5 rounded-xl bg-[#171717] border border-[#262626]">
              <p className="text-[#22D3EE] font-bold text-sm">200+ Solved</p>
              <p className="text-[10px] text-[#A1A1AA]">LeetCode Problems</p>
            </div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-2 pt-2 border-t border-[#262626]">
          <a
            href="mailto:rohantidke6086@gmail.com?subject=Interview%20Inquiry%20-%20Rohan%20Tidke&body=Hi%20Rohan,%0A%0AWe%20reviewed%20your%20portfolio%20and%20would%20like%20to%20discuss%20an%20opportunity."
            className="flex-1 rounded-full bg-[#3B82F6] py-2.5 text-xs font-medium text-[#FFFFFF] hover:bg-[#60A5FA] transition-colors text-center font-mono shadow-sm"
          >
            ✉ Email Candidate (Launch Gmail App)
          </a>
          <button onClick={onClose} className="rounded-full border border-[#262626] bg-[#171717] px-4 py-2.5 text-xs text-[#D4D4D8] hover:text-[#FFFFFF] hover:border-[#3F3F46] transition-colors font-mono">
            Close Overview
          </button>
        </div>

      </div>
    </div>
  );
}
