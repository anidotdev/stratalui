import { useEffect, useRef } from 'react';

/** Cycle decorative ASCII frames; reduced motion and hidden tabs stay still. */
export function useAsciiFrames(frames: string[], interval = 140) {
  const ref = useRef<HTMLSpanElement>(null);
  const key = frames.join('|');

  useEffect(() => {
    const node = ref.current;
    if (!node || !key || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const list = frames;
    let i = 0;
    const timer = window.setInterval(() => {
      if (document.hidden) return;
      i = (i + 1) % list.length;
      node.textContent = list[i];
    }, interval);
    return () => window.clearInterval(timer);
  }, [key, interval]);

  return ref;
}
