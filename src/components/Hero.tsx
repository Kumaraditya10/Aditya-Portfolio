import { motion } from 'framer-motion';
import { ArrowDown, ArrowUpRight, Download, Mail } from 'lucide-react';
import { educationData } from '../data/education';
import { profileData } from '../data/profile';

export function Hero() {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const hasResume = Boolean(profileData.resumeUrl.trim());
  const resumeRequestHref = `mailto:${profileData.email}?subject=${encodeURIComponent(
    'Resume Request — Aditya Kumar'
  )}`;
  const primaryEducation = educationData[0];

  return (
    <section
      id="home"
      aria-label="Introduction"
      className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden border-b border-white/10 bg-[#080D18] pt-28 pb-10 sm:pt-32 lg:pt-36"
    >
      {/* Dramatic editorial portrait backdrop with seamless cobalt-slate multiply blend */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden select-none"
      >
        <div className="absolute inset-y-0 right-0 isolate w-full opacity-35 sm:w-[70%] sm:opacity-55 lg:right-[1%] lg:w-[48%] lg:opacity-85">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_62%_72%_at_50%_38%,#7499D1_0%,#244277_38%,#0C1526_68%,#080D18_92%)]" />
          <img
            src={profileData.portraitImage}
            alt=""
            loading="eager"
            referrerPolicy="no-referrer"
            className="relative h-full w-full object-cover object-top mix-blend-multiply grayscale-[30%] contrast-[1.08] brightness-[1.18]"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#080D18] via-[#080D18]/28 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-l from-[#080D18]/92 via-transparent to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#080D18] via-[#080D18]/25 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-b from-[#080D18]/80 via-transparent to-transparent" />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-[#080D18]/92 via-[#080D18]/52 to-transparent lg:via-[#080D18]/28" />
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 editorial-grid opacity-65"
      />

      {/* Top monumental headline block */}
      <div className="relative z-10 mx-auto my-auto w-full max-w-6xl px-5 py-8 sm:px-8 lg:px-10">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="font-mono text-[11px] tracking-[0.2em] uppercase text-[#55D6E8] sm:text-xs"
        >
          <span>Java Full Stack Developer</span>
          <span className="mx-2.5 text-white/25" aria-hidden="true">
            ·
          </span>
          <span className="text-[#929CAB]">AI Application Builder</span>
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          className="mt-6 max-w-4xl font-display text-[clamp(2.9rem,7.2vw,6.15rem)] font-bold leading-[0.95] tracking-[-0.04em] text-[#F5F7FA]"
        >
          Full Stack <span className="text-[#3978FF]">Engineering</span>
          <br />
          powered by <span className="text-[#55D6E8]">AI</span>.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="mt-8 max-w-xl text-base leading-[1.72] text-[#F5F7FA]/80 sm:text-[17px]"
        >
          {profileData.heroIntro}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="mt-10 flex flex-wrap items-center gap-4"
        >
          <a
            href="#projects"
            onClick={(e) => {
              e.preventDefault();
              scrollTo('projects');
            }}
            className="inline-flex min-h-[48px] items-center justify-center gap-2 whitespace-nowrap rounded-md bg-[#3978FF] px-6 py-3 text-[13px] font-semibold tracking-[0.02em] text-[#F5F7FA] transition-colors duration-150 hover:bg-[#2E67E6]"
          >
            <span>Explore My Work</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>

          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              scrollTo('contact');
            }}
            className="inline-flex min-h-[48px] items-center justify-center gap-2 whitespace-nowrap rounded-md border border-white/15 bg-[#101827]/85 px-6 py-3 text-[13px] font-semibold tracking-[0.02em] text-[#F5F7FA] backdrop-blur-sm transition-colors duration-150 hover:border-[#55D6E8]/55 hover:text-[#55D6E8]"
          >
            <span>Let&apos;s Connect</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>

          {hasResume ? (
            <a
              href={profileData.resumeUrl}
              download
              className="inline-flex min-h-[48px] items-center gap-2 whitespace-nowrap px-2 text-[13px] font-medium text-[#929CAB] underline decoration-white/25 underline-offset-4 transition-colors duration-150 hover:text-[#F5F7FA] hover:decoration-[#55D6E8]"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>Download Resume</span>
            </a>
          ) : (
            <a
              href={resumeRequestHref}
              className="inline-flex min-h-[48px] items-center gap-2 whitespace-nowrap px-2 text-[13px] font-medium text-[#929CAB] underline decoration-white/25 underline-offset-4 transition-colors duration-150 hover:text-[#F5F7FA] hover:decoration-[#55D6E8]"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              <span>Download Resume</span>
            </a>
          )}
        </motion.div>
      </div>

      {/* Bottom full-width editorial meta bar */}
      <div className="relative z-10 mx-auto w-full max-w-6xl px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-6 sm:flex-row sm:items-center">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-[11px] tracking-[0.12em] uppercase text-[#929CAB]">
            <span>{profileData.location}</span>
            <span className="text-white/25" aria-hidden="true">
              ·
            </span>
            <span>B.Tech CSE ({primaryEducation.duration.replace('October ', '').replace('June ', '')})</span>
            <span className="hidden text-white/25 sm:inline" aria-hidden="true">
              ·
            </span>
            <span className="hidden text-[#F5F7FA]/80 sm:inline">Aditya Kumar</span>
          </div>

          <a
            href="#about"
            onClick={(e) => {
              e.preventDefault();
              scrollTo('about');
            }}
            className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.14em] uppercase text-[#929CAB] transition-colors hover:text-[#55D6E8]"
          >
            <span>Scroll</span>
            <motion.span
              animate={{ y: [0, 4, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            >
              <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
            </motion.span>
          </a>
        </div>
      </div>
    </section>
  );
}
