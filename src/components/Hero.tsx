import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { ScrambleIn } from './ScrambleIn';

const HERO_VIDEO =
  'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260622_083515_290e5a10-0b95-41af-a5e2-32b6389baa4d.mp4';

interface HeroProps {
  entranceComplete: boolean;
}

export function Hero({ entranceComplete }: HeroProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const isSeeking = useRef(false);
  const pendingDelta = useRef(0);

  // Mouse-scrub video
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const onMouseMove = (e: MouseEvent) => {
      pendingDelta.current += e.movementX * 0.8;
      if (!isSeeking.current) {
        applySeek();
      }
    };

    const applySeek = () => {
      const v = videoRef.current;
      if (!v || !v.duration) return;
      isSeeking.current = true;
      const delta = pendingDelta.current;
      pendingDelta.current = 0;
      const newTime = Math.max(0, Math.min(v.duration, v.currentTime + delta / window.innerWidth * v.duration));
      v.currentTime = newTime;
    };

    const onSeeked = () => {
      if (pendingDelta.current !== 0) {
        applySeek();
      } else {
        isSeeking.current = false;
      }
    };

    window.addEventListener('mousemove', onMouseMove);
    video.addEventListener('seeked', onSeeked);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      video.removeEventListener('seeked', onSeeked);
    };
  }, []);

  return (
    <section className="relative w-full h-screen h-[100dvh] overflow-hidden flex flex-col">
      {/* Video background */}
      <video
        ref={videoRef}
        src={HERO_VIDEO}
        className="absolute inset-0 w-full h-full object-cover"
        muted
        playsInline
        preload="auto"
      />

      {/* Dot grid overlay */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: 'radial-gradient(#ffffff 1px, transparent 1px)',
          backgroundSize: '24px 24px',
          opacity: 0.05,
          zIndex: 1,
        }}
      />

      {/* Background watermark */}
      <div
        className="absolute inset-0 flex items-center justify-center pointer-events-none"
        style={{ zIndex: 1, paddingTop: 50 }}
      >
        <span
          style={{
            fontFamily: '"Anton SC", sans-serif',
            fontSize: 'clamp(120px, 30vw, 521px)',
            textTransform: 'uppercase',
            letterSpacing: '-4px',
            opacity: 0.10,
            background: 'radial-gradient(circle, rgba(142,127,148,0) 0%, #8E7F94 70%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
            userSelect: 'none',
            lineHeight: 1,
          }}
        >
          CELEBRATION
        </span>
      </div>

      {/* Content — pushed to bottom */}
      <motion.div
        className="relative flex flex-col flex-1 px-4 sm:px-6 md:px-8 pt-20 sm:pt-24 pb-8 sm:pb-12"
        style={{ zIndex: 2 }}
        animate={{ opacity: entranceComplete ? 1 : 0 }}
        transition={{ duration: 1 }}
      >
        {/* Spacer */}
        <div className="flex-1" />

        {/* Bottom row */}
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          {/* Left column */}
          <div className="flex flex-col gap-4">
            <h1
              className="text-white font-light leading-[0.95] tracking-[-0.03em]"
              style={{ fontSize: 'clamp(40px, 10vw, 100px)' }}
            >
              <ScrambleIn text="Happy" delay={200} triggered={entranceComplete} />
              <br />
              <ScrambleIn text="Birthday" delay={500} triggered={entranceComplete} />
            </h1>

            <motion.p
              className="max-w-sm text-white/60 leading-relaxed"
              style={{ fontSize: 'clamp(13px, 1.5vw, 15px)' }}
              initial={{ opacity: 0, y: 25 }}
              animate={entranceComplete ? { opacity: 1, y: 0 } : { opacity: 0, y: 25 }}
              transition={{ duration: 0.9, ease: [0.215, 0.61, 0.355, 1.0], delay: 0.2 }}
            >
              Built at the intersection of friendship and joy. Today we celebrate you —
              every laugh, every memory, every moment that makes you the most
              incredible person in the room.
            </motion.p>
          </div>

          {/* Right heading */}
          <h1
            className="text-white font-light leading-[0.95] tracking-[-0.03em] text-left md:text-right"
            style={{ fontSize: 'clamp(40px, 10vw, 100px)' }}
          >
            <ScrambleIn text="Your" delay={700} triggered={entranceComplete} />
            <br />
            <ScrambleIn text="Day" delay={1000} triggered={entranceComplete} />
          </h1>
        </div>
      </motion.div>
    </section>
  );
}
