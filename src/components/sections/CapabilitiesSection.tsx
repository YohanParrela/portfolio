import { Briefcase, Building2, Code2, Cpu, FileDown, Layers, Zap } from 'lucide-react';
import { PORTFOLIO } from '../../data/portfolio';
import { AnimatedBeamFlow } from '../ui/AnimatedBeamFlow';
import { BlurFade } from '../ui/BlurFade';
import { SpotlightCard } from '../ui/SpotlightCard';

export function CapabilitiesSection() {
  return (
    <section id="capacidades" className="scroll-mt-24 py-16 sm:py-24">
      <div className="mx-auto max-w-5xl px-4">
        <BlurFade>
          <p className="font-mono text-xs font-medium uppercase tracking-widest text-indigo-400">
            O que eu sei fazer
          </p>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight text-zinc-50 sm:text-4xl">
            Do front-end moderno à automação nos bastidores
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-zinc-400 sm:text-base">
            Estruturo soluções simples de usar para o cliente final e bem organizadas no código
            para escalar em qualquer time.
          </p>
        </BlurFade>

        {/* Bento Grid */}
        <div className="mt-10 grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* Card 1: Automações com Animated Beam (destaque) */}
          <BlurFade delay={0.06} className="lg:col-span-7">
            <SpotlightCard
              className="h-full"
              spotlightColor="rgba(52, 211, 153, 0.13)"
            >
              <div className="flex h-full flex-col justify-between p-6">
                <div>
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-emerald-500/25 bg-emerald-500/10 text-emerald-300">
                    <Zap className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 text-lg font-semibold text-zinc-50">
                    Automações &amp; Integrações de Processos
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-zinc-400">
                    Conecto formulários, planilhas, APIs, WhatsApp, e-mails e CRMs usando{' '}
                    <span className="text-zinc-200">Python</span> e{' '}
                    <span className="text-zinc-200">Node.js</span> para eliminar tarefas manuais e
                    reduzir erros operacionais.
                  </p>
                </div>

                <AnimatedBeamFlow />
              </div>
            </SpotlightCard>
          </BlurFade>

          {/* Card 2: Sites & Aplicações Web */}
          <BlurFade delay={0.12} className="lg:col-span-5">
            <SpotlightCard className="h-full">
              <div className="flex h-full flex-col justify-between p-6">
                <div>
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-indigo-500/25 bg-indigo-500/10 text-indigo-300">
                    <Layers className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 text-lg font-semibold text-zinc-50">
                    Sites, Landing Pages &amp; Sistemas Web
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-zinc-400">
                    Criação de interfaces claras, rápidas e responsivas em{' '}
                    <span className="text-zinc-200">React</span>,{' '}
                    <span className="text-zinc-200">TypeScript</span> e{' '}
                    <span className="text-zinc-200">PHP</span>, com foco em navegabilidade e deploy
                    pronto na Vercel.
                  </p>
                </div>

                <ul className="mt-6 space-y-2.5 border-t border-white/[0.07] pt-5 text-sm text-zinc-300">
                  <li className="flex items-center gap-2.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-indigo-400" />
                    Layouts limpos e fáceis de navegar em celular e desktop
                  </li>
                  <li className="flex items-center gap-2.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-sky-400" />
                    Dashboards, catálogos, agendamentos e áreas logadas
                  </li>
                  <li className="flex items-center gap-2.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                    Performance, SEO básico e integrações prontas
                  </li>
                </ul>
              </div>
            </SpotlightCard>
          </BlurFade>

          {/* Card 3: Back-end & APIs */}
          <BlurFade delay={0.16} className="lg:col-span-5">
            <SpotlightCard
              className="h-full"
              spotlightColor="rgba(56, 189, 248, 0.13)"
            >
              <div className="flex h-full flex-col justify-between p-6">
                <div>
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-sky-500/25 bg-sky-500/10 text-sky-300">
                    <Cpu className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 text-lg font-semibold text-zinc-50">
                    Back-end, APIs &amp; Robôs em Python
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-zinc-400">
                    Desenvolvimento de APIs REST, webhooks, rotinas agendadas e scripts de coleta ou
                    tratamento de dados em <span className="text-zinc-200">Node.js</span>,{' '}
                    <span className="text-zinc-200">PHP</span> e{' '}
                    <span className="text-zinc-200">Python</span>.
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap gap-2 border-t border-white/[0.07] pt-5">
                  {['APIs REST', 'Webhooks', 'Web Scraping', 'CRON / Filas', 'Banco de Dados'].map(
                    (tag) => (
                      <span
                        key={tag}
                        className="rounded-lg border border-white/[0.08] bg-zinc-950/80 px-2.5 py-1 font-mono text-xs text-zinc-300"
                      >
                        {tag}
                      </span>
                    )
                  )}
                </div>
              </div>
            </SpotlightCard>
          </BlurFade>

          {/* Card 4: Dual Audience — Empresas & Recrutadores */}
          <BlurFade delay={0.22} className="lg:col-span-7">
            <SpotlightCard className="h-full">
              <div className="flex h-full flex-col justify-between p-6">
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div className="rounded-xl border border-white/[0.07] bg-zinc-950/60 p-4">
                    <div className="flex items-center gap-2 text-sm font-semibold text-zinc-100">
                      <Building2 className="h-4 w-4 text-indigo-400" />
                      <span>Para Empresas &amp; Clientes</span>
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-zinc-400 sm:text-sm">
                      Precisa de um site profissional ou quer automatizar tarefas repetitivas do dia
                      a dia? Entrego o projeto completo, funcional e pronto para uso.
                    </p>
                  </div>

                  <div className="rounded-xl border border-white/[0.07] bg-zinc-950/60 p-4">
                    <div className="flex items-center gap-2 text-sm font-semibold text-zinc-100">
                      <Briefcase className="h-4 w-4 text-emerald-400" />
                      <span>Para Recrutadores &amp; Times</span>
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-zinc-400 sm:text-sm">
                      Perfil full-stack versátil com base em React, TypeScript, Node.js, PHP e
                      Python — pronto para colaborar em produto, manutenção e novas features.
                    </p>
                  </div>
                </div>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.07] pt-4">
                  <span className="inline-flex items-center gap-2 text-xs text-zinc-400">
                    <Code2 className="h-4 w-4 text-zinc-500" />
                    Aberto a vagas remotas, PJ/CLT e projetos fechados
                  </span>

                  {PORTFOLIO.profile.resumeUrl ? (
                    <a
                      href={PORTFOLIO.profile.resumeUrl}
                      download
                      className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.12] bg-zinc-900 px-3.5 py-1.5 text-xs font-medium text-zinc-200 transition-colors hover:border-white/[0.25] hover:text-white"
                    >
                      <FileDown className="h-3.5 w-3.5" />
                      Baixar Currículo (PDF)
                    </a>
                  ) : (
                    <a
                      href="#contato"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-300 transition-colors hover:text-indigo-200"
                    >
                      Solicitar currículo ou orçamento →
                    </a>
                  )}
                </div>
              </div>
            </SpotlightCard>
          </BlurFade>
        </div>
      </div>
    </section>
  );
}
