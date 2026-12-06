import { useEffect, useState } from 'react';
import { ArrowUpRight, Globe } from 'lucide-react';
import { getAutoPreviewUrl, getDisplayDomain } from '../../lib/utils';

interface ProjectPreviewProps {
  title: string;
  liveUrl: string;
  previewImage?: string;
}

type PreviewStage = 'local' | 'auto' | 'fallback';

export function ProjectPreview({ title, liveUrl, previewImage }: ProjectPreviewProps) {
  const hasLocal = Boolean(previewImage && previewImage.trim().length > 0);
  const [stage, setStage] = useState<PreviewStage>(hasLocal ? 'local' : 'auto');
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setStage(hasLocal ? 'local' : 'auto');
    setLoaded(false);
  }, [hasLocal, previewImage, liveUrl]);

  const domain = getDisplayDomain(liveUrl);
  const isGithubLink = domain === 'github.com';
  const openLabel = isGithubLink ? 'Abrir no GitHub' : 'Abrir na Vercel';
  const imgSrc =
    stage === 'local' && previewImage
      ? previewImage
      : stage === 'auto'
        ? getAutoPreviewUrl(liveUrl)
        : '';

  function handleImageError() {
    if (stage === 'local') {
      setStage('auto');
      setLoaded(false);
    } else {
      setStage('fallback');
      setLoaded(true);
    }
  }

  return (
    <a
      href={liveUrl}
      target="_blank"
      rel="noreferrer"
      data-cursor="preview"
      aria-label={`Abrir pré-visualização ao vivo de ${title}`}
      className="group/preview relative block overflow-hidden rounded-xl border border-white/[0.08] bg-[#0c0c10]"
    >
      {/* Mini browser top bar */}
      <div className="flex items-center justify-between border-b border-white/[0.07] bg-zinc-950/90 px-3 py-2">
        <div className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-zinc-700 transition-colors group-hover/preview:bg-rose-400/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-zinc-700 transition-colors group-hover/preview:bg-amber-400/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-zinc-700 transition-colors group-hover/preview:bg-emerald-400/80" />
        </div>

        <div className="mx-3 flex max-w-[65%] items-center gap-1.5 rounded-md border border-white/[0.06] bg-zinc-900/80 px-2.5 py-0.5 font-mono text-[11px] text-zinc-400">
          <Globe className="h-3 w-3 shrink-0 text-zinc-500" />
          <span className="truncate">{domain}</span>
        </div>

        <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-zinc-500 transition-transform duration-300 group-hover/preview:-translate-y-0.5 group-hover/preview:translate-x-0.5 group-hover/preview:text-zinc-200" />
      </div>

      {/* Preview Viewport (16:10) */}
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0b0b0f]">
        {!loaded && stage !== 'fallback' && (
          <div className="absolute inset-0 animate-pulse bg-gradient-to-br from-zinc-900 via-zinc-800/50 to-zinc-900" />
        )}

        {stage !== 'fallback' ? (
          <img
            src={imgSrc}
            alt={`Pré-visualização de ${title}`}
            loading="lazy"
            onLoad={() => setLoaded(true)}
            onError={handleImageError}
            className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover/preview:scale-[1.03]"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-[radial-gradient(circle_at_50%_30%,rgba(99,102,241,0.16),transparent_65%)] p-6 text-center">
            <Globe className="h-7 w-7 text-indigo-400/80" />
            <p className="text-sm font-medium text-zinc-200">{title}</p>
            <p className="font-mono text-xs text-zinc-500">{domain}</p>
          </div>
        )}

        {/* Hover Overlay CTA */}
        <div className="pointer-events-none absolute inset-0 flex items-end justify-end bg-gradient-to-t from-black/65 via-black/10 to-transparent p-3 opacity-0 transition-opacity duration-300 group-hover/preview:opacity-100">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-zinc-950/90 px-3 py-1.5 text-xs font-medium text-zinc-100 backdrop-blur-md">
            {openLabel}
            <ArrowUpRight className="h-3.5 w-3.5 text-indigo-400" />
          </span>
        </div>
      </div>
    </a>
  );
}
