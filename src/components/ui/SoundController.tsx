import { useEffect } from 'react';
import { playClick, playHoverTick } from '../../lib/sound';

const INTERACTIVE_SELECTOR = 'a, button, [role="button"], [role="tab"], [data-cursor="preview"]';

export function SoundController() {
  useEffect(() => {
    let lastHoveredEl: Element | null = null;

    function handlePointerDown(event: PointerEvent) {
      if (event.button !== 0 && event.pointerType === 'mouse') return;
      const target = event.target instanceof Element ? event.target : null;

      if (target?.closest('[data-sound="custom"]')) {
        return;
      }

      const isInteractive = Boolean(target?.closest(INTERACTIVE_SELECTOR));
      playClick(!isInteractive);
    }

    function handlePointerOver(event: PointerEvent) {
      if (event.pointerType !== 'mouse') return;
      const target = event.target instanceof Element ? event.target : null;
      const interactiveEl = target?.closest(INTERACTIVE_SELECTOR) ?? null;

      if (interactiveEl && interactiveEl !== lastHoveredEl) {
        lastHoveredEl = interactiveEl;
        playHoverTick();
      } else if (!interactiveEl) {
        lastHoveredEl = null;
      }
    }

    window.addEventListener('pointerdown', handlePointerDown, { passive: true });
    window.addEventListener('pointerover', handlePointerOver, { passive: true });

    return () => {
      window.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('pointerover', handlePointerOver);
    };
  }, []);

  return null;
}
