import { ArrowDownRight, ArrowUpRight, Github } from 'lucide-react';
import { PORTFOLIO } from '../../data/portfolio';
import { BlurFade } from '../ui/BlurFade';

export function Hero() {
  const { profile, highlights } = PORTFOLIO;

  return (
    <section id="topo" className="relative overflow-hidden pb-20 pt-16 sm:pb-28 sm:pt-24">
      {/* Subtle 21st.dev grid + top radial spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(to_right,rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:48px_48px] [mask-image:radial-gradient(ellipse_75%_60%_at_50%_15%,#000_55%,transparent_100%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 -z-10 h-[360px] w-[780px] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(99,102,241,0.18),rgba(56,189,248,0.06)_45%,transparent_72%)] blur-2xl"
      />

      <div className="mx-auto max-w-5xl px-4">
        <div className="mx-auto max-w-3xl text-center">
          {/* Profile Avatar + Name */}
          <BlurFade delay={0.02}>
            <div className="mb-5 flex flex-col items-center gap-3">
              <div className="relative">
                <div
                  aria-hidden="true"
                  className="absolute -inset-1 rounded-full bg-gradient-to-tr from-indigo-500/50 via-sky-400/30 to-indigo-500/50 blur-md"
                />
                <img
                  src={profile.avatarUrl}
                  alt={profile.name}
                  className="relative h-20 w-20 rounded-full object-cover object-[50%_18%] ring-2 ring-white/15 sm:h-24 sm:w-24"
                />
                <span
                  title="Disponível"
                  className="absolute bottom-1 right-1 flex h-3.5 w-3.5 items-center justify-center rounded-full bg-[#09090b]"
                >
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
                </span>
              </div>
              <p className="text-sm font-medium text-zinc-300">
                Olá, eu sou <span className="font-semibold text-zinc-50">{profile.name}</span>
              </p>
            </div>
          </BlurFade>

          {/* Status badge */}
          <BlurFade delay={0.04}>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/[0.1] bg-zinc-900/80 px-3.5 py-1.5 text-xs font-medium text-zinc-300 backdrop-blur-md">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              <span>{profile.availabilityBadge}</span>
              <span className="text-zinc-600">·</span>
              <span className="text-zinc-400">{profile.role}</span>
            </div>
          </BlurFade>

          {/* Headline */}
          <BlurFade delay={0.1}>
            <h1 className="text-4xl font-semibold tracking-tight text-zinc-50 sm:text-6xl sm:leading-[1.08]">
              {profile.headlineTop}{' '}
              <span className="animate-shimmer bg-gradient-to-r from-indigo-300 via-sky-200 to-indigo-300 bg-clip-text text-transparent">
                {profile.headlineHighlight}
              </span>
            </h1>
          </BlurFade>

          {/* Subtitle */}
          <BlurFade delay={0.18}>
            <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-zinc-400 sm:text-lg">
              {profile.subheadline}
            </p>
          </BlurFade>

          {/* Primary & Secondary CTAs */}
          <BlurFade delay={0.25}>
            <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
              <a
                href="#projetos"
                className="group inline-flex items-center gap-2 rounded-full bg-zinc-100 px-6 py-3 text-sm font-semibold text-zinc-950 shadow-[0_0_24px_rgba(255,255,255,0.16)] transition-all hover:bg-white"
              >
                Ver projetos ao vivo
                <ArrowDownRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </a>

              <a
                href="#contato"
                className="inline-flex items-center gap-2 rounded-full border border-white/[0.12] bg-zinc-900/70 px-6 py-3 text-sm font-medium text-zinc-200 transition-colors hover:border-white/[0.22] hover:bg-zinc-900"
              >
                Conversar sobre um projeto
              </a>

              <a
                href={profile.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/[0.08] bg-transparent px-4 py-3 text-sm font-medium text-zinc-400 transition-colors hover:border-white/[0.18] hover:text-zinc-100"
              >
                <Github className="h-4 w-4" />
                <span>GitHub</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </BlurFade>
        </div>

        {/* Clean 3-column summary strip for instant scanning */}
        <BlurFade delay={0.32} className="mt-16">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            {highlights.map((item) => (
              <div
                key={item.label}
                className="rounded-2xl border border-white/[0.07] bg-zinc-900/45 p-5 backdrop-blur-sm"
              >
                <p className="text-xs font-medium uppercase tracking-wider text-zinc-500">
                  {item.label}
                </p>
                <p className="mt-1.5 text-base font-semibold text-zinc-100">{item.value}</p>
                <p className="mt-1 text-sm leading-relaxed text-zinc-400">{item.detail}</p>
              </div>
            ))}
          </div>
        </BlurFade>
      </div>
    </section>
  );
}
