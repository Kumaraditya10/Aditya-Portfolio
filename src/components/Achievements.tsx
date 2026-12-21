import { useEffect, useRef, useState } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Award, Trophy } from 'lucide-react';
import { certificationsData, primaryAchievement } from '../data/achievements';
import { SectionHeader } from './SectionHeader';

function AnimatedCount({ target, suffix }: { target: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const inView = useInView(ref, { once: true, amount: 0.45 });
  const prefersReduced = useReducedMotion();
  const [display, setDisplay] = useState<number>(prefersReduced ? target : 0);

  useEffect(() => {
    if (!inView) return;
    if (prefersReduced) {
      setDisplay(target);
      return;
    }

    const duration = 900;
    const startTime = performance.now();
    let frameId = 0;

    const tick = (now: number) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(target * eased));
      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [inView, target, prefersReduced]);

  return (
    <span ref={ref} className="tabular-nums">
      {display}
      {suffix}
    </span>
  );
}

export function Achievements() {
  return (
    <section
      id="achievements"
      aria-labelledby="achievements-heading"
      className="border-b border-white/10 bg-[#0B1220] py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
        <SectionHeader
          id="achievements-heading"
          index="05"
          eyebrow="Achievements & Certifications"
          headline="Learning. Practicing. Growing."
          highlight="Growing."
        />

        <div className="mt-14 grid grid-cols-1 gap-12 border-t border-white/10 pt-12 lg:grid-cols-12 lg:gap-16">
          {/* Monumental LeetCode Achievement Anchor */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <div className="flex items-center gap-2.5 text-[#55D6E8]">
              <Trophy className="h-4 w-4" aria-hidden="true" />
              <span className="font-mono text-xs tracking-[0.14em] uppercase">Achievement</span>
            </div>

            <p className="mt-5 font-display text-[clamp(4.25rem,9vw,6.75rem)] font-bold leading-none tracking-[-0.04em] text-[#F5F7FA]">
              <AnimatedCount
                target={primaryAchievement.metricCount}
                suffix={primaryAchievement.metricSuffix}
              />
            </p>

            <h3 className="mt-5 font-display text-xl font-semibold leading-snug text-[#F5F7FA] sm:text-2xl">
              {primaryAchievement.title}
            </h3>

            <p className="mt-3 max-w-md text-sm leading-relaxed text-[#929CAB]">
              {primaryAchievement.description}
            </p>

            {primaryAchievement.url.trim() && (
              <a
                href={primaryAchievement.url}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-7 inline-flex min-h-[42px] items-center gap-2 rounded-md bg-[#3978FF] px-5 py-2 text-xs font-semibold text-[#F5F7FA] transition-colors hover:bg-[#2E67E6]"
              >
                <span>View LeetCode Profile</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            )}
          </motion.div>

          {/* Editorial Certification Index Rows */}
          <div className="divide-y divide-white/10 border-t border-b border-white/10 lg:col-span-7 lg:self-end">
            {certificationsData.map((cert, idx) => (
              <motion.article
                key={cert.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  duration: 0.45,
                  delay: idx * 0.08,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="group flex flex-col justify-between gap-4 py-8 transition-colors sm:flex-row sm:items-start"
              >
                <div>
                  <div className="flex items-center gap-2.5 text-[#55D6E8]">
                    <Award className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span className="font-mono text-xs tracking-[0.12em] uppercase tabular-nums">
                      Certification {cert.number}
                    </span>
                  </div>

                  <h3 className="mt-3 font-display text-xl font-semibold tracking-[-0.015em] text-[#F5F7FA] sm:text-2xl">
                    {cert.title}
                  </h3>

                  <p className="mt-2 font-mono text-xs text-[#929CAB]">
                    <span>{cert.issuer}</span>
                    <span className="mx-2.5 text-white/25" aria-hidden="true">
                      ·
                    </span>
                    <span>{cert.date}</span>
                  </p>
                </div>

                {cert.url.trim() && (
                  <a
                    href={cert.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap text-xs font-semibold text-[#55D6E8] transition-colors hover:text-[#F5F7FA]"
                  >
                    <span>View Certificate</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                )}
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
