import { motion } from 'framer-motion';

const layers = [
  { num: 'Step 1', name: 'Eat Cake' },
  { num: 'Step 2', name: 'Make Memories' },
  { num: 'Step 3', name: 'Feel Loved' },
];

export function ArchitectureSection() {
  return (
    <section className="min-h-screen flex items-center justify-center bg-black overflow-hidden">
      <div className="w-full max-w-3xl mx-auto px-6 py-32 text-center">
        {/* Heading block */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.0 }}
          viewport={{ once: true, amount: 0.4 }}
        >
          <p
            className="text-white/40 uppercase tracking-[0.2em] mb-8"
            style={{ fontSize: 'clamp(13px, 1.5vw, 14px)' }}
          >
            Today's Agenda
          </p>
          <h2
            className="text-white font-light leading-[1.15] tracking-[-0.02em] mb-10"
            style={{ fontSize: 'clamp(28px, 6vw, 56px)' }}
          >
            One day. Infinite love.
          </h2>
          <p
            className="text-white/45 leading-relaxed max-w-xl mx-auto"
            style={{ fontSize: 'clamp(15px, 1.8vw, 17px)' }}
          >
            Step one: breathe in, it's your birthday. Step two: let every good thing
            that's coming to you, come. Step three: know that you are deeply, genuinely celebrated.
          </p>
        </motion.div>

        {/* Layer cards */}
        <motion.div
          className="mt-20 flex flex-col items-center gap-4"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1.2, delay: 0.4 }}
          viewport={{ once: true, amount: 0.4 }}
        >
          {layers.map((layer) => (
            <div
              key={layer.num}
              className="w-full max-w-md h-[72px] border border-white/10 rounded-lg flex items-center justify-between px-6"
            >
              <span
                className="text-white/30 uppercase tracking-[0.15em]"
                style={{ fontSize: 12 }}
              >
                {layer.num}
              </span>
              <span
                className="text-white font-light"
                style={{ fontSize: 'clamp(16px, 2vw, 18px)' }}
              >
                {layer.name}
              </span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
