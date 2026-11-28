import { useEffect, useRef } from 'react';
import { cn } from '../../../lib/cn';
import './glitch-text.css';

const GLITCH_CHARS = '#%&@$*+=~<>/\\|_-';

export interface Props {

  /** Text to render. */
  text: string;
  /** Extra CSS classes. */
  className?: string;
}

export default function GlitchText({ text, className = '' }: Props) {
  const nodeRef = useRef<HTMLSpanElement>(null);
  const textRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const node = nodeRef.current;
    const textNode = textRef.current;
    if (!node || !textNode || !text) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let run = 0;
    let last = 0;
    let seed = 1;
    const random = () => {
      seed = (seed * 1664525 + 1013904223) >>> 0;
      return seed / 4294967296;
    };
    const play = (duration = 600) => {
      const token = ++run;
      const start = performance.now();
      const tick = (now: number) => {
        if (token !== run) return;
        const progress = Math.min(1, (now - start) / duration);
        const resolved = Math.floor(progress * text.length);
        let out = '';
        for (let i = 0; i < text.length; i += 1) {
          const ch = text[i];
          out += i < resolved || ch === ' '
            ? ch
            : GLITCH_CHARS[Math.floor(random() * GLITCH_CHARS.length)];
        }
        textNode.textContent = out;
        if (progress < 1) requestAnimationFrame(tick);
        else textNode.textContent = text;
      };
      requestAnimationFrame(tick);
    };
    const timer = window.setTimeout(() => play(600), 120);
    const onEnter = () => {
      const now = performance.now();
      if (now - last < 400) return;
      last = now;
      play(420);
    };
    if (window.matchMedia('(hover: hover)').matches) node.addEventListener('mouseenter', onEnter);
    return () => {
      window.clearTimeout(timer);
      run += 1;
      node.removeEventListener('mouseenter', onEnter);
      textNode.textContent = text;
    };
  }, [text]);

  return (
    <span ref={nodeRef} className={cn(['glitch', className])}>
  <span className="sr-only">{text}</span>
  <span ref={textRef} aria-hidden="true">{text}</span>
</span>
  );
}
