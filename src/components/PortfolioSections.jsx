import {
  ABOUT,
  ACHIEVEMENTS,
  PROJECTS,
  SAI_CONTRIBUTIONS,
  SKILLS_MATRIX,
  SOCIETIES,
  WORLDQUANT_ACHIEVEMENTS,
} from '../data/portfolio';
import ContactPanel from './ContactPanel';
import EducationTimeline from './EducationTimeline';
import TiltCard from './TiltCard';
import {
  AwardIcon,
  CodeforcesIcon,
  FolderIcon,
  GitHubIcon,
  GlobeIcon,
  LinkedInIcon,
  UsersIcon,
  WorldQuantIcon,
} from './Icons';

function SectionHeader({ index, label, title }) {
  return (
    <div className="mb-10 md:mb-12 border-b border-[#EAE6DF]/15 pb-5">
      <p className="font-mono-ui text-xs uppercase tracking-[0.16em] text-[#9A968E] mb-2">
        {index} // {label}
      </p>
      <h2 className="font-bodoni text-4xl sm:text-5xl font-bold tracking-[-0.02em] text-[#EAE6DF]">
        {title}
      </h2>
    </div>
  );
}

function ExternalLink({ href, children, icon, className = '' }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center gap-2 text-sm font-medium text-[#EAE6DF] hover:text-white underline decoration-[#EAE6DF]/35 underline-offset-4 hover:decoration-[#EAE6DF] transition-colors ${className}`}
    >
      {icon}
      <span>{children}</span>
      <span aria-hidden="true" className="text-xs opacity-75">
        ↗
      </span>
    </a>
  );
}

function getAchievementIcon(title) {
  if (title.includes('WorldQuant')) {
    return <WorldQuantIcon className="w-4 h-4 text-[#10B981]" />;
  }
  if (title.includes('Codeforces')) {
    return <CodeforcesIcon className="w-4 h-4 text-[#F97316]" />;
  }
  if (title.includes('Smart India Hackathon')) {
    return <GitHubIcon className="w-4 h-4 text-[#EAE6DF]" />;
  }
  return <AwardIcon className="w-4 h-4 text-[#EAE6DF]" />;
}

const STATUS_BADGE_STYLE = {
  Active: 'border-[#10B981]/50 bg-[#10B981]/10 text-[#6EE7B7]',
  Comfortable: 'border-[#EAE6DF]/40 bg-[#EAE6DF]/10 text-[#EAE6DF]',
  Familiar: 'border-[#EAE6DF]/25 text-[#D8D4CC]',
  Learning: 'border-[#EAE6DF]/20 text-[#B8B4AC]',
  Exploring: 'border-[#3B82F6]/40 bg-[#3B82F6]/10 text-[#93C5FD]',
  Basics: 'border-[#EAE6DF]/15 text-[#9A968E]',
  ACTIVE: 'border-[#10B981]/50 bg-[#10B981]/12 text-[#6EE7B7]',
  VERIFIED: 'border-[#EAE6DF]/40 bg-[#EAE6DF]/10 text-[#EAE6DF]',
  '3RD PLACE // PODIUM': 'border-[#EAB308]/50 bg-[#EAB308]/12 text-[#FDE047]',
  RANKED: 'border-[#F97316]/50 bg-[#F97316]/10 text-[#FDBA74]',
  COMPLETED: 'border-[#EAE6DF]/30 text-[#D8D4CC]',
  MEMBER: 'border-[#3B82F6]/40 bg-[#3B82F6]/10 text-[#93C5FD]',
};

export default function PortfolioSections() {
  return (
    <main className="relative z-10 bg-transparent text-[#EAE6DF]">
      {/* SECTION 01: ABOUT ME */}
      <section
        id="about"
        className="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-28 border-t border-[#EAE6DF]/15"
      >
        <SectionHeader index="01" label="ABOUT ME" title="About Me" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          <div className="lg:col-span-7 space-y-6">
            <div>
              <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#EAE6DF]">
                {ABOUT.name}
              </h3>
              <p className="mt-2 text-sm sm:text-base font-medium text-[#EAE6DF]">
                {ABOUT.academicStatus}
              </p>
            </div>

            <p className="text-base leading-[1.8] text-[#D8D4CC]">{ABOUT.bio}</p>

            {/* Quick Links */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 bg-[#EAE6DF] text-[#0A0A0A] px-4 py-2.5 rounded-md font-mono-ui text-xs font-semibold uppercase tracking-[0.08em] hover:bg-white transition-colors"
              >
                <FolderIcon className="w-4 h-4" />
                <span>View Projects</span>
              </a>

              <a
                href="https://github.com/Dipankar0111"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-[#EAE6DF]/20 bg-[#0D0D0D] px-4 py-2.5 rounded-md font-mono-ui text-xs uppercase tracking-[0.08em] text-[#EAE6DF] hover:border-[#EAE6DF]/50 transition-colors"
              >
                <GitHubIcon className="w-4 h-4 text-[#EAE6DF]" />
                <span>GitHub</span>
              </a>

              <a
                href="https://codeforces.com/profile/Kumar_Sahoo1"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-[#EAE6DF]/20 bg-[#0D0D0D] px-4 py-2.5 rounded-md font-mono-ui text-xs uppercase tracking-[0.08em] text-[#EAE6DF] hover:border-[#F97316]/60 transition-colors"
              >
                <CodeforcesIcon className="w-4 h-4 text-[#F97316]" />
                <span>Codeforces</span>
              </a>

              <a
                href="https://www.linkedin.com/in/kumar-dipankar-sahoo-6805a6422"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-[#EAE6DF]/20 bg-[#0D0D0D] px-4 py-2.5 rounded-md font-mono-ui text-xs uppercase tracking-[0.08em] text-[#EAE6DF] hover:border-[#EAE6DF]/50 transition-colors"
              >
                <LinkedInIcon className="w-4 h-4 text-[#EAE6DF]" />
                <span>LinkedIn</span>
              </a>
            </div>
          </div>

          {/* Right Highlight Cards */}
          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
            <div className="border border-[#EAE6DF]/15 bg-[#0B0B0B] rounded-lg p-5">
              <p className="font-mono-ui text-[11px] uppercase tracking-[0.12em] text-[#9A968E] mb-1">
                Affiliation
              </p>
              <p className="text-base font-semibold text-[#EAE6DF]">
                Newton School of Technology, ADYPU (Batch of 2030)
              </p>
            </div>
            <div className="border border-[#EAE6DF]/15 bg-[#0B0B0B] rounded-lg p-5">
              <p className="font-mono-ui text-[11px] uppercase tracking-[0.12em] text-[#9A968E] mb-1">
                Quant Research
              </p>
              <div className="flex items-center gap-2">
                <WorldQuantIcon className="w-4 h-4 text-[#10B981]" />
                <p className="text-base font-semibold text-[#EAE6DF]">
                  WorldQuant BRAIN Alpha Researcher
                </p>
              </div>
            </div>
            <div className="border border-[#EAE6DF]/15 bg-[#0B0B0B] rounded-lg p-5">
              <p className="font-mono-ui text-[11px] uppercase tracking-[0.12em] text-[#9A968E] mb-1">
                Open-Source Focus
              </p>
              <p className="text-base font-semibold text-[#EAE6DF]">
                Apache Superset &amp; S-AI-Projects
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 02: SKILLS */}
      <section
        id="skills"
        className="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-28 border-t border-[#EAE6DF]/15"
      >
        <div className="mb-8 border-b border-[#EAE6DF]/15 pb-5 flex flex-col md:flex-row md:items-end md:justify-between gap-4">
          <div>
            <p className="font-mono-ui text-xs uppercase tracking-[0.16em] text-[#9A968E] mb-2">
              02 // SKILLS
            </p>
            <h2 className="font-bodoni text-4xl sm:text-5xl font-bold tracking-[-0.02em] text-[#EAE6DF]">
              Stack &amp; Craft
            </h2>
          </div>
          <p className="text-sm text-[#A39F96] max-w-md">
            Languages, frameworks, and platforms powering my builds—each linked directly to applied proof.
          </p>
        </div>

        {/* Moving Tech Marquee Strip */}
        <div className="mb-10 overflow-hidden border-y border-[#EAE6DF]/12 bg-[#080808] py-3">
          <div className="animate-marquee items-center gap-8 font-mono-ui text-xs uppercase tracking-[0.16em] text-[#9A968E]">
            {[
              'Python',
              'JavaScript',
              'Go',
              'React',
              'Three.js / WebGL2',
              'Groq API',
              'WorldQuant BRAIN',
              'Codeforces',
              'Apache Superset',
              'Vercel',
              'Python',
              'JavaScript',
              'Go',
              'React',
              'Three.js / WebGL2',
              'Groq API',
              'WorldQuant BRAIN',
              'Codeforces',
              'Apache Superset',
              'Vercel',
            ].map((item, idx) => (
              <span key={idx} className="inline-flex items-center gap-8 whitespace-nowrap">
                <span className="text-[#EAE6DF]/85 hover:text-white transition-colors">{item}</span>
                <span className="text-[#EAE6DF]/25">✦</span>
              </span>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
          {SKILLS_MATRIX.map((col) => (
            <div
              key={col.tag}
              className="group/card border border-[#EAE6DF]/15 bg-[#0B0B0B] rounded-lg p-5 flex flex-col transition-all duration-300 hover:-translate-y-1.5 hover:border-[#EAE6DF]/40 hover:shadow-[0_14px_36px_-16px_rgba(234,230,223,0.16)]"
            >
              <div className="flex items-center justify-between border-b border-[#EAE6DF]/12 pb-3.5 mb-4">
                <h3 className="font-mono-ui text-xs font-semibold uppercase tracking-[0.1em] text-[#EAE6DF]">
                  {col.title}
                </h3>
                <span className="font-mono-ui text-[11px] uppercase tracking-[0.08em] text-[#9A968E] group-hover/card:text-[#EAE6DF] transition-colors">
                  [{col.tag}]
                </span>
              </div>

              <ul className="space-y-4">
                {col.items.map((skill) => (
                  <li
                    key={skill.name}
                    className="group/row border-b border-[#EAE6DF]/8 pb-3.5 last:border-b-0 last:pb-0 transition-transform duration-200 hover:translate-x-1"
                  >
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <span className="text-sm font-semibold text-[#EAE6DF] group-hover/row:text-white transition-colors">
                        {skill.name}
                      </span>
                      <span
                        className={`shrink-0 inline-flex items-center gap-1.5 rounded border px-2 py-0.5 font-mono-ui text-[10px] uppercase tracking-[0.06em] ${
                          STATUS_BADGE_STYLE[skill.status] || 'border-[#EAE6DF]/20 text-[#B8B4AC]'
                        }`}
                      >
                        {skill.status === 'Active' && (
                          <span className="h-1.5 w-1.5 rounded-full bg-[#10B981] animate-pulse" />
                        )}
                        {skill.status}
                      </span>
                    </div>
                    <p className="text-xs leading-relaxed text-[#A39F96] mb-1.5">{skill.subtitle}</p>
                    {skill.links?.length > 0 && (
                      <div className="flex flex-wrap gap-x-3 gap-y-1">
                        {skill.links.map((lnk) => (
                          <a
                            key={lnk.label}
                            href={lnk.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 font-mono-ui text-[10px] text-[#EAE6DF]/80 hover:text-[#EAE6DF] underline decoration-[#EAE6DF]/25 underline-offset-2"
                          >
                            <span>{lnk.label}</span>
                            <span aria-hidden="true">↗</span>
                          </a>
                        ))}
                      </div>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 03: S&AI OPEN-SOURCE CONTRIBUTIONS */}
      <section
        id="sai-contributions"
        className="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-28 border-t border-[#EAE6DF]/15"
      >
        <SectionHeader
          index="03"
          label="S&AI OPEN-SOURCE CONTRIBUTIONS"
          title="S&AI Contributions"
        />

        <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border border-[#EAE6DF]/15 bg-[#0B0B0B] rounded-lg px-6 py-4 text-sm">
          <div className="flex items-center gap-2">
            <FolderIcon className="w-4 h-4 text-[#EAE6DF]" />
            <span className="font-mono-ui text-xs text-[#9A968E] uppercase tracking-[0.08em]">
              Repository:
            </span>
            <ExternalLink href={SAI_CONTRIBUTIONS.repoUrl}>
              {SAI_CONTRIBUTIONS.repoName}
            </ExternalLink>
          </div>
          <div className="flex items-center gap-4">
            <span className="rounded border border-[#10B981]/40 bg-[#10B981]/10 px-2.5 py-1 font-mono-ui text-[10px] uppercase tracking-[0.08em] text-[#6EE7B7]">
              {SAI_CONTRIBUTIONS.pullRequests.length} / {SAI_CONTRIBUTIONS.pullRequests.length} PRs Verified
            </span>
            <div className="flex items-center gap-2">
              <GitHubIcon className="w-4 h-4 text-[#EAE6DF]" />
              <span className="font-mono-ui text-xs text-[#9A968E] uppercase tracking-[0.08em]">
                GitHub Handle:
              </span>
              <ExternalLink href={SAI_CONTRIBUTIONS.githubUrl}>
                {SAI_CONTRIBUTIONS.githubHandle}
              </ExternalLink>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {SAI_CONTRIBUTIONS.pullRequests.map((pr) => (
            <TiltCard
              key={pr.label}
              className="border border-[#EAE6DF]/15 bg-[#0B0B0B]/90 backdrop-blur-sm rounded-lg p-6 flex flex-col justify-between gap-4 hover:border-[#EAE6DF]/40"
            >
              <article className="space-y-4">
                <div className="tilt-elevate flex flex-wrap items-center justify-between gap-2 border-b border-[#EAE6DF]/12 pb-3">
                  <ExternalLink
                    href={pr.prUrl}
                    icon={<GitHubIcon className="w-3.5 h-3.5" />}
                    className="font-mono-ui text-xs uppercase tracking-[0.1em]"
                  >
                    {pr.label}
                  </ExternalLink>
                  <span className="font-mono-ui text-[10px] text-[#9A968E]">
                    {pr.issueTag}
                  </span>
                </div>

                <div>
                  <p className="font-mono-ui text-[11px] uppercase tracking-[0.1em] text-[#9A968E] mb-1">
                    Task ID
                  </p>
                  <p className="font-mono-ui text-sm font-semibold text-[#EAE6DF]">{pr.taskId}</p>
                </div>

                <div>
                  <p className="font-mono-ui text-[11px] uppercase tracking-[0.1em] text-[#9A968E] mb-1">
                    Code Modifications
                  </p>
                  <p className="text-xs leading-relaxed text-[#C8C4BC]">{pr.modifications}</p>
                </div>

                <div>
                  <p className="font-mono-ui text-[11px] uppercase tracking-[0.1em] text-[#9A968E] mb-1">
                    Technical Rationale
                  </p>
                  <p className="text-xs leading-relaxed text-[#C8C4BC]">{pr.rationale}</p>
                </div>
              </article>
            </TiltCard>
          ))}
        </div>
      </section>

      {/* SECTION 04: PROJECTS */}
      <section
        id="projects"
        className="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-28 border-t border-[#EAE6DF]/15"
      >
        <div className="mb-10 md:mb-12 border-b border-[#EAE6DF]/15 pb-5 flex flex-col md:flex-row md:items-end md:justify-between gap-4">
          <div>
            <p className="font-mono-ui text-xs uppercase tracking-[0.16em] text-[#9A968E] mb-2">
              04 // PROJECTS
            </p>
            <h2 className="font-bodoni text-4xl sm:text-5xl font-bold tracking-[-0.02em] text-[#EAE6DF]">
              Shipped Work
            </h2>
          </div>
          <p className="text-sm text-[#A39F96] max-w-md">
            Production experiments, hackathon platforms, and interactive web builds—each linked to live deployments and source.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {PROJECTS.map((project) => (
            <TiltCard
              key={project.index}
              className="group/proj overflow-hidden border border-[#EAE6DF]/15 bg-[#0B0B0B]/90 backdrop-blur-sm rounded-lg p-6 md:p-8 flex flex-col justify-between gap-6 hover:border-[#EAE6DF]/45 hover:shadow-[0_18px_42px_-16px_rgba(234,230,223,0.18)]"
            >
              <span
                aria-hidden="true"
                className="absolute top-0 left-0 h-[2px] w-0 bg-gradient-to-r from-[#EAE6DF]/80 via-[#EAE6DF] to-transparent transition-all duration-500 group-hover/proj:w-full"
              />

              <article className="space-y-4">
                <div className="border-b border-[#EAE6DF]/12 pb-4">
                  <div className="tilt-elevate flex items-center justify-between gap-3 mb-1.5">
                    <p className="font-mono-ui text-xs uppercase tracking-[0.12em] text-[#9A968E]">
                      Build {project.index} / 04
                    </p>
                    <span className="inline-flex items-center gap-1.5 rounded border border-[#10B981]/35 bg-[#10B981]/10 px-2 py-0.5 font-mono-ui text-[10px] uppercase tracking-[0.08em] text-[#6EE7B7]">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#10B981] animate-pulse" />
                      Live
                    </span>
                  </div>
                  <h3 className="font-bodoni text-2xl sm:text-3xl font-bold text-[#EAE6DF] group-hover/proj:text-white transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-sm text-[#A39F96] mt-1">{project.subtitle}</p>
                </div>

                <div className="text-sm">
                  <span className="font-mono-ui text-xs text-[#9A968E] uppercase tracking-[0.08em] mr-2">
                    Role:
                  </span>
                  <span className="font-medium text-[#EAE6DF]">{project.role}</span>
                </div>

                <div className="space-y-2.5 text-sm leading-[1.7] text-[#D8D4CC]">
                  <div>
                    <span className="font-mono-ui text-[11px] uppercase tracking-[0.1em] text-[#9A968E] block mb-0.5">
                      Problem Statement
                    </span>
                    <p>{project.problem}</p>
                  </div>
                  <div>
                    <span className="font-mono-ui text-[11px] uppercase tracking-[0.1em] text-[#9A968E] block mb-0.5">
                      Solution Architecture
                    </span>
                    <p>{project.architecture}</p>
                  </div>
                </div>

                <div className="tilt-elevate pt-1">
                  <p className="font-mono-ui text-[11px] uppercase tracking-[0.1em] text-[#9A968E] mb-2">
                    Tech Stack
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded border border-[#EAE6DF]/15 bg-[#121212] px-2.5 py-1 font-mono-ui text-xs text-[#EAE6DF] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#EAE6DF]/45"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </article>

              <div className="tilt-elevate flex flex-wrap items-center gap-6 pt-4 border-t border-[#EAE6DF]/12">
                <ExternalLink href={project.live} icon={<GlobeIcon className="w-4 h-4" />}>
                  Live Demo
                </ExternalLink>
                <ExternalLink href={project.github} icon={<GitHubIcon className="w-4 h-4" />}>
                  GitHub
                </ExternalLink>
              </div>
            </TiltCard>
          ))}
        </div>
      </section>

      {/* SECTION 05: QUANTITATIVE RESEARCH */}
      <section
        id="worldquant"
        className="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-28 border-t border-[#EAE6DF]/15"
      >
        <div className="mb-10 md:mb-12 border-b border-[#EAE6DF]/15 pb-5 flex flex-col md:flex-row md:items-end md:justify-between gap-4">
          <div>
            <p className="font-mono-ui text-xs uppercase tracking-[0.16em] text-[#9A968E] mb-2">
              05 // QUANTITATIVE RESEARCH
            </p>
            <h2 className="font-bodoni text-4xl sm:text-5xl font-bold tracking-[-0.02em] text-[#EAE6DF]">
              WorldQuant BRAIN
            </h2>
          </div>
          <ExternalLink
            href={WORLDQUANT_ACHIEVEMENTS.profileUrl}
            icon={<WorldQuantIcon className="w-4 h-4 text-[#10B981]" />}
          >
            View Performance Profile
          </ExternalLink>
        </div>

        <div className="mb-8 border border-[#EAE6DF]/15 bg-[#0B0B0B] rounded-lg p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2.5">
              <WorldQuantIcon className="w-4 h-4 text-[#10B981]" />
              <h3 className="text-base font-semibold text-[#EAE6DF]">
                {WORLDQUANT_ACHIEVEMENTS.role}
              </h3>
            </div>
            <p className="text-sm text-[#C8C4BC]">{WORLDQUANT_ACHIEVEMENTS.summary}</p>
          </div>
          <span className="shrink-0 self-start sm:self-center inline-flex items-center gap-1.5 rounded border border-[#10B981]/50 bg-[#10B981]/10 px-2.5 py-1 font-mono-ui text-[10px] uppercase tracking-[0.08em] text-[#6EE7B7]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#10B981] animate-pulse" />
            ACTIVE
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {WORLDQUANT_ACHIEVEMENTS.certificates.map((cert) => {
            const tierStyle =
              cert.tier === 'GOLD'
                ? 'border-[#EAB308]/40 hover:border-[#EAB308]/75 text-[#FDE047]'
                : cert.tier === 'SILVER'
                  ? 'border-[#D1D5DB]/35 hover:border-[#D1D5DB]/70 text-[#E5E7EB]'
                  : 'border-[#D97706]/40 hover:border-[#D97706]/75 text-[#FDBA74]';

            return (
              <TiltCard
                key={cert.tier}
                className={`border bg-[#0B0B0B]/90 backdrop-blur-sm rounded-lg p-6 flex flex-col justify-between gap-5 ${tierStyle}`}
              >
                <article className="space-y-3">
                  <div className="tilt-elevate flex items-center justify-between border-b border-[#EAE6DF]/12 pb-3">
                    <span className="font-mono-ui text-xs font-semibold uppercase tracking-[0.12em]">
                      {cert.level}
                    </span>
                    <AwardIcon className="w-4 h-4" />
                  </div>
                  <p className="font-mono-ui text-[11px] uppercase tracking-[0.1em] text-[#9A968E]">
                    {cert.program}
                  </p>
                  <h3 className="text-base font-semibold text-[#EAE6DF]">{cert.title}</h3>
                  <p className="text-xs text-[#A39F96]">{cert.authorizedBy}</p>
                </article>

                <div className="tilt-elevate pt-3 border-t border-[#EAE6DF]/10">
                  <ExternalLink href={cert.pdfUrl}>View Certificate PDF</ExternalLink>
                </div>
              </TiltCard>
            );
          })}
        </div>
      </section>

      {/* SECTION 06: ACHIEVEMENTS & COMPETITIONS */}
      <section
        id="achievements"
        className="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-28 border-t border-[#EAE6DF]/15"
      >
        <SectionHeader
          index="06"
          label="ACHIEVEMENTS & COMPETITIONS"
          title="Achievements & Competitions"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {ACHIEVEMENTS.map((item, idx) => (
            <TiltCard
              key={item.title}
              className={`border bg-[#0B0B0B]/90 backdrop-blur-sm rounded-lg p-5 flex flex-col justify-between gap-4 hover:border-[#EAE6DF]/40 ${
                idx === 0 ? 'border-[#EAB308]/35' : 'border-[#EAE6DF]/15'
              }`}
            >
              <div className="space-y-2">
                <div className="tilt-elevate flex items-start justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    {getAchievementIcon(item.title)}
                    <h3 className="text-base font-semibold text-[#EAE6DF]">{item.title}</h3>
                  </div>
                  <span
                    className={`shrink-0 rounded border px-2 py-0.5 font-mono-ui text-[10px] uppercase tracking-[0.08em] ${
                      STATUS_BADGE_STYLE[item.badge] || 'border-[#EAE6DF]/25 text-[#EAE6DF]'
                    }`}
                  >
                    {item.badge}
                  </span>
                </div>
                {item.meta && (
                  <p className="font-mono-ui text-[11px] uppercase tracking-[0.08em] text-[#9A968E]">
                    {item.meta}
                  </p>
                )}
                {item.role && (
                  <p className="text-xs font-medium text-[#EAE6DF]">{item.role}</p>
                )}
                <p className="text-sm leading-relaxed text-[#C8C4BC]">{item.description}</p>
              </div>

              <div className="tilt-elevate pt-3 border-t border-[#EAE6DF]/10 flex flex-wrap items-center gap-5">
                {item.links ? (
                  item.links.map((lnk) => (
                    <ExternalLink key={lnk.label} href={lnk.href}>
                      {lnk.label}
                    </ExternalLink>
                  ))
                ) : (
                  <ExternalLink href={item.sourceUrl}>{item.sourceLabel}</ExternalLink>
                )}
              </div>
            </TiltCard>
          ))}
        </div>
      </section>

      {/* SECTION 07: CAMPUS CLUBS */}
      <section
        id="clubs"
        className="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-28 border-t border-[#EAE6DF]/15"
      >
        <SectionHeader
          index="07"
          label="CAMPUS CLUBS"
          title="Campus Clubs"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {SOCIETIES.map((soc) => (
            <div
              key={soc.name}
              className="border border-[#EAE6DF]/15 bg-[#0B0B0B] rounded-lg p-5 space-y-2 transition-all duration-300 hover:-translate-y-1 hover:border-[#EAE6DF]/40"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <UsersIcon className="w-4 h-4 text-[#3B82F6]" />
                  <h3 className="text-base font-semibold text-[#EAE6DF]">{soc.name}</h3>
                </div>
                <span
                  className={`shrink-0 rounded border px-2 py-0.5 font-mono-ui text-[10px] uppercase tracking-[0.08em] ${STATUS_BADGE_STYLE.MEMBER}`}
                >
                  {soc.badge}
                </span>
              </div>
              <p className="text-sm leading-relaxed text-[#C8C4BC]">{soc.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 08: EDUCATION */}
      <section
        id="education"
        className="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-28 border-t border-[#EAE6DF]/15"
      >
        <SectionHeader
          index="08"
          label="ACADEMIC TIMELINE"
          title="Education"
        />

        <EducationTimeline />
      </section>

      {/* SECTION 09: CONTACT */}
      <footer
        id="contact"
        className="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-28 border-t border-[#EAE6DF]/15"
      >
        <SectionHeader index="09" label="CONTACT" title="Contact" />

        <ContactPanel />

        <div className="mt-16 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border-t border-[#EAE6DF]/12 pt-8 font-mono-ui text-xs uppercase tracking-[0.1em] text-[#777777]">
          <span>© 2026 KUMAR DIPANKAR SAHOO</span>
          <span>RAW WEBGL2 + REACT + TAILWIND CSS</span>
        </div>
      </footer>
    </main>
  );
}
