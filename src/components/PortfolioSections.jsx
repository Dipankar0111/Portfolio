import {
  ABOUT,
  ACHIEVEMENTS,
  CONTACT,
  EDUCATION,
  PROJECTS,
  ROADMAP,
  SAI_CONTRIBUTIONS,
  SKILLS,
} from '../data/portfolio';

function SectionHeader({ index, label, title }) {
  return (
    <div className="mb-10 md:mb-14 border-b border-[#EAE6DF]/12 pb-6 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3">
      <div>
        <p className="text-[11px] uppercase tracking-[0.16em] text-[#777777] mb-2">
          {index} // {label}
        </p>
        <h2 className="font-bodoni text-4xl sm:text-5xl md:text-6xl font-bold tracking-[-0.03em] text-[#EAE6DF]">
          {title}
        </h2>
      </div>
    </div>
  );
}

function ExternalLink({ href, children, className = '' }) {
  const isAnchor = href?.startsWith('#');
  return (
    <a
      href={href}
      target={isAnchor ? undefined : '_blank'}
      rel={isAnchor ? undefined : 'noopener noreferrer'}
      className={`inline-flex items-center gap-1 text-[#EAE6DF] underline decoration-[#EAE6DF]/30 underline-offset-4 hover:decoration-[#EAE6DF] transition-colors ${className}`}
    >
      <span>{children}</span>
      <span aria-hidden="true" className="text-[10px]">
        {isAnchor ? '↓' : '↗'}
      </span>
    </a>
  );
}

export default function PortfolioSections() {
  return (
    <main className="relative z-10 bg-[#050505] text-[#EAE6DF]">
      {/* SECTION 1: ABOUT ME */}
      <section
        id="about"
        className="mx-auto max-w-6xl px-5 py-24 md:px-8 md:py-32 border-t border-[#EAE6DF]/12"
      >
        <SectionHeader index="01" label="Profile" title="About Me" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          <div className="lg:col-span-5 space-y-4">
            <div className="border border-[#EAE6DF]/12 bg-[#0A0A0A] p-6">
              <p className="text-[10px] uppercase tracking-[0.14em] text-[#777777] mb-2">Name</p>
              <p className="text-lg font-semibold text-[#EAE6DF] mb-5">{ABOUT.name}</p>
              <p className="text-[10px] uppercase tracking-[0.14em] text-[#777777] mb-2">
                Academic Status
              </p>
              <p className="text-xs leading-relaxed text-[#BDBDBD]">{ABOUT.academicStatus}</p>
            </div>
          </div>

          <div className="lg:col-span-7 flex items-center">
            <p className="text-sm sm:text-base leading-[1.85] text-[#D8D4CC]">{ABOUT.summary}</p>
          </div>
        </div>
      </section>

      {/* SECTION 2: SOFTWARE DEVELOPMENT JOURNEY & SKILLS */}
      <section
        id="skills"
        className="mx-auto max-w-6xl px-5 py-24 md:px-8 md:py-32 border-t border-[#EAE6DF]/12"
      >
        <SectionHeader index="02" label="Capabilities & Trajectory" title="Journey & Skills" />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-14">
          {SKILLS.map((group) => (
            <div
              key={group.category}
              className="border border-[#EAE6DF]/12 bg-[#0A0A0A] p-6 flex flex-col justify-between"
            >
              <div>
                <h3 className="text-[11px] uppercase tracking-[0.14em] text-[#8A8A8A] mb-5 pb-3 border-b border-[#EAE6DF]/10">
                  {group.category}
                </h3>
                <ul className="space-y-5">
                  {group.items.map((skill) => (
                    <li key={skill.name}>
                      <div className="text-sm font-semibold text-[#EAE6DF] mb-1.5">
                        {skill.name}
                      </div>
                      {skill.note && (
                        <p className="text-[11px] leading-relaxed text-[#888888] mb-1.5">
                          {skill.note}
                        </p>
                      )}
                      {skill.proofs.length > 0 && (
                        <div className="flex flex-wrap gap-x-3 gap-y-1 text-[11px]">
                          {skill.proofs.map((proof) => (
                            <ExternalLink key={proof.label} href={proof.href}>
                              {proof.label}
                            </ExternalLink>
                          ))}
                        </div>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        {/* Developer Roadmap */}
        <div className="border border-[#EAE6DF]/12 bg-[#0A0A0A] p-6 md:p-8">
          <p className="text-[11px] uppercase tracking-[0.14em] text-[#8A8A8A] mb-6">
            Developer Roadmap
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {ROADMAP.map((step, i) => (
              <div
                key={step.stage}
                className="border-l border-[#EAE6DF]/20 pl-4 space-y-2"
              >
                <p className="text-[10px] uppercase tracking-[0.14em] text-[#777777]">
                  0{i + 1} · {step.stage}
                </p>
                <p className="text-xs leading-relaxed text-[#D0CCC4]">{step.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 3: S&AI OPEN-SOURCE CONTRIBUTIONS */}
      <section
        id="sai-contributions"
        className="mx-auto max-w-6xl px-5 py-24 md:px-8 md:py-32 border-t border-[#EAE6DF]/12"
      >
        <SectionHeader
          index="03"
          label="Open Source"
          title="S&AI Contributions"
        />

        <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border border-[#EAE6DF]/12 bg-[#0A0A0A] px-6 py-4 text-xs">
          <div>
            <span className="text-[#777777] uppercase tracking-[0.1em] mr-2">Repository:</span>
            {SAI_CONTRIBUTIONS.repoUrl ? (
              <ExternalLink href={SAI_CONTRIBUTIONS.repoUrl}>
                {SAI_CONTRIBUTIONS.repoName}
              </ExternalLink>
            ) : (
              <span className="text-[#EAE6DF]">
                {SAI_CONTRIBUTIONS.repoName}{' '}
                <span className="text-[#777777]">{SAI_CONTRIBUTIONS.repoPlaceholder}</span>
              </span>
            )}
          </div>
          <div>
            <span className="text-[#777777] uppercase tracking-[0.1em] mr-2">GitHub Handle:</span>
            <ExternalLink href={SAI_CONTRIBUTIONS.githubUrl}>
              {SAI_CONTRIBUTIONS.githubHandle}
            </ExternalLink>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {SAI_CONTRIBUTIONS.pullRequests.map((pr, idx) => (
            <article
              key={idx}
              className="border border-[#EAE6DF]/12 bg-[#0A0A0A] p-6 flex flex-col justify-between gap-5"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between border-b border-[#EAE6DF]/10 pb-3">
                  <span className="text-[10px] uppercase tracking-[0.14em] text-[#777777]">
                    PR #{idx + 1}
                  </span>
                  {pr.prUrl ? (
                    <ExternalLink href={pr.prUrl} className="text-[11px]">
                      View PR
                    </ExternalLink>
                  ) : (
                    <span className="text-[10px] text-[#777777]">{pr.prPlaceholder}</span>
                  )}
                </div>

                <div>
                  <p className="text-[10px] uppercase tracking-[0.12em] text-[#777777] mb-1">
                    Task ID
                  </p>
                  <p className="text-xs font-semibold text-[#EAE6DF]">{pr.taskId}</p>
                </div>

                <div>
                  <p className="text-[10px] uppercase tracking-[0.12em] text-[#777777] mb-1">
                    Code Modifications
                  </p>
                  <p className="text-xs leading-relaxed text-[#BDBDBD]">{pr.modifications}</p>
                </div>

                <div>
                  <p className="text-[10px] uppercase tracking-[0.12em] text-[#777777] mb-1">
                    Technical Rationale
                  </p>
                  <p className="text-xs leading-relaxed text-[#BDBDBD]">{pr.rationale}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* SECTION 4: PROJECTS */}
      <section
        id="projects"
        className="mx-auto max-w-6xl px-5 py-24 md:px-8 md:py-32 border-t border-[#EAE6DF]/12"
      >
        <SectionHeader index="04" label="Selected Work" title="Projects" />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {PROJECTS.map((project) => (
            <article
              key={project.index}
              className="border border-[#EAE6DF]/12 bg-[#0A0A0A] p-6 md:p-8 flex flex-col justify-between gap-6 hover:border-[#EAE6DF]/35 transition-colors"
            >
              <div className="space-y-5">
                <div className="flex items-start justify-between gap-4 border-b border-[#EAE6DF]/10 pb-4">
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.14em] text-[#777777] mb-1.5">
                      Project {project.index}
                    </p>
                    <h3 className="font-bodoni text-2xl sm:text-3xl font-bold text-[#EAE6DF]">
                      {project.title}
                    </h3>
                    <p className="text-[11px] text-[#8A8A8A] mt-1">{project.subtitle}</p>
                  </div>
                </div>

                <div className="space-y-3 text-xs leading-relaxed">
                  <div>
                    <span className="text-[#777777] uppercase tracking-[0.1em] block mb-1">
                      Problem Statement
                    </span>
                    <p className="text-[#D0CCC4]">{project.problem}</p>
                  </div>
                  <div>
                    <span className="text-[#777777] uppercase tracking-[0.1em] block mb-1">
                      Solution Architecture
                    </span>
                    <p className="text-[#D0CCC4]">{project.architecture}</p>
                  </div>
                  <div>
                    <span className="text-[#777777] uppercase tracking-[0.1em] block mb-1">
                      Individual Contribution
                    </span>
                    <p className="text-[#EAE6DF]">{project.role}</p>
                  </div>
                </div>
              </div>

              <div className="space-y-4 pt-2 border-t border-[#EAE6DF]/10">
                <div className="flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="border border-[#EAE6DF]/15 px-2.5 py-1 text-[10px] uppercase tracking-[0.08em] text-[#BDBDBD]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-6 text-xs pt-1">
                  <ExternalLink href={project.github}>GitHub Repository</ExternalLink>
                  <ExternalLink href={project.live}>Live Demo</ExternalLink>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* SECTION 5: EDUCATION & VERIFIED ACHIEVEMENTS */}
      <section
        id="education"
        className="mx-auto max-w-6xl px-5 py-24 md:px-8 md:py-32 border-t border-[#EAE6DF]/12"
      >
        <SectionHeader
          index="05"
          label="Credentials & Milestones"
          title="Education & Achievements"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-5 space-y-4">
            <p className="text-[11px] uppercase tracking-[0.14em] text-[#8A8A8A] mb-3">
              Education
            </p>
            {EDUCATION.map((edu) => (
              <div
                key={edu.degree}
                className="border border-[#EAE6DF]/12 bg-[#0A0A0A] p-5 space-y-1.5"
              >
                <p className="text-[10px] uppercase tracking-[0.12em] text-[#777777]">
                  {edu.period}
                </p>
                <h3 className="text-sm font-semibold text-[#EAE6DF]">{edu.degree}</h3>
                <p className="text-xs leading-relaxed text-[#9A9A9A]">{edu.institution}</p>
              </div>
            ))}
          </div>

          <div className="lg:col-span-7 space-y-4">
            <p className="text-[11px] uppercase tracking-[0.14em] text-[#8A8A8A] mb-3">
              Verified Achievements &amp; Competitions
            </p>
            {ACHIEVEMENTS.map((item) => (
              <div
                key={item.title}
                className="border border-[#EAE6DF]/12 bg-[#0A0A0A] p-5 flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4"
              >
                <div className="space-y-1.5">
                  <h3 className="text-sm font-semibold text-[#EAE6DF]">{item.title}</h3>
                  <p className="text-xs leading-relaxed text-[#BDBDBD]">{item.detail}</p>
                </div>
                <div className="shrink-0 text-xs">
                  {item.verificationUrl ? (
                    <ExternalLink href={item.verificationUrl}>
                      {item.verificationLabel}
                    </ExternalLink>
                  ) : (
                    <span className="text-[10px] text-[#777777]">
                      {item.verificationLabel}
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 6: CONTACT & PROFILES */}
      <footer
        id="contact"
        className="mx-auto max-w-6xl px-5 py-24 md:px-8 md:py-28 border-t border-[#EAE6DF]/12"
      >
        <SectionHeader index="06" label="Direct Channels" title="Contact & Profiles" />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-16">
          {CONTACT.map((c) => (
            <a
              key={c.label}
              href={c.href}
              target={c.href.startsWith('mailto:') ? undefined : '_blank'}
              rel={c.href.startsWith('mailto:') ? undefined : 'noopener noreferrer'}
              className="group border border-[#EAE6DF]/12 bg-[#0A0A0A] p-5 hover:border-[#EAE6DF]/45 transition-colors"
            >
              <p className="text-[10px] uppercase tracking-[0.14em] text-[#777777] mb-2">
                {c.label}
              </p>
              <p className="text-xs text-[#EAE6DF] break-all group-hover:underline underline-offset-4">
                {c.value} ↗
              </p>
            </a>
          ))}
        </div>

        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border-t border-[#EAE6DF]/10 pt-8 text-[10px] uppercase tracking-[0.12em] text-[#555555]">
          <span>© 2026 KUMAR DIPANKAR SAHOO</span>
          <span>RAW WEBGL2 + REACT + TAILWIND CSS</span>
        </div>
      </footer>
    </main>
  );
}
