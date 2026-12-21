import { motion } from 'framer-motion';
import { GraduationCap } from 'lucide-react';
import { educationData } from '../data/education';
import { SectionHeader } from './SectionHeader';

export function Education() {
  return (
    <section
      id="education"
      aria-labelledby="education-heading"
      className="border-b border-white/10 bg-[#080D18] py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
        <SectionHeader
          id="education-heading"
          index="04"
          eyebrow="Education"
          headline="Academic Background."
          highlight="Background."
        />

        <div className="mt-14 border-t border-b border-white/10">
          {educationData.map((item) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="grid grid-cols-1 gap-8 py-10 md:grid-cols-12 md:items-center md:py-14"
            >
              <div className="md:col-span-3">
                <div className="flex items-center gap-2.5 text-[#55D6E8]">
                  <GraduationCap className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span className="font-mono text-xs tracking-[0.1em]">{item.duration}</span>
                </div>
              </div>

              <div className="md:col-span-6">
                <h3 className="font-display text-2xl font-semibold tracking-[-0.025em] text-[#F5F7FA] sm:text-3xl">
                  {item.degree}
                </h3>
                <p className="mt-2.5 text-base text-[#929CAB]">{item.institution}</p>
              </div>

              <div className="md:col-span-3 md:text-right">
                <p className="font-mono text-[11px] tracking-[0.14em] uppercase text-[#929CAB]">
                  CGPA
                </p>
                <p className="mt-1.5 font-display text-4xl font-bold tracking-[-0.03em] text-[#F5F7FA] tabular-nums sm:text-5xl">
                  {item.cgpa}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
