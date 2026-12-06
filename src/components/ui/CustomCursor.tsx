import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useMotionValue, useSpring } from 'framer-motion';

type CursorVariant = 'default' | 'pointer' | 'preview';

interface ClickRipple {
  id: number;
  x: number;
  y: number;
}

const INTERACTIVE_SELECTOR = 'a, button, [role="button"], [role="tab"], input, textarea, select';

export function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [variant, setVariant] = useState<CursorVariant>('default');
  const [pressed, setPressed] = useState(false);
  const [ripples, setRipples] = useState<ClickRipple[]>([]);

  // Raw instant coordinates for inner dot
  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  // Smooth spring-driven coordinates for trailing outer ring
  const ringX = useSpring(mouseX, { stiffness: 320, damping: 28, mass: 0.45 });
  const ringY = useSpring(mouseY, { stiffness: 320, damping: 28, mass: 0.45 });

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!finePointer || reducedMotion) return;

    setEnabled(true);
    let rippleId = 0;

    function resolveVariant(target: EventTarget | null): CursorVariant {
      if (!(target instanceof Element)) return 'default';
      if (target.closest('[data-cursor="preview"]')) return 'preview';
      if (target.closest(INTERACTIVE_SELECTOR)) return 'pointer';
      return 'default';
    }

    function handleMouseMove(e: MouseEvent) {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);

      if (!document.documentElement.classList.contains('custom-cursor-active')) {
        document.documentElement.classList.add('custom-cursor-active');
      }
      setVisible(true);
      setVariant(resolveVariant(e.target));
    }

    function handleMouseDown(e: MouseEvent) {
      setPressed(true);
      const id = ++rippleId;
      setRipples((prev) => [...prev.slice(-4), { id, x: e.clientX, y: e.clientY }]);
      window.setTimeout(() => {
        setRipples((prev) => prev.filter((item) => item.id !== id));
      }, 480);
    }

    function handleMouseUp() {
      setPressed(false);
    }

    function handleMouseLeave() {
      setVisible(false);
      setPressed(false);
    }

    function handleMouseEnter() {
      setVisible(true);
    }

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mouseup', handleMouseUp);
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mouseenter', handleMouseEnter);

    return () => {
      document.documentElement.classList.remove('custom-cursor-active');
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseenter', handleMouseEnter);
    };
  }, [mouseX, mouseY]);

  if (!enabled) return null;

  const isHover = variant === 'pointer' || variant === 'preview';
  const ringSize = variant === 'preview' ? 54 : variant === 'pointer' ? 42 : 28;
  const ringScale = pressed ? 0.78 : 1;

  return (
    <>
      {/* Click Ripple Waves */}
      <AnimatePresence>
        {ripples.map((ripple) => (
          <motion.span
            key={ripple.id}
            aria-hidden="true"
            initial={{ opacity: 0.65, scale: 0.35 }}
            animate={{ opacity: 0, scale: 2.2 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            style={{ left: ripple.x, top: ripple.y, translateX: '-50%', translateY: '-50%' }}
            className="pointer-events-none fixed z-[9997] h-8 w-8 rounded-full border border-indigo-400/70"
          />
        ))}
      </AnimatePresence>

      {/* Smooth Spring Outer Ring */}
      <motion.div
        aria-hidden="true"
        style={{ x: ringX, y: ringY, translateX: '-50%', translateY: '-50%' }}
        animate={{
          width: ringSize,
          height: ringSize,
          opacity: visible ? 1 : 0,
          scale: ringScale,
          borderColor:
            variant === 'preview'
              ? 'rgba(129, 140, 248, 0.85)'
              : isHover
                ? 'rgba(129, 140, 248, 0.65)'
                : 'rgba(244, 244, 245, 0.28)',
          backgroundColor:
            variant === 'preview'
              ? 'rgba(99, 102, 241, 0.16)'
              : isHover
                ? 'rgba(99, 102, 241, 0.1)'
                : 'rgba(255, 255, 255, 0.02)',
        }}
        transition={{
          width: { type: 'spring', stiffness: 420, damping: 30 },
          height: { type: 'spring', stiffness: 420, damping: 30 },
          scale: { type: 'spring', stiffness: 500, damping: 26 },
          opacity: { duration: 0.16 },
          backgroundColor: { duration: 0.2 },
          borderColor: { duration: 0.2 },
        }}
        className="pointer-events-none fixed left-0 top-0 z-[9998] flex items-center justify-center rounded-full border backdrop-blur-[1px]"
      >
        {variant === 'preview' && (
          <motion.span
            initial={{ opacity: 0, scale: 0.7 }}
            animate={{ opacity: 1, scale: 1 }}
            className="font-mono text-[9px] font-semibold uppercase tracking-wider text-indigo-100"
          >
            Ver ↗
          </motion.span>
        )}
      </motion.div>

      {/* Crisp Zero-Lag Center Dot */}
      <motion.div
        aria-hidden="true"
        style={{ x: mouseX, y: mouseY, translateX: '-50%', translateY: '-50%' }}
        animate={{
          opacity: visible ? (variant === 'preview' ? 0 : 1) : 0,
          scale: pressed ? 1.55 : isHover ? 0.7 : 1,
          backgroundColor: isHover ? '#818cf8' : '#f4f4f5',
        }}
        transition={{
          scale: { type: 'spring', stiffness: 520, damping: 28 },
          opacity: { duration: 0.14 },
        }}
        className="pointer-events-none fixed left-0 top-0 z-[9999] h-1.5 w-1.5 rounded-full shadow-[0_0_10px_rgba(129,140,248,0.8)]"
      />
    </>
  );
}
