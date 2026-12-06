import { Database, Globe, MessageSquare, Send, Table2, Workflow } from 'lucide-react';

export function AnimatedBeamFlow() {
  return (
    <div className="relative mt-5 overflow-hidden rounded-xl border border-white/[0.07] bg-[#0b0b0f] p-4 sm:p-5">
      {/* Subtle radial glow behind central engine */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(99,102,241,0.16),transparent_62%)]"
      />

      {/* Animated SVG connecting beams */}
      <svg
        aria-hidden="true"
        viewBox="0 0 560 190"
        fill="none"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 h-full w-full"
      >
        {/* Static subtle base tracks */}
        <path d="M166 40 C205 40, 205 95, 232 95" stroke="rgba(255,255,255,0.09)" strokeWidth="1.5" />
        <path d="M166 95 H232" stroke="rgba(255,255,255,0.09)" strokeWidth="1.5" />
        <path d="M166 150 C205 150, 205 95, 232 95" stroke="rgba(255,255,255,0.09)" strokeWidth="1.5" />
        <path d="M328 95 C356 95, 358 58, 394 58" stroke="rgba(255,255,255,0.09)" strokeWidth="1.5" />
        <path d="M328 95 C356 95, 358 132, 394 132" stroke="rgba(255,255,255,0.09)" strokeWidth="1.5" />

        {/* Animated energy beams */}
        <path
          d="M166 40 C205 40, 205 95, 232 95"
          stroke="url(#beam-indigo)"
          strokeWidth="2"
          className="animate-beam-dash"
        />
        <path
          d="M166 95 H232"
          stroke="url(#beam-cyan)"
          strokeWidth="2"
          className="animate-beam-dash"
        />
        <path
          d="M166 150 C205 150, 205 95, 232 95"
          stroke="url(#beam-amber)"
          strokeWidth="2"
          className="animate-beam-dash"
        />
        <path
          d="M328 95 C356 95, 358 58, 394 58"
          stroke="url(#beam-emerald)"
          strokeWidth="2"
          className="animate-beam-dash"
        />
        <path
          d="M328 95 C356 95, 358 132, 394 132"
          stroke="url(#beam-violet)"
          strokeWidth="2"
          className="animate-beam-dash"
        />

        <defs>
          <linearGradient id="beam-indigo" x1="166" y1="40" x2="232" y2="95" gradientUnits="userSpaceOnUse">
            <stop stopColor="#818cf8" stopOpacity="0.25" />
            <stop offset="1" stopColor="#818cf8" />
          </linearGradient>
          <linearGradient id="beam-cyan" x1="166" y1="95" x2="232" y2="95" gradientUnits="userSpaceOnUse">
            <stop stopColor="#38bdf8" stopOpacity="0.25" />
            <stop offset="1" stopColor="#38bdf8" />
          </linearGradient>
          <linearGradient id="beam-amber" x1="166" y1="150" x2="232" y2="95" gradientUnits="userSpaceOnUse">
            <stop stopColor="#fbbf24" stopOpacity="0.25" />
            <stop offset="1" stopColor="#fbbf24" />
          </linearGradient>
          <linearGradient id="beam-emerald" x1="328" y1="95" x2="394" y2="58" gradientUnits="userSpaceOnUse">
            <stop stopColor="#818cf8" />
            <stop offset="1" stopColor="#4ade80" />
          </linearGradient>
          <linearGradient id="beam-violet" x1="328" y1="95" x2="394" y2="132" gradientUnits="userSpaceOnUse">
            <stop stopColor="#818cf8" />
            <stop offset="1" stopColor="#c084fc" />
          </linearGradient>
        </defs>
      </svg>

      {/* Nodes Grid */}
      <div className="relative z-10 grid grid-cols-3 items-center gap-3">
        {/* Inputs */}
        <div className="flex flex-col gap-2.5">
          <div className="flex items-center gap-2 rounded-lg border border-white/[0.08] bg-[#131318] px-2.5 py-2 text-xs text-zinc-200 shadow-sm">
            <Globe className="h-3.5 w-3.5 shrink-0 text-indigo-400" />
            <span className="truncate font-medium">Site / Form</span>
          </div>
          <div className="flex items-center gap-2 rounded-lg border border-white/[0.08] bg-[#131318] px-2.5 py-2 text-xs text-zinc-200 shadow-sm">
            <Table2 className="h-3.5 w-3.5 shrink-0 text-sky-400" />
            <span className="truncate font-medium">Planilhas</span>
          </div>
          <div className="flex items-center gap-2 rounded-lg border border-white/[0.08] bg-[#131318] px-2.5 py-2 text-xs text-zinc-200 shadow-sm">
            <MessageSquare className="h-3.5 w-3.5 shrink-0 text-amber-400" />
            <span className="truncate font-medium">Webhooks</span>
          </div>
        </div>

        {/* Center Processor */}
        <div className="flex justify-center">
          <div className="flex flex-col items-center gap-1.5 rounded-2xl border border-indigo-500/40 bg-[#131428] px-3.5 py-3.5 text-center shadow-[0_0_25px_rgba(99,102,241,0.25)]">
            <Workflow className="h-5 w-5 text-indigo-300" />
            <span className="font-mono text-[11px] font-semibold tracking-tight text-indigo-100">
              Node · Python
            </span>
            <span className="text-[10px] text-indigo-300/80">Automação</span>
          </div>
        </div>

        {/* Outputs */}
        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-2 rounded-lg border border-emerald-500/20 bg-[#131318] px-2.5 py-2 text-xs text-zinc-200 shadow-sm">
            <Send className="h-3.5 w-3.5 shrink-0 text-emerald-400" />
            <span className="truncate font-medium">WhatsApp / E-mail</span>
          </div>
          <div className="flex items-center gap-2 rounded-lg border border-violet-500/20 bg-[#131318] px-2.5 py-2 text-xs text-zinc-200 shadow-sm">
            <Database className="h-3.5 w-3.5 shrink-0 text-violet-400" />
            <span className="truncate font-medium">CRM / Relatório</span>
          </div>
        </div>
      </div>
    </div>
  );
}
