import { useState } from 'react';
import {
  CodeforcesIcon,
  CopyIcon,
  GitHubIcon,
  LinkedInIcon,
  MailIcon,
  SendIcon,
  WorldQuantIcon,
} from './Icons';

const CHANNELS = [
  {
    label: 'GitHub',
    handle: '@Dipankar0111',
    href: 'https://github.com/Dipankar0111',
    icon: <GitHubIcon className="w-4 h-4 text-[#EAE6DF]" />,
  },
  {
    label: 'LinkedIn',
    handle: 'Kumar Dipankar Sahoo',
    href: 'https://www.linkedin.com/in/kumar-dipankar-sahoo-6805a6422',
    icon: <LinkedInIcon className="w-4 h-4 text-[#EAE6DF]" />,
  },
  {
    label: 'Codeforces',
    handle: 'Kumar_Sahoo1',
    href: 'https://codeforces.com/profile/Kumar_Sahoo1',
    icon: <CodeforcesIcon className="w-4 h-4 text-[#F97316]" />,
  },
  {
    label: 'WorldQuant BRAIN',
    handle: 'Performance Profile',
    href: 'https://platform.worldquantbrain.com/profile/performance',
    icon: <WorldQuantIcon className="w-4 h-4 text-[#10B981]" />,
  },
  {
    label: 'College Email',
    handle: 'e26b07f0549@adypu.edu.in',
    href: 'mailto:e26b07f0549@adypu.edu.in',
    icon: <MailIcon className="w-4 h-4 text-[#EAE6DF]" />,
  },
];

const QUICK_TOPICS = [
  'Software / AI Internship',
  'Open Source Collaboration',
  'WebGL2 / 3D Build',
  'Quant Research',
];

export default function ContactPanel() {
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState('');
  const [replyEmail, setReplyEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);

  const primaryEmail = 'sahookumar657@gmail.com';

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(primaryEmail);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const finalSubject = subject.trim() || `Portfolio Inquiry from ${name.trim() || 'Visitor'}`;
    const bodyLines = [
      `Hi Kumar Dipankar,`,
      '',
      message.trim(),
      '',
      `---`,
      `From: ${name.trim()}`,
      replyEmail.trim() ? `Reply-To: ${replyEmail.trim()}` : '',
    ]
      .filter(Boolean)
      .join('\n');

    window.location.href = `mailto:${primaryEmail}?subject=${encodeURIComponent(
      finalSubject
    )}&body=${encodeURIComponent(bodyLines)}`;
    setSent(true);
    setTimeout(() => setSent(false), 3000);
  };

  return (
    <div className="relative overflow-hidden border border-[#EAE6DF]/18 bg-[#0B0B0B] rounded-xl p-6 sm:p-8 md:p-10 shadow-[0_24px_70px_-24px_rgba(234,230,223,0.12)]">
      {/* Subtle animated top border beam */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#EAE6DF]/55 to-transparent"
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
        {/* LEFT COLUMN: Direct Email + Production Channels */}
        <div className="lg:col-span-5 flex flex-col justify-between gap-8 lg:border-r lg:border-[#EAE6DF]/10 lg:pr-8">
          <div className="space-y-6">
            <div>
              <p className="font-mono-ui text-[11px] uppercase tracking-[0.14em] text-[#9A968E] mb-2">
                Direct Email
              </p>
              <a
                href={`mailto:${primaryEmail}`}
                className="font-bodoni text-2xl sm:text-[26px] text-[#EAE6DF] hover:text-white transition-colors break-all block"
              >
                {primaryEmail}
              </a>

              <button
                type="button"
                onClick={handleCopy}
                className="mt-3 inline-flex items-center gap-2 border border-[#EAE6DF]/20 bg-[#121212] px-3.5 py-2 rounded font-mono-ui text-[11px] uppercase tracking-[0.1em] text-[#EAE6DF] hover:border-[#EAE6DF]/55 hover:bg-[#181818] active:scale-[0.98] transition-all cursor-pointer"
              >
                <CopyIcon className="w-3.5 h-3.5" />
                <span>{copied ? 'Copied to Clipboard ✓' : 'Copy Address'}</span>
              </button>
            </div>

            <div>
              <p className="font-mono-ui text-[11px] uppercase tracking-[0.14em] text-[#9A968E] mb-3">
                Production Channels
              </p>
              <div className="space-y-2.5">
                {CHANNELS.map((ch) => {
                  const isMail = ch.href.startsWith('mailto:');
                  return (
                    <a
                      key={ch.label}
                      href={ch.href}
                      target={isMail ? undefined : '_blank'}
                      rel={isMail ? undefined : 'noopener noreferrer'}
                      className="group/ch flex items-center justify-between border border-[#EAE6DF]/12 bg-[#0E0E0E] rounded-md px-4 py-3 transition-all duration-200 hover:translate-x-1 hover:border-[#EAE6DF]/40 hover:bg-[#141414]"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span className="shrink-0">{ch.icon}</span>
                        <div className="min-w-0">
                          <p className="text-xs font-semibold text-[#EAE6DF]">{ch.label}</p>
                          <p className="font-mono-ui text-[11px] text-[#8A8A8A] truncate">
                            {ch.handle}
                          </p>
                        </div>
                      </div>
                      <span
                        aria-hidden="true"
                        className="text-xs text-[#8A8A8A] group-hover/ch:text-[#EAE6DF] group-hover/ch:translate-x-0.5 group-hover/ch:-translate-y-0.5 transition-transform"
                      >
                        ↗
                      </span>
                    </a>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2.5 pt-2 font-mono-ui text-[11px] text-[#8A8A8A]">
            <span className="h-2 w-2 rounded-full bg-[#10B981] animate-pulse shrink-0" />
            <span>Pune, India · Open to Software &amp; AI/ML Internships</span>
          </div>
        </div>

        {/* RIGHT COLUMN: Send a Note Composer */}
        <form onSubmit={handleSubmit} className="lg:col-span-7 flex flex-col justify-between gap-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="font-mono-ui text-xs uppercase tracking-[0.14em] text-[#EAE6DF]">
              Send a Note
            </p>
            <span className="font-mono-ui text-[11px] text-[#8A8A8A]">
              Opens pre-filled email draft
            </span>
          </div>

          {/* Quick-fill animated topic chips */}
          <div className="flex flex-wrap gap-2">
            {QUICK_TOPICS.map((topic) => (
              <button
                key={topic}
                type="button"
                onClick={() => setSubject(topic)}
                className={`rounded-full border px-3 py-1 font-mono-ui text-[10px] uppercase tracking-[0.08em] transition-all cursor-pointer ${
                  subject === topic
                    ? 'border-[#EAE6DF] bg-[#EAE6DF] text-[#050505] font-semibold'
                    : 'border-[#EAE6DF]/15 bg-[#111111] text-[#A39F96] hover:border-[#EAE6DF]/45 hover:text-[#EAE6DF]'
                }`}
              >
                {topic}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <label className="block">
              <span className="font-mono-ui text-[10px] uppercase tracking-[0.12em] text-[#9A968E] block mb-1.5">
                Your Name *
              </span>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your Name"
                className="w-full rounded-md border border-[#EAE6DF]/15 bg-[#080808] px-3.5 py-2.5 text-sm text-[#EAE6DF] placeholder:text-[#555555] focus:border-[#EAE6DF]/60 focus:outline-none transition-colors"
              />
            </label>

            <label className="block">
              <span className="font-mono-ui text-[10px] uppercase tracking-[0.12em] text-[#9A968E] block mb-1.5">
                Reply Email (Optional)
              </span>
              <input
                type="email"
                value={replyEmail}
                onChange={(e) => setReplyEmail(e.target.value)}
                placeholder="you@domain.com"
                className="w-full rounded-md border border-[#EAE6DF]/15 bg-[#080808] px-3.5 py-2.5 text-sm text-[#EAE6DF] placeholder:text-[#555555] focus:border-[#EAE6DF]/60 focus:outline-none transition-colors"
              />
            </label>
          </div>

          <label className="block">
            <span className="font-mono-ui text-[10px] uppercase tracking-[0.12em] text-[#9A968E] block mb-1.5">
              Subject
            </span>
            <input
              type="text"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              placeholder="Internship / Collaboration / Engineering Inquiry"
              className="w-full rounded-md border border-[#EAE6DF]/15 bg-[#080808] px-3.5 py-2.5 text-sm text-[#EAE6DF] placeholder:text-[#555555] focus:border-[#EAE6DF]/60 focus:outline-none transition-colors"
            />
          </label>

          <label className="block">
            <span className="font-mono-ui text-[10px] uppercase tracking-[0.12em] text-[#9A968E] block mb-1.5">
              Message *
            </span>
            <textarea
              required
              rows={5}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Share what you're building or the opportunity you'd like to discuss..."
              className="w-full resize-y rounded-md border border-[#EAE6DF]/15 bg-[#080808] px-3.5 py-2.5 text-sm text-[#EAE6DF] placeholder:text-[#555555] focus:border-[#EAE6DF]/60 focus:outline-none transition-colors"
            />
          </label>

          <div className="pt-1 flex flex-wrap items-center gap-4">
            <button
              type="submit"
              className="group/btn inline-flex items-center gap-2.5 rounded-md bg-[#EAE6DF] px-5 py-3 font-mono-ui text-xs font-semibold uppercase tracking-[0.1em] text-[#050505] hover:bg-white active:scale-[0.99] transition-all cursor-pointer"
            >
              <SendIcon className="w-4 h-4 transition-transform duration-200 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
              <span>{sent ? 'Opening Email Draft...' : 'Start Conversation'}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
