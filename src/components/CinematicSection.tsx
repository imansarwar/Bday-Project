import { useRef } from 'react';
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
  useMotionTemplate,
} from 'framer-motion';

const CINEMATIC_VIDEO =
  'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260622_092455_089c54f8-3b03-4966-9df1-e9746063d0ef.mp4';

export function CinematicSection() {
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 15,
    damping: 32,
    mass: 1.8,
  });

  const yScaleValue = useTransform(smoothProgress, [0, 1], [60, -120]);
  const opacity = useTransform(smoothProgress, [0.3, 0.5], [0, 1]);

  const transform = useMotionTemplate`rotateX(24deg) translateY(${yScaleValue}px) translateZ(15px)`;

  return (
    <section
      ref={sectionRef}
      className="relative w-full h-screen h-[100dvh] overflow-hidden flex items-center justify-center"
    >
      {/* Video background */}
      <video
        src={CINEMATIC_VIDEO}
        className="absolute inset-0 w-full h-full object-cover"
        autoPlay
        muted
        loop
        playsInline
      />

      {/* Top gradient fade */}
      <div
        className="absolute top-0 left-0 right-0 pointer-events-none"
        style={{
          height: 180,
          background: 'linear-gradient(to bottom, #010103, transparent)',
          zIndex: 10,
        }}
      />

      {/* 3D text */}
      <div
        className="relative w-full max-w-5xl px-6 sm:px-12 flex items-center justify-center"
        style={{ perspective: 400, zIndex: 5 }}
      >
        <motion.p
          className="font-sans font-normal text-white text-center select-none leading-[1.35] tracking-[-0.02em]"
          style={{
            fontSize: 'clamp(22px, 5vw, 42px)',
            transform,
            opacity,
          }}
        >
          A friendship built on trust, laughter, and the kind of memories that never fade.
          You make every room brighter just by walking in. Every shared moment is
          irreplaceable, every inside joke a treasure. Today is yours — completely, entirely,
          overwhelmingly yours. Happy birthday to someone who deserves the whole world.
        </motion.p>
      </div>
    </section>
  );
}
