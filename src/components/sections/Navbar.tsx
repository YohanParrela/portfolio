import { useEffect, useState } from 'react';
import { Menu, Volume2, VolumeX, X } from 'lucide-react';
import { PORTFOLIO } from '../../data/portfolio';
import {
  isSoundEnabled,
  playClick,
  setSoundEnabled,
  subscribeSound,
} from '../../lib/sound';

const NAV_LINKS = [
  { label: 'Projetos', href: '#projetos' },
  { label: 'O que faço', href: '#capacidades' },
  { label: 'Stack', href: '#stack' },
  { label: 'Contato', href: '#contato' },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [soundOn, setSoundOn] = useState(() => isSoundEnabled());

  useEffect(() => subscribeSound(setSoundOn), []);

  function toggleSound() {
    const next = !soundOn;
    setSoundEnabled(next);
    if (next) {
      playClick(false);
    }
  }

  return (
    <header className="sticky top-4 z-50 mx-auto max-w-5xl px-4">
      <nav className="flex items-center justify-between rounded-full border border-white/[0.09] bg-zinc-950/75 px-4 py-2.5 shadow-[0_8px_30px_rgba(0,0,0,0.45)] backdrop-blur-xl">
        {/* Brand */}
        <a
          href="#topo"
          className="flex items-center gap-2.5 text-sm font-semibold tracking-tight text-zinc-100 transition-opacity hover:opacity-85"
        >
          <img
            src={PORTFOLIO.profile.avatarUrl}
            alt={PORTFOLIO.profile.name}
            className="h-7 w-7 rounded-full object-cover object-[50%_18%] ring-1 ring-white/20"
          />
          <span>{PORTFOLIO.profile.brandShort}</span>
        </a>

        {/* Desktop links */}
        <ul className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="rounded-full px-3.5 py-1.5 text-sm text-zinc-400 transition-colors hover:bg-white/[0.06] hover:text-zinc-100"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Right Sound Toggle + CTA + Mobile Toggle */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            data-sound="custom"
            onClick={toggleSound}
            aria-label={soundOn ? 'Desativar efeitos sonoros' : 'Ativar efeitos sonoros'}
            title={soundOn ? 'Som ativado (clique para mutar)' : 'Som mutado (clique para ativar)'}
            className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/[0.08] bg-zinc-900/70 text-zinc-300 transition-colors hover:border-white/[0.18] hover:text-zinc-100"
          >
            {soundOn ? (
              <Volume2 className="h-3.5 w-3.5 text-indigo-300" />
            ) : (
              <VolumeX className="h-3.5 w-3.5 text-zinc-500" />
            )}
          </button>

          <a
            href="#contato"
            className="hidden rounded-full bg-zinc-100 px-4 py-1.5 text-xs font-semibold text-zinc-950 transition-all hover:bg-white sm:inline-flex"
          >
            Falar comigo
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Fechar menu' : 'Abrir menu'}
            className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/[0.08] text-zinc-300 transition-colors hover:bg-white/[0.06] md:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </nav>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <div className="mt-2 rounded-2xl border border-white/[0.09] bg-zinc-950/95 p-3 shadow-2xl backdrop-blur-xl md:hidden">
          <ul className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="block rounded-xl px-3.5 py-2.5 text-sm text-zinc-300 transition-colors hover:bg-white/[0.06] hover:text-white"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href="#contato"
            onClick={() => setMobileOpen(false)}
            className="mt-2 block w-full rounded-xl bg-zinc-100 py-2.5 text-center text-sm font-semibold text-zinc-950"
          >
            Falar comigo
          </a>
        </div>
      )}
    </header>
  );
}
