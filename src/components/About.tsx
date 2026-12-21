import { motion } from 'framer-motion';
import { profileData } from '../data/profile';
import { SectionHeader } from './SectionHeader';

export function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative overflow-hidden border-b border-white/10 bg-[#0B1220] py-24 sm:py-32 lg:py-36"
    >
      {/* Blended personal portrait background layer */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden select-none"
      >
        <div className="absolute inset-y-0 right-0 isolate w-full opacity-28 sm:w-[68%] sm:opacity-48 lg:right-[2%] lg:w-[46%] lg:opacity-72">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_62%_72%_at_50%_38%,#7499D1_0%,#244277_40%,#0C1526_70%,#0B1220_92%)]" />
          <img
            src={profileData.portraitImage}
            alt=""
            loading="lazy"
            referrerPolicy="no-referrer"
            className="relative h-full w-full object-cover object-top mix-blend-multiply grayscale-[25%] contrast-[1.08] brightness-[1.16]"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0B1220] via-[#0B1220]/30 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-l from-[#0B1220]/90 via-transparent to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0B1220] via-[#0B1220]/25 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0B1220]/80 via-transparent to-transparent" />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-[#0B1220]/94 via-[#0B1220]/62 to-transparent lg:via-[#0B1220]/35" />
      </div>

      {/* Subtle foreground editorial content */}
      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
        <div className="max-w-2xl">
          <SectionHeader
            id="about-heading"
            index="01"
            eyebrow="About Me"
            headline={profileData.aboutHeadline}
            highlight="Full Stack Engineering & AI."
          />

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="mt-9 space-y-5 text-[15px] leading-[1.78] text-[#929CAB] sm:text-base"
          >
            {profileData.aboutParagraphs.map((paragraph, idx) => (
              <p key={idx} className={idx === 0 ? 'text-[#F5F7FA]/92' : 'text-[#F5F7FA]/72'}>
                {paragraph}
              </p>
            ))}
          </motion.div>
        </div>

        <motion.dl
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
          className="mt-14 grid grid-cols-2 gap-x-8 gap-y-6 border-t border-white/10 pt-8 md:grid-cols-4"
        >
          {profileData.aboutMetadata.map((item) => (
            <div key={item.label}>
              <dt className="font-mono text-[11px] tracking-[0.12em] uppercase text-[#929CAB]">
                {item.label}
              </dt>
              <dd className="mt-1.5 font-display text-[15px] font-medium text-[#F5F7FA] sm:text-base">
                {item.value}
              </dd>
            </div>
          ))}
        </motion.dl>
      </div>
    </section>
  );
}
