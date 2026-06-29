import { useEffect, useRef, type CSSProperties } from 'react';

const CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()_+~|}{[]:;?><';

interface ScrambleTextProps {
  text: string;
  isHovered: boolean;
  className?: string;
  style?: CSSProperties;
}

export function ScrambleText({ text, isHovered, className, style }: ScrambleTextProps) {
  const spanRef = useRef<HTMLSpanElement>(null);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const frameRef = useRef(0);

  useEffect(() => {
    if (intervalRef.current) clearInterval(intervalRef.current);

    if (!isHovered) {
      if (spanRef.current) spanRef.current.textContent = text;
      return;
    }

    frameRef.current = 0;
    intervalRef.current = setInterval(() => {
      frameRef.current++;
      const revealed = Math.floor(frameRef.current / 4);

      if (!spanRef.current) return;

      let display = '';
      for (let i = 0; i < text.length; i++) {
        if (text[i] === ' ') {
          display += ' ';
        } else if (i < revealed) {
          display += text[i];
        } else {
          display += CHARS[Math.floor(Math.random() * CHARS.length)];
        }
      }
      spanRef.current.textContent = display;

      if (revealed >= text.length) {
        if (intervalRef.current) clearInterval(intervalRef.current);
        spanRef.current.textContent = text;
      }
    }, 25);

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [isHovered, text]);

  return <span ref={spanRef} className={className} style={style}>{text}</span>;
}
