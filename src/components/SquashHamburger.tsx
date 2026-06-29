import { motion } from 'framer-motion';

interface SquashHamburgerProps {
  isOpen: boolean;
  onClick: () => void;
  isMobile?: boolean;
}

export function SquashHamburger({ isOpen, onClick, isMobile = false }: SquashHamburgerProps) {
  const w = isMobile ? 15 : 18;
  const h = isMobile ? 10 : 12;
  const barH = isMobile ? 1.2 : 1.5;

  const spring = { type: 'spring' as const, stiffness: 300, damping: 20 };

  return (
    <button
      onClick={onClick}
      style={{ width: w, height: h, position: 'relative', background: 'none', border: 'none', cursor: 'pointer', flexShrink: 0 }}
      aria-label="Toggle menu"
    >
      {/* Top bar */}
      <motion.span
        style={{
          position: 'absolute',
          left: 0,
          width: '100%',
          height: barH,
          background: '#fff',
          borderRadius: barH,
          top: 0,
          originX: 0.5,
          originY: 0.5,
        }}
        animate={isOpen
          ? { rotate: 45, y: h / 2 - barH / 2 }
          : { rotate: 0, y: 0 }
        }
        transition={spring}
      />
      {/* Middle bar */}
      <motion.span
        style={{
          position: 'absolute',
          left: 0,
          width: '100%',
          height: barH,
          background: '#fff',
          borderRadius: barH,
          top: '50%',
          marginTop: -barH / 2,
          originX: 0.5,
          originY: 0.5,
        }}
        animate={isOpen
          ? { opacity: 0, scaleX: 0 }
          : { opacity: 1, scaleX: 1 }
        }
        transition={spring}
      />
      {/* Bottom bar */}
      <motion.span
        style={{
          position: 'absolute',
          left: 0,
          width: '100%',
          height: barH,
          background: '#fff',
          borderRadius: barH,
          bottom: 0,
          originX: 0.5,
          originY: 0.5,
        }}
        animate={isOpen
          ? { rotate: -45, y: -(h / 2 - barH / 2) }
          : { rotate: 0, y: 0 }
        }
        transition={spring}
      />
    </button>
  );
}
