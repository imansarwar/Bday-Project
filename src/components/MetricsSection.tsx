import { motion } from 'framer-motion';

const METRICS_VIDEO =
  'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260622_095810_ecea3dd2-fc5e-4e41-8696-4219290b6589.mp4';

const metrics = [
  { value: '100%', label: 'Best Friend Rating' },
  { value: '∞', label: 'Good Vibes Given' },
  { value: '1 of 1', label: 'In This Entire World' },
];

export function MetricsSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Video background */}
      <video
        src={METRICS_VIDEO}
        className="absolute inset-0 w-full h-full object-cover"
        autoPlay
        muted
        loop
        playsInline
      />

      {/* Content */}
      <div className="relative z-10 w-full max-w-6xl mx-auto pt-32 pb-32 px-6">
        {/* Subtitle */}
        <motion.p
          className="text-white/40 uppercase text-center mb-20 tracking-[0.2em]"
          style={{ fontSize: 'clamp(13px, 1.5vw, 14px)' }}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1.2 }}
          viewport={{ once: true, amount: 0.3 }}
        >
          Birthday Stats
        </motion.p>

        {/* Metrics grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-16 md:gap-8">
          {metrics.map((metric, i) => (
            <motion.div
              key={metric.label}
              className="text-center"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: i * 0.15 }}
              viewport={{ once: true, amount: 0.3 }}
            >
              <div
                className="text-white font-light tracking-[-0.04em] leading-none"
                style={{ fontSize: 'clamp(48px, 10vw, 96px)' }}
              >
                {metric.value}
              </div>
              <div
                className="text-white/40 mt-4 tracking-wide"
                style={{ fontSize: 'clamp(13px, 1.5vw, 15px)' }}
              >
                {metric.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
