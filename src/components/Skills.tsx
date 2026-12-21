import { useState, type ComponentType } from 'react';
import { motion } from 'framer-motion';
import {
  BookOpen,
  BrainCircuit,
  Cloud,
  Code2,
  Database,
  FlaskConical,
  Layout,
  Network,
  Server,
  ShieldCheck,
} from 'lucide-react';
import { skillCategories, type SkillCategoryKey } from '../data/skills';
import { SectionHeader } from './SectionHeader';

const CATEGORY_ICONS: Record<SkillCategoryKey, ComponentType<{ className?: string }>> = {
  languages: Code2,
  backend: Server,
  microservices: Network,
  databases: Database,
  frontend: Layout,
  'cloud-devops': Cloud,
  'testing-tools': FlaskConical,
  security: ShieldCheck,
  genai: BrainCircuit,
  fundamentals: BookOpen,
};

type SkillFilterGroup = 'all' | 'fullstack' | 'systems-devops' | 'ai-security' | 'fundamentals';

const FILTER_GROUPS: { id: SkillFilterGroup; label: string; keys: SkillCategoryKey[] }[] = [
  { id: 'all', label: 'All (10)', keys: [] },
  { id: 'fullstack', label: 'Full Stack', keys: ['languages', 'frontend', 'backend', 'databases'] },
  {
    id: 'systems-devops',
    label: 'Systems & DevOps',
    keys: ['microservices', 'cloud-devops', 'testing-tools'],
  },
  { id: 'ai-security', label: 'AI & Security', keys: ['genai', 'security'] },
  { id: 'fundamentals', label: 'CS Fundamentals', keys: ['fundamentals'] },
];

export function Skills() {
  const [activeGroup, setActiveGroup] = useState<SkillFilterGroup>('all');

  const selectedConfig = FILTER_GROUPS.find((group) => group.id === activeGroup);
  const visibleCategories =
    activeGroup === 'all' || !selectedConfig
      ? skillCategories
      : skillCategories.filter((cat) => selectedConfig.keys.includes(cat.id));

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="border-b border-white/10 bg-[#080D18] py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeader
            id="skills-heading"
            index="02"
            eyebrow="Technical Expertise"
            headline="Technologies & Tools I Work With."
            highlight="I Work With."
            description="Complete stack organized across languages, frontend engineering, Java backend frameworks, microservices, databases, cloud & DevOps, security, Generative AI, and CS fundamentals."
          />

          <div
            role="group"
            aria-label="Filter technical skill categories"
            className="flex flex-wrap gap-1.5 rounded-lg border border-white/10 bg-[#0B1220] p-1 lg:shrink-0"
          >
            {FILTER_GROUPS.map((group) => {
              const isActive = activeGroup === group.id;
              return (
                <button
                  key={group.id}
                  type="button"
                  onClick={() => setActiveGroup(group.id)}
                  aria-pressed={isActive}
                  className={`whitespace-nowrap rounded-md px-3 py-2 text-xs font-medium transition-colors duration-150 ${
                    isActive
                      ? 'bg-[#131D2D] text-[#F5F7FA] ring-1 ring-white/15'
                      : 'text-[#929CAB] hover:text-[#F5F7FA]'
                  }`}
                >
                  {group.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* High-contrast editorial index rows — agency showcase layout */}
        <div className="mt-16 border-t border-white/10">
          {visibleCategories.map((category, idx) => {
            const Icon = CATEGORY_ICONS[category.id];

            return (
              <motion.div
                key={category.id}
                layout
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.38,
                  delay: Math.min(idx * 0.025, 0.16),
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="group grid grid-cols-1 gap-4 border-b border-white/10 px-2 py-7 transition-colors duration-150 hover:bg-[#101827]/70 sm:px-4 md:grid-cols-12 md:items-baseline md:gap-8 md:py-8"
              >
                <div className="flex items-center gap-3 md:col-span-5">
                  <span className="font-mono text-xs tracking-[0.12em] text-[#55D6E8] tabular-nums">
                    {category.number}
                  </span>
                  <Icon
                    className="h-4 w-4 shrink-0 text-[#929CAB] transition-colors duration-150 group-hover:text-[#3978FF]"
                    aria-hidden="true"
                  />
                  <h3 className="font-display text-xl font-semibold tracking-[-0.02em] text-[#F5F7FA] transition-transform duration-150 group-hover:translate-x-1 sm:text-2xl">
                    {category.title}
                  </h3>
                </div>

                <div className="md:col-span-7">
                  <ul className="flex flex-wrap items-center gap-x-3 gap-y-2 font-mono text-[12px] leading-relaxed text-[#929CAB] transition-colors duration-150 group-hover:text-[#F5F7FA]/92 sm:text-[13px]">
                    {category.skills.map((skill, sIdx) => (
                      <li key={skill} className="inline-flex items-center gap-3">
                        <span>{skill}</span>
                        {sIdx < category.skills.length - 1 && (
                          <span className="text-[#3978FF]/70" aria-hidden="true">
                            ·
                          </span>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
