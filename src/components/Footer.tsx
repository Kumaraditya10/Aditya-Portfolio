import { ArrowUp, ArrowUpRight } from 'lucide-react';
import { profileData } from '../data/profile';
import { socialLinks } from '../data/socialLinks';

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const activeSocials = socialLinks.filter((link) => Boolean(link.url.trim()));

  return (
    <footer className="border-t border-white/10 bg-[#0B1220] py-12">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-8 px-5 sm:flex-row sm:items-end sm:px-8 lg:px-10">
        <div>
          <p className="font-display text-base font-bold tracking-[0.14em] text-[#F5F7FA]">
            {profileData.wordmark}
          </p>
          <p className="mt-2 font-mono text-[11px] tracking-[0.12em] text-[#929CAB]">
            JAVA FULL STACK DEVELOPER | AI APPLICATION DEVELOPER
          </p>
          <p className="mt-1.5 font-mono text-[11px] tracking-[0.12em] text-[#929CAB]/80">
            DELHI, INDIA
          </p>
        </div>

        <div className="flex flex-col items-start gap-5 sm:items-end">
          {activeSocials.length > 0 && (
            <div className="flex flex-wrap items-center gap-5">
              {activeSocials.map((link) => (
                <a
                  key={link.id}
                  href={link.url}
                  target={link.id === 'email' ? undefined : '_blank'}
                  rel={link.id === 'email' ? undefined : 'noopener noreferrer'}
                  className="inline-flex items-center gap-1 font-mono text-xs text-[#929CAB] transition-colors hover:text-[#55D6E8]"
                >
                  <span>{link.label}</span>
                  <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                </a>
              ))}
            </div>
          )}

          <div className="flex flex-wrap items-center gap-6">
            <p className="font-mono text-xs text-[#929CAB]">© 2026 {profileData.name}.</p>
            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Scroll back to top"
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-md border border-white/10 bg-[#101827] px-3.5 py-2 font-mono text-xs text-[#F5F7FA] transition-colors hover:border-[#55D6E8]/50 hover:text-[#55D6E8]"
            >
              <span>Top</span>
              <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
