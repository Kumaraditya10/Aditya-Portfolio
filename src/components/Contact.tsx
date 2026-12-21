import { useEffect, useState, type FormEvent } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Check, Copy, Github, Linkedin, Send, X } from 'lucide-react';
import { profileData } from '../data/profile';
import { socialLinks, type SocialLink } from '../data/socialLinks';

function XLogo({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

const CONTACT_SOCIAL_IDS: SocialLink['id'][] = ['linkedin', 'github', 'x'];

export function Contact() {
  const [copied, setCopied] = useState(false);
  const [composerOpen, setComposerOpen] = useState(false);
  const [pendingNotice, setPendingNotice] = useState<string | null>(null);
  const [senderName, setSenderName] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');

  const featuredSocials = CONTACT_SOCIAL_IDS.map((id) =>
    socialLinks.find((link) => link.id === id)
  ).filter((link): link is SocialLink => Boolean(link));

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setComposerOpen(false);
      }
    };
    if (composerOpen) {
      document.addEventListener('keydown', onKeyDown);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [composerOpen]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profileData.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      window.location.href = `mailto:${profileData.email}`;
    }
  };

  const handleComposeSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const mailSubject = subject.trim() || `Hello from ${senderName.trim() || 'a visitor'}`;
    const bodyLines = [
      message.trim() || 'Hi Aditya,',
      '',
      senderName.trim() ? `— ${senderName.trim()}` : '',
    ].filter(Boolean);
    const href = `mailto:${profileData.email}?subject=${encodeURIComponent(
      mailSubject
    )}&body=${encodeURIComponent(bodyLines.join('\n'))}`;
    window.location.href = href;
    setComposerOpen(false);
    setSenderName('');
    setSubject('');
    setMessage('');
  };

  const renderSocialIcon = (id: SocialLink['id']) => {
    if (id === 'linkedin') return <Linkedin className="h-5 w-5" aria-hidden="true" />;
    if (id === 'github') return <Github className="h-5 w-5" aria-hidden="true" />;
    return <XLogo className="h-[18px] w-[18px]" />;
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="bg-[#080D18] py-24 sm:py-32 lg:py-36"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          <p className="font-mono text-xs tracking-[0.16em] text-[#55D6E8] tabular-nums">
            <span>06</span>
            <span className="mx-2 text-white/25" aria-hidden="true">
              /
            </span>
            <span className="uppercase text-[#929CAB]">Contact</span>
          </p>

          <h2
            id="contact-heading"
            className="mt-5 max-w-4xl font-display text-[clamp(2.5rem,6vw,5rem)] font-bold leading-[1.0] tracking-[-0.038em] text-[#F5F7FA]"
          >
            Let&apos;s Build Something <span className="text-[#3978FF]">Together</span>.
          </h2>

          <p className="mt-6 max-w-2xl text-base leading-[1.72] text-[#929CAB] sm:text-[17px]">
            Interested in connecting about full-stack development, backend engineering, AI-powered
            applications, or exciting technology opportunities? Let&apos;s connect.
          </p>

          {/* Monumental interactive email anchor */}
          <a
            href={`mailto:${profileData.email}`}
            className="group mt-10 inline-flex flex-wrap items-center gap-3 border-b border-white/15 pb-3 font-display text-[clamp(1.25rem,3.4vw,2.6rem)] font-semibold tracking-[-0.025em] text-[#F5F7FA] transition-colors duration-200 hover:border-[#55D6E8] hover:text-[#55D6E8]"
          >
            <span className="break-all sm:break-normal">{profileData.email}</span>
            <ArrowUpRight
              className="h-6 w-6 shrink-0 text-[#3978FF] transition-transform duration-200 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-[#55D6E8] sm:h-8 sm:w-8"
              aria-hidden="true"
            />
          </a>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <a
              href={`mailto:${profileData.email}`}
              className="inline-flex min-h-[48px] items-center justify-center gap-2 whitespace-nowrap rounded-md bg-[#3978FF] px-6 py-3 text-sm font-semibold text-[#F5F7FA] transition-colors duration-150 hover:bg-[#2E67E6]"
            >
              <span>Let&apos;s Talk</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex min-h-[48px] items-center justify-center gap-2 whitespace-nowrap rounded-md border border-white/15 bg-[#101827] px-5 py-3 text-sm font-medium text-[#F5F7FA] transition-colors duration-150 hover:border-[#55D6E8]/55 hover:text-[#55D6E8]"
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4 text-[#55D6E8]" aria-hidden="true" />
                  <span>Email Copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4" aria-hidden="true" />
                  <span>Copy Email</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => setComposerOpen(true)}
              className="inline-flex min-h-[48px] items-center gap-2 whitespace-nowrap px-2 text-sm font-medium text-[#929CAB] underline decoration-white/20 underline-offset-4 transition-colors hover:text-[#F5F7FA] hover:decoration-[#55D6E8]"
            >
              <Send className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Compose Brief Note</span>
            </button>
          </div>

          {/* LinkedIn, GitHub & X options with logos */}
          <div className="mt-14 border-t border-white/10 pt-8">
            <p className="font-mono text-[11px] tracking-[0.14em] uppercase text-[#929CAB]">
              Connect on Social
            </p>
            <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-3">
              {featuredSocials.map((link) => {
                const hasUrl = Boolean(link.url.trim());
                const baseClasses =
                  'group flex min-h-[58px] items-center justify-between gap-4 rounded-lg border border-white/10 bg-[#101827] px-5 py-3.5 text-[#F5F7FA] transition-colors duration-150 hover:border-[#3978FF]/60 hover:bg-[#131D2D]';

                if (hasUrl) {
                  return (
                    <a
                      key={link.id}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={baseClasses}
                    >
                      <span className="inline-flex items-center gap-3.5">
                        <span className="text-[#55D6E8] transition-colors group-hover:text-[#F5F7FA]">
                          {renderSocialIcon(link.id)}
                        </span>
                        <span className="font-display text-base font-semibold">
                          {link.label}
                        </span>
                      </span>
                      <ArrowUpRight
                        className="h-4 w-4 shrink-0 text-[#929CAB] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#55D6E8]"
                        aria-hidden="true"
                      />
                    </a>
                  );
                }

                return (
                  <button
                    key={link.id}
                    type="button"
                    onClick={() =>
                      setPendingNotice(
                        `${link.label} profile URL is not linked yet. Reach out directly via email at ${profileData.email}.`
                      )
                    }
                    className={`${baseClasses} w-full text-left`}
                  >
                    <span className="inline-flex items-center gap-3.5">
                      <span className="text-[#55D6E8] transition-colors group-hover:text-[#F5F7FA]">
                        {renderSocialIcon(link.id)}
                      </span>
                      <span className="font-display text-base font-semibold">
                        {link.label}
                      </span>
                    </span>
                    <ArrowUpRight
                      className="h-4 w-4 shrink-0 text-[#929CAB] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#55D6E8]"
                      aria-hidden="true"
                    />
                  </button>
                );
              })}
            </div>

            <AnimatePresence>
              {pendingNotice && (
                <motion.div
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.2 }}
                  role="status"
                  className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-lg border border-white/10 bg-[#0B1220] px-4 py-3 text-xs text-[#929CAB]"
                >
                  <span>{pendingNotice}</span>
                  <div className="flex items-center gap-3">
                    <a
                      href={`mailto:${profileData.email}`}
                      className="font-medium text-[#55D6E8] hover:underline"
                    >
                      Email Aditya
                    </a>
                    <button
                      type="button"
                      onClick={() => setPendingNotice(null)}
                      aria-label="Dismiss notice"
                      className="text-[#929CAB] hover:text-[#F5F7FA]"
                    >
                      <X className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </div>

      {/* Brief email draft modal */}
      <AnimatePresence>
        {composerOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setComposerOpen(false)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#050810]/85 p-4 backdrop-blur-sm"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="compose-modal-title"
              initial={{ opacity: 0, y: 18, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.98 }}
              transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-lg rounded-xl border border-white/15 bg-[#0B1220] p-6 sm:p-8"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="font-mono text-xs text-[#55D6E8]">Draft Email</p>
                  <h3
                    id="compose-modal-title"
                    className="mt-1 font-display text-2xl font-semibold text-[#F5F7FA]"
                  >
                    Send a note to Aditya
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setComposerOpen(false)}
                  aria-label="Close message composer"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-white/10 bg-[#131D2D] text-[#F5F7FA] hover:border-white/25"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              <form onSubmit={handleComposeSubmit} className="mt-6 space-y-4">
                <div>
                  <label
                    htmlFor="composer-name"
                    className="block font-mono text-[11px] tracking-[0.1em] text-[#929CAB]"
                  >
                    Your Name
                  </label>
                  <input
                    id="composer-name"
                    type="text"
                    value={senderName}
                    onChange={(e) => setSenderName(e.target.value)}
                    placeholder="Alex Morgan"
                    className="mt-1.5 w-full rounded-md border border-white/15 bg-[#101827] px-3.5 py-2.5 text-sm text-[#F5F7FA] placeholder:text-[#929CAB]/50 focus:border-[#3978FF] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="composer-subject"
                    className="block font-mono text-[11px] tracking-[0.1em] text-[#929CAB]"
                  >
                    Subject
                  </label>
                  <input
                    id="composer-subject"
                    type="text"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder="Full stack engineering conversation"
                    className="mt-1.5 w-full rounded-md border border-white/15 bg-[#101827] px-3.5 py-2.5 text-sm text-[#F5F7FA] placeholder:text-[#929CAB]/50 focus:border-[#3978FF] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="composer-message"
                    className="block font-mono text-[11px] tracking-[0.1em] text-[#929CAB]"
                  >
                    Message
                  </label>
                  <textarea
                    id="composer-message"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share a brief note about the role, project, or idea you'd like to discuss."
                    className="mt-1.5 w-full rounded-md border border-white/15 bg-[#101827] px-3.5 py-2.5 text-sm text-[#F5F7FA] placeholder:text-[#929CAB]/50 focus:border-[#3978FF] focus:outline-none"
                  />
                </div>

                <div className="flex items-center justify-end gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setComposerOpen(false)}
                    className="rounded-md px-4 py-2.5 text-xs font-medium text-[#929CAB] hover:text-[#F5F7FA]"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 rounded-md bg-[#3978FF] px-5 py-2.5 text-xs font-semibold text-[#F5F7FA] transition-colors hover:bg-[#2E67E6]"
                  >
                    <span>Open in Mail App</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
