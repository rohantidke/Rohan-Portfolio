import React from 'react';

export default function About({ onOpenResume }) {
  return (
    <section id="about" className="relative px-5 py-14 md:px-8 md:py-20 border-t border-[#262626] bg-[#080808]">
      <div className="mx-auto w-full max-w-6xl space-y-10">
        
        {/* Section Header */}
        <div>
          <span className="font-mono text-xs text-[#3B82F6] font-semibold uppercase tracking-widest flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-[#3B82F6]"></span>
            Background & Engineering Journey
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#FFFFFF] tracking-tight mt-1">About Me</h2>
          <p className="mt-1 text-sm text-[#A1A1AA]">Personal background, technical philosophy, and academic trajectory.</p>
        </div>

        {/* Content Grid */}
        <div className="grid gap-8 lg:grid-cols-12 items-start">
          
          {/* Narrative Column */}
          <div className="lg:col-span-7 space-y-5 text-sm sm:text-base text-[#D4D4D8] leading-relaxed">
            <p>
              I am a Computer Engineering student (B.E. graduating{' '}
              <span className="text-[#22D3EE] font-mono font-semibold">2027</span>,{' '}
              <span className="text-[#22D3EE] font-mono font-semibold">CGPA 8.5</span>) at{' '}
              <strong className="text-[#FFFFFF]">Bharati Vidyapeeth&rsquo;s College of Engineering, Lavale, Pune</strong>, primarily focused on{' '}
              <strong className="text-[#FFFFFF]">Backend Developer &amp; Software Developer</strong> roles.
            </p>
            
            <p>
              My core focus is building secure, scalable backend systems and APIs using{' '}
              <strong className="text-[#FFFFFF]">Java, Spring Boot 3, REST APIs, microservices, MySQL, PostgreSQL, and MongoDB</strong>, along with end-to-end capability in{' '}
              <strong className="text-[#FFFFFF]">JavaScript, React, and Node.js</strong>. During my internship, I delivered{' '}
              <strong className="text-[#FFFFFF]">37 REST endpoints and 26 React pages</strong>, containerized services with{' '}
              <strong className="text-[#FFFFFF]">Docker</strong>, and achieved <strong className="text-[#FFFFFF]">85% service-layer coverage</strong> with{' '}
              <strong className="text-[#FFFFFF]">JUnit 5 and Mockito</strong>.
            </p>

            <p>
              I have solved <strong className="text-[#FFFFFF]">200+ LeetCode problems</strong> and am comfortable with{' '}
              <strong className="text-[#FFFFFF]">Git/GitHub, Linux, unit testing, Agile/Scrum</strong>, and{' '}
              <strong className="text-[#FFFFFF]">AI-assisted development workflows</strong> (GitHub Copilot, Cursor, Claude Code) while validating AI suggestions against source code.
            </p>

            {/* Core Values Badges */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
              <div className="rounded-xl border border-[#262626] bg-[#101010] p-3.5 space-y-1">
                <div className="font-mono text-xs font-semibold text-[#3B82F6] flex items-center gap-1.5">
                  <span>🛡️</span>
                  <span>Secure &amp; Tested</span>
                </div>
                <p className="text-xs text-[#A1A1AA]">Stateless JWT, RBAC, JUnit 5, Mockito (85% JaCoCo) &amp; k6 load testing.</p>
              </div>

              <div className="rounded-xl border border-[#262626] bg-[#101010] p-3.5 space-y-1">
                <div className="font-mono text-xs font-semibold text-[#3B82F6] flex items-center gap-1.5">
                  <span>⚙️</span>
                  <span>Backend &amp; Systems</span>
                </div>
                <p className="text-xs text-[#A1A1AA]">Spring Boot 3, REST APIs, Microservices, Node.js/Express.js &amp; Docker Compose.</p>
              </div>

              <div className="rounded-xl border border-[#262626] bg-[#101010] p-3.5 space-y-1">
                <div className="font-mono text-xs font-semibold text-[#3B82F6] flex items-center gap-1.5">
                  <span>🧩</span>
                  <span>DSA Foundation</span>
                </div>
                <p className="text-xs text-[#A1A1AA]">200+ LeetCode problems solved with strong OOP &amp; CN fundamentals.</p>
              </div>
            </div>

            {/* Quick Action Links */}
            <div className="flex flex-wrap items-center gap-3 pt-3">
              <button
                onClick={onOpenResume}
                type="button"
                className="inline-flex items-center gap-2 rounded-full bg-[#3B82F6]/10 border border-[#3B82F6]/40 px-5 py-2 text-xs font-mono font-semibold text-[#3B82F6] hover:bg-[#3B82F6] hover:text-[#FFFFFF] transition-all cursor-pointer"
              >
                <span>📄 View Full Resume</span>
              </button>

              <a
                href="/Rohan_Tidke_Resume.pdf"
                download="Rohan_Tidke_Resume.pdf"
                className="inline-flex items-center gap-2 rounded-full border border-[#262626] bg-[#101010] px-5 py-2 text-xs font-mono font-semibold text-[#D4D4D8] hover:text-[#FFFFFF] hover:border-[#3F3F46] transition-all cursor-pointer"
              >
                <span>⬇ Download PDF</span>
              </a>

              <a
                href="#projects"
                className="inline-flex items-center gap-1.5 text-xs font-mono text-[#A1A1AA] hover:text-[#3B82F6] transition-colors ml-1"
              >
                <span>Explore Featured Systems ▹</span>
              </a>
            </div>
          </div>

          {/* Quick Summary Card Column */}
          <div className="lg:col-span-5 space-y-4">
            
            {/* Education Highlight Card */}
            <div className="rounded-2xl border border-[#262626] bg-[#101010] p-5 space-y-4 shadow-xl">
              <div className="flex items-center justify-between border-b border-[#262626] pb-3">
                <span className="font-mono text-xs uppercase tracking-wider text-[#3B82F6] font-semibold flex items-center gap-1.5">
                  <span>🎓</span> Academic Profile
                </span>
                <span className="text-xs font-mono text-[#22D3EE] bg-[#171717] border border-[#262626] px-2.5 py-0.5 rounded-full font-bold">
                  8.5 CGPA
                </span>
              </div>

              <div className="space-y-1">
                <h3 className="text-sm font-bold text-[#FFFFFF]">Bharati Vidyapeeth's College of Engineering</h3>
                <p className="text-xs text-[#A1A1AA] font-medium">Lavale, Pune · Affiliated with SPPU</p>
                <p className="text-xs text-[#D4D4D8] pt-1">
                  Bachelor of Engineering (B.E.) in <strong className="text-[#FFFFFF]">Computer Engineering</strong>
                </p>
                <p className="text-xs font-mono text-[#A1A1AA]">Expected Graduation: <span className="text-[#22D3EE] font-semibold">2027</span></p>
              </div>

              <div className="pt-3 border-t border-[#262626] space-y-2">
                <p className="text-xs font-mono text-[#A1A1AA] uppercase tracking-wider">Prior Academic Record</p>
                
                <div className="flex justify-between items-center text-xs">
                  <span className="text-[#D4D4D8]">Diploma in Computer Engineering (Yogeshwari Poly.)</span>
                  <span className="font-mono font-semibold text-[#FFFFFF]">88.46%</span>
                </div>

                <div className="flex justify-between items-center text-xs">
                  <span className="text-[#D4D4D8]">Secondary School Certificate (SSC)</span>
                  <span className="font-mono font-semibold text-[#FFFFFF]">95.60%</span>
                </div>
              </div>
            </div>

            {/* Key Focus Areas Card */}
            <div className="rounded-2xl border border-[#262626] bg-[#101010] p-5 space-y-3 shadow-xl">
              <span className="font-mono text-xs uppercase tracking-wider text-[#A1A1AA] font-semibold flex items-center gap-1.5">
                <span>⚡</span> Technical Focus
              </span>
              
              <ul className="space-y-2 text-xs text-[#D4D4D8]">
                <li className="flex items-center justify-between">
                  <span>Primary Focus</span>
                  <span className="font-mono font-semibold text-[#22D3EE]">Backend / Software Developer</span>
                </li>
                <li className="flex items-center justify-between">
                  <span>Core Backend Stack</span>
                  <span className="font-mono font-semibold text-[#22D3EE]">Java / Spring Boot 3 / Microservices</span>
                </li>
                <li className="flex items-center justify-between">
                  <span>APIs &amp; Security</span>
                  <span className="font-mono font-semibold text-[#22D3EE]">REST APIs / Spring Security (JWT)</span>
                </li>
                <li className="flex items-center justify-between">
                  <span>Databases &amp; Testing</span>
                  <span className="font-mono font-semibold text-[#22D3EE]">MySQL / PostgreSQL / JUnit 5 / k6</span>
                </li>
                <li className="flex items-center justify-between">
                  <span>Additional Stack &amp; Cloud</span>
                  <span className="font-mono font-semibold text-[#22D3EE]">React / Node.js / Docker / AWS</span>
                </li>
              </ul>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
