import React from 'react';

export default function Experience() {
  const experiences = [
    {
      role: 'Java Full Stack Development Intern',
      organization: 'Shorat Innovations Pvt. Ltd., Pune',
      period: 'Jan 2026 – Feb 2026',
      badge: 'Internship',
      certId: 'Cert. No. SI-INT2025/304',
      points: [
        'Engineered a full-stack Complaint Management System for 3 user roles, implementing 37 REST endpoints, 10 Spring Boot controllers, and 26 React pages across a layered controller–service–repository architecture (Java 21, JPA/Hibernate, React 19, Vite).',
        'Architected role-based access control (RBAC) across 32 protected endpoints with stateless Spring Security and JWT, enabling horizontal scalability and documenting contracts via OpenAPI/Swagger.',
        'Cut query time from 25 ms to under 1 ms (96% reduction) on 100,000-row tables with composite indexes and Pageable pagination, and raised throughput 110% (80 to 168 req/sec) on a read-heavy endpoint with Spring Cache; load-tested a Dockerized API with k6 (121 req/sec, p95 under 633 ms, 50 concurrent users, 0% errors).',
        'Reached 85% service-layer test coverage (JaCoCo) by writing JUnit 5 and Mockito unit tests.',
        'Resolved cross-database enum mapping errors between MySQL and PostgreSQL using custom JPA AttributeConverters, standardizing responses across 6 exception types via a global @RestControllerAdvice.',
        'Streamlined deployment to Render, Supabase, and Vercel by authoring multi-stage Dockerfiles and containerizing services into a reproducible 3-container Docker Compose stack (MySQL, Spring Boot, Nginx/React).'
      ],
      skills: ['Java 21', 'Spring Boot 3', 'Spring Security (JWT)', 'React 19', 'Vite', 'JPA / Hibernate', 'MySQL', 'PostgreSQL', 'Spring Cache', 'JUnit 5', 'Mockito', 'JaCoCo', 'k6', 'Docker Compose', 'OpenAPI']
    },
    {
      role: 'Java Developer Intern (Industrial Training)',
      organization: 'Shri Software Solutions & Training Center (MSME, Govt. of India)',
      period: 'Aug 2023 – Nov 2023',
      badge: 'Industrial Training · during Diploma',
      certId: 'MSME, Govt. of India',
      points: [
        'Developed core business logic for complaint lifecycles, department routing, and SLA escalations, delivering 30 REST endpoints validated via Postman within a modular Spring Boot architecture.',
        'Implemented a polyglot persistence architecture, routing relational complaint and user transactions to MySQL via JPA/Hibernate while streaming high-volume audit logs to MongoDB via Spring Data.',
        'Resolved 15+ authentication and validation edge cases, standardizing API error responses using centralized @ControllerAdvice, API documentation, and Git code reviews.'
      ],
      skills: ['Java', 'Spring Boot', 'REST APIs', 'MySQL', 'MongoDB', 'JPA / Hibernate', 'Spring Data', 'Postman', '@ControllerAdvice', 'Git Code Reviews']
    }
  ];

  return (
    <section id="experience" className="relative px-5 py-14 md:px-8 md:py-20 border-t border-[#262626] bg-[#000000]">
      <div className="mx-auto w-full max-w-6xl space-y-10">
        
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <span className="font-mono text-xs text-[#3B82F6] font-semibold uppercase tracking-widest flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-[#3B82F6]"></span>
              Practical Industry Engineering
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#FFFFFF] tracking-tight mt-1">Internship Experience</h2>
            <p className="mt-1 text-sm text-[#A1A1AA]">
              Verified software engineering internships building production RESTful APIs and layered architectures.
            </p>
          </div>

          <div className="flex items-center gap-2 font-mono text-xs text-[#A1A1AA]">
            <span>Verified credentials & structured Git workflows</span>
          </div>
        </div>

        {/* Experience Timeline */}
        <div className="grid gap-6 md:grid-cols-2">
          {experiences.map((exp, idx) => (
            <article 
              key={idx} 
              className="rounded-2xl border border-[#262626] bg-[#101010] p-6 sm:p-8 space-y-6 hover:border-[#3F3F46] transition-all shadow-md flex flex-col justify-between"
            >
              <div className="space-y-4">
                {/* Header Row */}
                <div className="border-b border-[#262626] pb-4 space-y-2">
                  <div className="flex items-center justify-between flex-wrap gap-2">
                    <span className="text-xs font-mono font-bold text-[#3B82F6] bg-[#171717] border border-[#262626] px-3 py-1 rounded-full">
                      {exp.badge}
                    </span>
                    <span className="text-xs font-mono text-[#A1A1AA] font-medium">
                      {exp.period}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-[#FFFFFF] pt-1">
                    {exp.role}
                  </h3>

                  <div className="flex items-center justify-between flex-wrap text-xs font-mono">
                    <span className="text-[#D4D4D8] font-semibold">{exp.organization}</span>
                    <span className="text-[#A1A1AA] text-[11px]">{exp.certId}</span>
                  </div>
                </div>

                {/* Bullets */}
                <ul className="space-y-3 text-xs sm:text-sm text-[#D4D4D8] leading-relaxed">
                  {exp.points.map((pt, pIdx) => (
                    <li key={pIdx} className="flex items-start gap-2.5">
                      <span className="text-[#3B82F6] font-bold shrink-0 mt-0.5">▹</span>
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Skills Tags */}
              <div className="pt-4 border-t border-[#262626] space-y-2">
                <span className="font-mono text-[11px] text-[#A1A1AA] uppercase tracking-wider block">
                  Technologies & Practices:
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {exp.skills.map((skill, sIdx) => (
                    <span 
                      key={sIdx} 
                      className="rounded-md border border-[#262626] bg-[#171717] px-2.5 py-0.5 text-xs font-mono text-[#D4D4D8]"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>

      </div>
    </section>
  );
}
