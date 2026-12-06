import { useState } from 'react';
import { ArrowUpRight, Check, Copy, Github, Linkedin, Mail, MessageCircle } from 'lucide-react';
import { PORTFOLIO } from '../../data/portfolio';
import { playSuccess } from '../../lib/sound';
import { BlurFade } from '../ui/BlurFade';
import { SpotlightCard } from '../ui/SpotlightCard';

export function ContactSection() {
  const [copied, setCopied] = useState(false);
  const { profile } = PORTFOLIO;

  async function handleCopyEmail() {
    playSuccess();
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  }

  return (
    <section id="contato" className="scroll-mt-24 pb-20 pt-16 sm:pb-28 sm:pt-24">
      <div className="mx-auto max-w-5xl px-4">
        <BlurFade>
          <SpotlightCard
            className="border-white/[0.1]"
            spotlightColor="rgba(99, 102, 241, 0.18)"
          >
            <div className="relative overflow-hidden px-6 py-12 text-center sm:px-12 sm:py-16">
              {/* Subtle top accent glow */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-1/2 top-0 h-32 w-80 -translate-x-1/2 rounded-full bg-indigo-500/20 blur-3xl"
              />

              <div className="mb-4 flex justify-center">
                <img
                  src={profile.avatarUrl}
                  alt={profile.name}
                  className="h-14 w-14 rounded-full object-cover object-[50%_18%] ring-2 ring-white/15"
                />
              </div>

              <p className="font-mono text-xs font-medium uppercase tracking-widest text-indigo-400">
                Vamos conversar
              </p>
              <h2 className="mx-auto mt-3 max-w-2xl text-2xl font-semibold tracking-tight text-zinc-50 sm:text-4xl">
                Tem um site, uma automação ou uma vaga em mente?
              </h2>
              <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-zinc-400 sm:text-base">
                Me chame pelo canal que preferir. Respondo rápido para alinharmos escopo, prazo ou
                conversarmos sobre uma oportunidade no seu time.
              </p>

              {/* Direct Action Buttons */}
              <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                <a
                  href={profile.whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-zinc-100 px-6 py-3 text-sm font-semibold text-zinc-950 transition-all hover:bg-white"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>Chamar no WhatsApp</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>

                <button
                  type="button"
                  data-sound="custom"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-2 rounded-full border border-white/[0.14] bg-zinc-950/80 px-5 py-3 text-sm font-medium text-zinc-200 transition-colors hover:border-white/[0.26] hover:bg-zinc-900"
                >
                  {copied ? (
                    <>
                      <Check className="h-4 w-4 text-emerald-400" />
                      <span className="text-emerald-300">E-mail copiado!</span>
                    </>
                  ) : (
                    <>
                      <Mail className="h-4 w-4 text-zinc-400" />
                      <span>{profile.email}</span>
                      <Copy className="h-3.5 w-3.5 text-zinc-500" />
                    </>
                  )}
                </button>
              </div>

              {/* Social Links */}
              <div className="mt-6 flex items-center justify-center gap-4 text-sm text-zinc-400">
                <a
                  href={profile.linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 transition-colors hover:text-zinc-100"
                >
                  <Linkedin className="h-4 w-4" />
                  <span>LinkedIn</span>
                </a>
                <span className="text-zinc-700">·</span>
                <a
                  href={profile.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 transition-colors hover:text-zinc-100"
                >
                  <Github className="h-4 w-4" />
                  <span>GitHub</span>
                </a>
                <span className="text-zinc-700">·</span>
                <span>{profile.location}</span>
              </div>
            </div>
          </SpotlightCard>
        </BlurFade>

        {/* Minimal Footer */}
        <footer className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/[0.07] pt-6 text-xs text-zinc-500 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {profile.name}. Todos os direitos reservados.
          </p>
          <a href="#topo" className="transition-colors hover:text-zinc-300">
            Voltar ao topo ↑
          </a>
        </footer>
      </div>
    </section>
  );
}
