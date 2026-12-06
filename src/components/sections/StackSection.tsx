import { PORTFOLIO } from '../../data/portfolio';
import { BlurFade } from '../ui/BlurFade';
import { SpotlightCard } from '../ui/SpotlightCard';

const MARQUEE_TAGS = [
  'React',
  'TypeScript',
  'JavaScript',
  'Node.js',
  'PHP',
  'Python',
  'Vercel',
  'APIs REST',
  'Webhooks',
  'Automações',
  'Tailwind CSS',
  'Git & GitHub',
];

export function StackSection() {
  return (
    <section id="stack" className="scroll-mt-24 py-16 sm:py-24">
      <div className="mx-auto max-w-5xl px-4">
        <BlurFade>
          <p className="font-mono text-xs font-medium uppercase tracking-widest text-indigo-400">
            Tecnologias principais
          </p>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight text-zinc-50 sm:text-4xl">
            Minha Stack
          </h2>
          <p className="mt-2 max-w-xl text-sm leading-relaxed text-zinc-400 sm:text-base">
            As linguagens e ferramentas que uso no dia a dia para construir sites, sistemas e
            automações.
          </p>
        </BlurFade>

        {/* Infinite Marquee Strip (21st.dev style with edge fade mask) */}
        <BlurFade delay={0.08} className="mt-8">
          <div className="relative overflow-hidden rounded-2xl border border-white/[0.07] bg-zinc-900/40 py-3.5 [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]">
            <div className="animate-marquee flex w-max gap-3">
              {[...MARQUEE_TAGS, ...MARQUEE_TAGS].map((tag, idx) => (
                <span
                  key={`${tag}-${idx}`}
                  className="inline-flex items-center gap-2 rounded-full border border-white/[0.08] bg-zinc-950/80 px-4 py-1.5 font-mono text-xs text-zinc-300"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-indigo-400/80" />
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </BlurFade>

        {/* Core 6 Stack Cards */}
        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {PORTFOLIO.stack.map((tech, index) => (
            <BlurFade key={tech.name} delay={0.05 * index}>
              <SpotlightCard className="h-full">
                <div className="flex h-full flex-col p-5">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <span
                        className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/[0.1] bg-zinc-950 font-mono text-xs font-bold"
                        style={{ color: tech.accent }}
                      >
                        {tech.shortCode}
                      </span>
                      <div>
                        <h3 className="text-base font-semibold text-zinc-100">{tech.name}</h3>
                        <p className="text-[11px] font-medium text-zinc-500">{tech.category}</p>
                      </div>
                    </div>
                  </div>
                  <p className="mt-3.5 text-sm leading-relaxed text-zinc-400">{tech.summary}</p>
                </div>
              </SpotlightCard>
            </BlurFade>
          ))}
        </div>
      </div>
    </section>
  );
}
