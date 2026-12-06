import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Bot, Github, Globe, Sparkles } from 'lucide-react';
import { PORTFOLIO, type ProjectCategory } from '../../data/portfolio';
import { playTabSwitch } from '../../lib/sound';
import { cn } from '../../lib/utils';
import { BlurFade } from '../ui/BlurFade';
import { ProjectPreview } from '../ui/ProjectPreview';
import { SpotlightCard } from '../ui/SpotlightCard';

type FilterOption = 'todos' | ProjectCategory;

const FILTERS: { id: FilterOption; label: string }[] = [
  { id: 'todos', label: 'Todos' },
  { id: 'site', label: 'Sites' },
  { id: 'automacao', label: 'Automações' },
];

export function ProjectsSection() {
  const [activeFilter, setActiveFilter] = useState<FilterOption>('todos');

  const counts = useMemo(() => {
    const sites = PORTFOLIO.projects.filter((p) => p.category === 'site').length;
    const automacoes = PORTFOLIO.projects.filter((p) => p.category === 'automacao').length;
    return {
      todos: PORTFOLIO.projects.length,
      site: sites,
      automacao: automacoes,
    };
  }, []);

  const filteredProjects = useMemo(() => {
    if (activeFilter === 'todos') return PORTFOLIO.projects;
    return PORTFOLIO.projects.filter((project) => project.category === activeFilter);
  }, [activeFilter]);

  return (
    <section id="projetos" className="scroll-mt-24 py-16 sm:py-24">
      <div className="mx-auto max-w-5xl px-4">
        {/* Header + Spring Filter Tabs */}
        <BlurFade>
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="font-mono text-xs font-medium uppercase tracking-widest text-indigo-400">
                Portfólio em produção
              </p>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight text-zinc-50 sm:text-4xl">
                Sites &amp; Automações
              </h2>
              <p className="mt-2 max-w-xl text-sm leading-relaxed text-zinc-400 sm:text-base">
                Clique em qualquer pré-visualização para abrir o projeto ao vivo ou ver o repositório.
              </p>
            </div>

            {/* 21st.dev style animated pill tabs */}
            <div
              role="tablist"
              aria-label="Filtrar projetos por categoria"
              className="inline-flex self-start rounded-full border border-white/[0.09] bg-zinc-900/75 p-1 backdrop-blur-md"
            >
              {FILTERS.map((filter) => {
                const isActive = activeFilter === filter.id;
                return (
                  <button
                    key={filter.id}
                    type="button"
                    role="tab"
                    data-sound="custom"
                    aria-selected={isActive}
                    onClick={() => {
                      if (activeFilter !== filter.id) {
                        playTabSwitch();
                      }
                      setActiveFilter(filter.id);
                    }}
                    className={cn(
                      'relative rounded-full px-4 py-1.5 text-xs font-medium transition-colors sm:text-sm',
                      isActive ? 'text-zinc-950' : 'text-zinc-400 hover:text-zinc-100'
                    )}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="project-filter-pill"
                        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                        className="absolute inset-0 rounded-full bg-zinc-100"
                      />
                    )}
                    <span className="relative z-10 flex items-center gap-1.5">
                      <span>{filter.label}</span>
                      <span
                        className={cn(
                          'font-mono text-[11px]',
                          isActive ? 'text-zinc-600' : 'text-zinc-500'
                        )}
                      >
                        {counts[filter.id]}
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </BlurFade>

        {/* Projects Grid */}
        <motion.div layout className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => {
              const isSite = project.category === 'site';
              return (
                <motion.div
                  key={project.id}
                  layout
                  initial={{ opacity: 0, y: 12, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.28, ease: [0.21, 0.47, 0.32, 0.98] }}
                >
                  <SpotlightCard
                    className="h-full"
                    spotlightColor={
                      isSite ? 'rgba(99, 102, 241, 0.14)' : 'rgba(52, 211, 153, 0.13)'
                    }
                  >
                    <article className="flex h-full flex-col p-4 sm:p-5">
                      {/* Visual Browser Preview */}
                      <ProjectPreview
                        title={project.title}
                        liveUrl={project.liveUrl}
                        previewImage={project.previewImage}
                      />

                      {/* Badges */}
                      <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
                        <span
                          className={cn(
                            'inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium',
                            isSite
                              ? 'border-indigo-500/25 bg-indigo-500/10 text-indigo-300'
                              : 'border-emerald-500/25 bg-emerald-500/10 text-emerald-300'
                          )}
                        >
                          {isSite ? (
                            <Globe className="h-3 w-3" />
                          ) : (
                            <Bot className="h-3 w-3" />
                          )}
                          {isSite ? 'Site' : 'Automação'}
                        </span>

                        <span className="inline-flex items-center gap-1 font-mono text-[11px] text-zinc-400">
                          <Sparkles className="h-3 w-3 text-amber-400/80" />
                          {project.impact}
                        </span>
                      </div>

                      {/* Title & Description */}
                      <h3 className="mt-3 text-lg font-semibold tracking-tight text-zinc-50">
                        {project.title}
                      </h3>
                      <p className="mt-1.5 flex-1 text-sm leading-relaxed text-zinc-400">
                        {project.shortDescription}
                      </p>

                      {/* Stack + Actions */}
                      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.07] pt-4">
                        <div className="flex flex-wrap gap-1.5">
                          {project.stack.map((tech) => (
                            <span
                              key={tech}
                              className="rounded-md border border-white/[0.07] bg-zinc-950/80 px-2 py-0.5 font-mono text-[11px] text-zinc-300"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>

                        <div className="flex items-center gap-2">
                          {project.githubUrl && project.githubUrl !== project.liveUrl && (
                            <a
                              href={project.githubUrl}
                              target="_blank"
                              rel="noreferrer"
                              aria-label={`Ver código de ${project.title} no GitHub`}
                              className="inline-flex items-center gap-1 rounded-lg border border-white/[0.08] bg-zinc-950/70 px-2.5 py-1.5 text-xs font-medium text-zinc-400 transition-colors hover:border-white/[0.18] hover:text-zinc-100"
                            >
                              <Github className="h-3.5 w-3.5" />
                              <span>Código</span>
                            </a>
                          )}

                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1 rounded-lg bg-zinc-100 px-3 py-1.5 text-xs font-semibold text-zinc-950 transition-colors hover:bg-white"
                          >
                            <span>
                              {project.liveUrl.includes('github.com') ? 'Ver no GitHub' : 'Abrir'}
                            </span>
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </a>
                        </div>
                      </div>
                    </article>
                  </SpotlightCard>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
