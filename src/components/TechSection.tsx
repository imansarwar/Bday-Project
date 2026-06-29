import { motion } from 'framer-motion';

const TECH_VIDEO =
  'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260622_095750_32a52ce0-2005-45c9-9093-41f03fde9530.mp4';

const features = [
  {
    title: 'Unforgettable Moments',
    desc: 'Every memory we made together lives rent-free in my head forever.',
  },
  {
    title: 'Zero Judgment Zone',
    desc: 'The only person I can be completely unhinged around. Thank you for that.',
  },
  {
    title: 'Loyalty Unlocked',
    desc: 'Showing up without being asked, every single time, without fail.',
  },
  {
    title: 'Certified Legend',
    desc: 'Scientifically verified: no one does it like you do.',
  },
];

export function TechSection() {
  return (
    <section className="relative w-full h-screen h-[100dvh] overflow-hidden flex flex-col">
      {/* Video background */}
      <video
        src={TECH_VIDEO}
        className="absolute inset-0 w-full h-full object-cover"
        autoPlay
        muted
        loop
        playsInline
      />

      {/* Content */}
      <div className="relative z-10 flex flex-col h-full px-8 sm:px-12 md:px-16 py-12 sm:py-16">
        {/* Top area */}
        <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-6">
          {/* Left heading */}
          <motion.h2
            className="text-white font-light leading-[0.95] tracking-[-0.03em]"
            style={{ fontSize: 'clamp(36px, 8vw, 72px)' }}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.0 }}
            viewport={{ once: true, amount: 0.3 }}
          >
            You Are
            <br />
            Legendary
          </motion.h2>

          {/* Right paragraph */}
          <motion.p
            className="text-white/50 leading-relaxed max-w-xs md:text-right md:pt-2"
            style={{ fontSize: 'clamp(13px, 1.5vw, 15px)' }}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.0, delay: 0.2 }}
            viewport={{ once: true, amount: 0.3 }}
          >
            There is exactly one person on this planet built like you. Today, we shut
            everything else down and celebrate that person entirely.
          </motion.p>
        </div>

        {/* Spacer */}
        <div className="flex-1" />

        {/* Bottom feature grid */}
        <motion.div
          className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-6"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1.0, delay: 0.3 }}
          viewport={{ once: true, amount: 0.2 }}
        >
          {features.map((feature, i) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: i * 0.1 }}
              viewport={{ once: true, amount: 0.2 }}
            >
              <div
                className="text-white font-normal mb-2"
                style={{ fontSize: 'clamp(14px, 1.5vw, 16px)' }}
              >
                {feature.title}
              </div>
              <div
                className="text-white/40 leading-relaxed"
                style={{ fontSize: 'clamp(12px, 1.2vw, 14px)' }}
              >
                {feature.desc}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
