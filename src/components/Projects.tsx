import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, ExternalLink, Github, X } from 'lucide-react';
import { projectsData, type ProjectGroup, type ProjectItem } from '../data/projects';
import { ResilientImage } from './ResilientImage';
import { SectionHeader } from './SectionHeader';

const PROJECT_FILTERS: { id: ProjectGroup; label: string }[] = [
  { id: 'all', label: 'All Projects' },
  { id: 'featured', label: 'Flagship Platforms' },
  { id: 'backend-scale', label: 'Scale & Backend' },
];

export function Projects() {
  const [filter, setFilter] = useState<ProjectGroup>('all');
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);

  const visibleProjects =
    filter === 'all'
      ? projectsData
      : projectsData.filter((project) => project.group === filter);

  const prominentProjects = visibleProjects.filter((p) => p.prominent);
  const secondaryProjects = visibleProjects.filter((p) => !p.prominent);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setActiveProject(null);
      }
    };
    if (activeProject) {
      document.addEventListener('keydown', onKeyDown);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [activeProject]);

  const renderLinks = (project: ProjectItem) => {
    const hasGithub = Boolean(project.githubUrl.trim());
    const hasDemo = Boolean(project.demoUrl.trim());

    return (
      <div className="mt-7 flex flex-wrap items-center gap-4 border-t border-white/10 pt-5">
        <button
          type="button"
          onClick={() => setActiveProject(project)}
          className="inline-flex min-h-[42px] items-center gap-2 whitespace-nowrap rounded-md bg-[#3978FF] px-5 py-2.5 text-xs font-semibold tracking-[0.03em] text-[#F5F7FA] transition-colors duration-150 hover:bg-[#2E67E6]"
        >
          <span>View Project Details</span>
          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
        </button>

        {hasGithub && (
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[42px] items-center gap-1.5 whitespace-nowrap px-2 text-xs font-medium text-[#F5F7FA]/85 transition-colors hover:text-[#55D6E8]"
          >
            <Github className="h-3.5 w-3.5" aria-hidden="true" />
            <span>GitHub</span>
          </a>
        )}

        {hasDemo && (
          <a
            href={project.demoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[42px] items-center gap-1.5 whitespace-nowrap px-2 text-xs font-medium text-[#F5F7FA]/85 transition-colors hover:text-[#55D6E8]"
          >
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Live Demo</span>
          </a>
        )}
      </div>
    );
  };

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="border-b border-white/10 bg-[#0B1220] py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeader
            id="projects-heading"
            index="03"
            eyebrow="Featured Projects"
            headline="From Full Stack Development to AI-Powered Innovation."
            highlight="AI-Powered Innovation."
            description="Selected platforms spanning distributed payment engineering, AI-driven SaaS application generation, scalable social networking, and geospatial booking systems."
          />

          <div
            role="group"
            aria-label="Filter projects"
            className="flex flex-wrap items-center gap-1 self-start rounded-lg border border-white/10 bg-[#080D18] p-1 lg:self-end"
          >
            {PROJECT_FILTERS.map((item) => {
              const active = filter === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setFilter(item.id)}
                  aria-pressed={active}
                  className={`whitespace-nowrap rounded-md px-3.5 py-2 text-xs font-medium transition-colors duration-150 ${
                    active
                      ? 'bg-[#131D2D] text-[#F5F7FA] ring-1 ring-white/15'
                      : 'text-[#929CAB] hover:text-[#F5F7FA]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Prominent Flagship Projects (01 & 02) */}
        {prominentProjects.length > 0 && (
          <div className="mt-14 space-y-10 sm:space-y-12">
            {prominentProjects.map((project, idx) => {
              const reversed = idx % 2 === 1;

              return (
                <motion.article
                  key={project.id}
                  layout
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.14 }}
                  transition={{
                    duration: 0.55,
                    delay: idx * 0.06,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="group overflow-hidden rounded-xl border border-white/10 bg-[#131D2D] transition-colors duration-200 hover:border-white/20"
                >
                  <div className="grid grid-cols-1 items-stretch lg:grid-cols-12">
                    <div
                      className={`relative overflow-hidden bg-[#080D18] lg:col-span-6 ${
                        reversed ? 'lg:order-2' : ''
                      }`}
                    >
                      <div className="aspect-[2/1] h-full w-full lg:aspect-auto lg:min-h-[340px]">
                        <ResilientImage
                          src={project.image}
                          alt={project.imageAlt}
                          fallbackTitle={project.title}
                          className="h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                        />
                      </div>
                    </div>

                    <div
                      className={`flex flex-col justify-between p-7 sm:p-9 lg:col-span-6 lg:p-10 ${
                        reversed ? 'lg:order-1' : ''
                      }`}
                    >
                      <div>
                        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-xs text-[#929CAB]">
                          <span className="text-[#55D6E8] tabular-nums">{project.number}</span>
                          {project.timeline && (
                            <>
                              <span className="text-white/25" aria-hidden="true">
                                ·
                              </span>
                              <span>{project.timeline}</span>
                            </>
                          )}
                        </div>

                        <h3 className="mt-4 font-display text-2xl font-semibold leading-tight tracking-[-0.02em] text-[#F5F7FA] sm:text-[28px]">
                          {project.title}
                        </h3>

                        <p className="mt-4 text-[15px] leading-[1.7] text-[#929CAB]">
                          {project.description}
                        </p>

                        <ul className="mt-5 space-y-2 text-sm leading-relaxed text-[#F5F7FA]/85">
                          {project.features.slice(0, 2).map((feature) => (
                            <li key={feature} className="flex items-baseline gap-2.5">
                              <span className="text-[#3978FF]" aria-hidden="true">
                                ·
                              </span>
                              <span>{feature}</span>
                            </li>
                          ))}
                        </ul>

                        <p className="mt-5 font-mono text-xs leading-relaxed text-[#55D6E8]">
                          {project.stack.join(' · ')}
                        </p>
                      </div>

                      {renderLinks(project)}
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        )}

        {/* Secondary Showcase Grid (03 & 04) */}
        {secondaryProjects.length > 0 && (
          <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2 lg:mt-12 lg:gap-10">
            {secondaryProjects.map((project, idx) => (
              <motion.article
                key={project.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.16 }}
                transition={{
                  duration: 0.5,
                  delay: idx * 0.08,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="group flex flex-col overflow-hidden rounded-xl border border-white/10 bg-[#131D2D] transition-colors duration-200 hover:border-white/20"
              >
                <div className="aspect-[2/1] w-full overflow-hidden bg-[#080D18]">
                  <ResilientImage
                    src={project.image}
                    alt={project.imageAlt}
                    fallbackTitle={project.title}
                    className="h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />
                </div>

                <div className="flex flex-1 flex-col justify-between p-7 sm:p-8">
                  <div>
                    <p className="font-mono text-xs text-[#929CAB]">
                      <span className="text-[#55D6E8] tabular-nums">{project.number}</span>
                      {project.subtitle && (
                        <>
                          <span className="mx-2 text-white/25" aria-hidden="true">
                            ·
                          </span>
                          <span>{project.subtitle}</span>
                        </>
                      )}
                    </p>

                    <h3 className="mt-3 font-display text-2xl font-semibold tracking-[-0.02em] text-[#F5F7FA]">
                      {project.title}
                    </h3>

                    <p className="mt-3.5 text-[15px] leading-[1.7] text-[#929CAB]">
                      {project.description}
                    </p>

                    <p className="mt-5 font-mono text-xs leading-relaxed text-[#55D6E8]">
                      {project.stack.join(' · ')}
                    </p>
                  </div>

                  {renderLinks(project)}
                </div>
              </motion.article>
            ))}
          </div>
        )}
      </div>

      {/* Detailed Project Modal */}
      <AnimatePresence>
        {activeProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setActiveProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#050810]/85 p-4 backdrop-blur-sm sm:p-6"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="project-modal-title"
              initial={{ opacity: 0, y: 20, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
              transition={{ duration: 0.26, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-xl border border-white/15 bg-[#0B1220]"
            >
              <div className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-white/10 bg-[#0B1220]/95 px-6 py-5 backdrop-blur-md sm:px-8">
                <div>
                  <p className="font-mono text-xs text-[#929CAB]">
                    <span className="text-[#55D6E8] tabular-nums">{activeProject.number}</span>
                    {activeProject.timeline && (
                      <>
                        <span className="mx-2 text-white/25" aria-hidden="true">
                          ·
                        </span>
                        <span>{activeProject.timeline}</span>
                      </>
                    )}
                    {activeProject.subtitle && (
                      <>
                        <span className="mx-2 text-white/25" aria-hidden="true">
                          ·
                        </span>
                        <span>{activeProject.subtitle}</span>
                      </>
                    )}
                  </p>
                  <h3
                    id="project-modal-title"
                    className="mt-1.5 font-display text-2xl font-semibold text-[#F5F7FA]"
                  >
                    {activeProject.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveProject(null)}
                  aria-label="Close project details"
                  className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-white/10 bg-[#131D2D] text-[#F5F7FA] transition-colors hover:border-white/25 hover:text-[#55D6E8]"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              <div className="aspect-[2/1] w-full overflow-hidden border-b border-white/10 bg-[#080D18]">
                <ResilientImage
                  src={activeProject.image}
                  alt={activeProject.imageAlt}
                  fallbackTitle={activeProject.title}
                  className="h-full w-full object-cover object-center"
                />
              </div>

              <div className="space-y-7 p-6 sm:p-8">
                <p className="text-[15px] leading-[1.75] text-[#F5F7FA]/90">
                  {activeProject.description}
                </p>

                <div className="border-t border-white/10 pt-6">
                  <h4 className="font-mono text-xs tracking-[0.12em] text-[#55D6E8]">
                    Key Features &amp; Architecture Highlights
                  </h4>
                  <ul className="mt-4 space-y-3 text-sm leading-[1.72] text-[#929CAB]">
                    {activeProject.features.map((feature) => (
                      <li key={feature} className="flex items-baseline gap-3">
                        <span className="shrink-0 text-[#3978FF]" aria-hidden="true">
                          ·
                        </span>
                        <span className="text-[#F5F7FA]/88">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="border-t border-white/10 pt-6">
                  <h4 className="font-mono text-xs tracking-[0.12em] text-[#929CAB]">
                    Technology Stack
                  </h4>
                  <p className="mt-3 font-mono text-xs leading-relaxed text-[#55D6E8]">
                    {activeProject.stack.join(' · ')}
                  </p>
                </div>

                {(activeProject.githubUrl.trim() || activeProject.demoUrl.trim()) && (
                  <div className="flex flex-wrap gap-3 border-t border-white/10 pt-6">
                    {activeProject.githubUrl.trim() && (
                      <a
                        href={activeProject.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[42px] items-center gap-2 rounded-md border border-white/15 bg-[#131D2D] px-5 py-2 text-xs font-semibold text-[#F5F7FA] transition-colors hover:border-[#55D6E8]/55 hover:text-[#55D6E8]"
                      >
                        <Github className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>View on GitHub</span>
                      </a>
                    )}
                    {activeProject.demoUrl.trim() && (
                      <a
                        href={activeProject.demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[42px] items-center gap-2 rounded-md bg-[#3978FF] px-5 py-2 text-xs font-semibold text-[#F5F7FA] transition-colors hover:bg-[#2E67E6]"
                      >
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Open Live Demo</span>
                      </a>
                    )}
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
