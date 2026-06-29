import { useEffect, useRef } from 'react';

const CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()_+~|}{[]:;?><';

interface ScrambleInProps {
  text: string;
  delay: number;
  triggered: boolean;
  className?: string;
}

export function ScrambleIn({ text, delay, triggered, className }: ScrambleInProps) {
  const spanRef = useRef<HTMLSpanElement>(null);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    if (!triggered) return;

    const timer = setTimeout(() => {
      let cursor = 0;
      intervalRef.current = setInterval(() => {
        cursor += 0.5;
        const revealed = Math.floor(cursor);

        if (!spanRef.current) return;

        let display = '';
        for (let i = 0; i < text.length; i++) {
          if (text[i] === ' ') {
            display += ' ';
          } else if (i < revealed) {
            display += text[i];
          } else if (i < revealed + 3) {
            display += CHARS[Math.floor(Math.random() * CHARS.length)];
          } else {
            display += '';
          }
        }
        spanRef.current.textContent = display;

        if (revealed >= text.length) {
          if (intervalRef.current) clearInterval(intervalRef.current);
          spanRef.current.textContent = text;
        }
      }, 25);
    }, delay);

    return () => {
      clearTimeout(timer);
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [triggered, text, delay]);

  if (!triggered) {
    return <span className={className}>{'\u00A0'.repeat(text.length)}</span>;
  }

  return <span ref={spanRef} className={className}>{''}</span>;
}
