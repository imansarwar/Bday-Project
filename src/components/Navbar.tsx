import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SynapseXLogo } from './SynapseXLogo';
import { ScrambleText } from './ScrambleText';
import { SquashHamburger } from './SquashHamburger';

interface NavbarProps {
  entranceComplete: boolean;
}

const spring = { type: 'spring' as const, stiffness: 350, damping: 28 };

export function Navbar({ entranceComplete }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [logoHovered, setLogoHovered] = useState(false);
  const [downloadHovered, setDownloadHovered] = useState(false);
  const [aboutHovered, setAboutHovered] = useState(false);
  const [metricsHovered, setMetricsHovered] = useState(false);

  const scrollTo = (y: number) => {
    window.scrollTo({ top: y, behavior: 'smooth' });
    setMenuOpen(false);
  };

  return (
    <motion.header
      className="fixed top-0 left-0 right-0 z-50 h-20 flex items-center px-4 sm:px-6"
      animate={{ opacity: entranceComplete ? 1 : 0 }}
      transition={{ duration: 0.8 }}
      style={{ pointerEvents: entranceComplete ? 'auto' : 'none' }}
    >
      {/* ── DESKTOP NAV (hidden on xs) ── */}
      <div className="hidden sm:flex w-full items-center justify-between">
        {/* Left group */}
        <div className="flex items-center gap-2">
          {/* Logo pill — hidden when menu open on md and below */}
          <motion.div
            className={`flex items-center gap-2.5 h-12 px-5 rounded-[14px] cursor-pointer select-none ${menuOpen ? 'hidden md:flex' : 'flex'}`}
            style={{ background: 'rgba(255,255,255,0.15)', backdropFilter: 'blur(12px)' }}
            whileHover={{ scale: 1.02, background: 'rgba(255,255,255,0.22)' } as any}
            whileTap={{ scale: 0.98 }}
            onHoverStart={() => setLogoHovered(true)}
            onHoverEnd={() => setLogoHovered(false)}
          >
            <SynapseXLogo size={18} className="text-white flex-shrink-0" />
            <ScrambleText
              text="SynapseX"
              isHovered={logoHovered}
              className="text-white font-medium tracking-tight"
              style={{ fontSize: 16 }}
            />
          </motion.div>

          {/* Expanding menu pill */}
          <motion.div
            className="flex items-center h-12 rounded-[14px] overflow-hidden"
            style={{ background: 'rgba(255,255,255,0.15)', backdropFilter: 'blur(12px)' }}
            animate={{ width: menuOpen ? 290 : 48 }}
            transition={spring}
          >
            {/* Hamburger button */}
            <motion.button
              className="flex items-center justify-center flex-shrink-0"
              onClick={() => setMenuOpen(!menuOpen)}
              animate={menuOpen
                ? { width: 36, height: 36, borderRadius: 11, background: 'rgba(255,255,255,0.10)', marginLeft: 6 }
                : { width: 48, height: 48, borderRadius: 14, background: 'transparent', marginLeft: 0 }
              }
              whileHover={menuOpen ? { background: 'rgba(255,255,255,0.20)' } as any : {}}
              transition={spring}
              style={{ border: 'none', cursor: 'pointer' }}
            >
              <SquashHamburger isOpen={menuOpen} onClick={() => {}} isMobile={false} />
            </motion.button>

            {/* Nav links */}
            <AnimatePresence>
              {menuOpen && (
                <motion.div
                  className="flex items-center gap-6 pl-4 pr-2"
                  initial={{ opacity: 0, x: 15 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 15 }}
                  transition={{ duration: 0.2 }}
                >
                  <button
                    className="text-white/85 hover:text-white transition-colors cursor-pointer bg-transparent border-none font-normal"
                    style={{ fontSize: 16 }}
                    onMouseEnter={() => setAboutHovered(true)}
                    onMouseLeave={() => setAboutHovered(false)}
                    onClick={() => scrollTo(window.innerHeight)}
                  >
                    <ScrambleText text="About" isHovered={aboutHovered} />
                  </button>
                  <button
                    className="text-white/85 hover:text-white transition-colors cursor-pointer bg-transparent border-none font-normal"
                    style={{ fontSize: 16 }}
                    onMouseEnter={() => setMetricsHovered(true)}
                    onMouseLeave={() => setMetricsHovered(false)}
                    onClick={() => scrollTo(window.innerHeight * 2)}
                  >
                    <ScrambleText text="Metrics" isHovered={metricsHovered} />
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>

        {/* Download button */}
        <motion.button
          className="flex items-center gap-2 h-12 px-6 rounded-full text-black font-medium cursor-pointer border-none"
          style={{ background: '#ffffff', fontSize: 15 }}
          whileHover={{ scale: 1.03, background: '#e2e2e6' } as any}
          whileTap={{ scale: 0.97 }}
          onMouseEnter={() => setDownloadHovered(true)}
          onMouseLeave={() => setDownloadHovered(false)}
        >
          <i className="bi bi-apple text-lg" />
          <ScrambleText text="Celebrate" isHovered={downloadHovered} />
        </motion.button>
      </div>

      {/* ── MOBILE NAV (visible on xs) ── */}
      <div className="flex sm:hidden w-full items-center justify-between">
        {/* Logo pill mobile */}
        <motion.div
          className="flex items-center gap-2 h-9 rounded-[10px] overflow-hidden cursor-pointer"
          style={{ background: 'rgba(255,255,255,0.15)', backdropFilter: 'blur(12px)', paddingLeft: menuOpen ? 0 : 14, paddingRight: menuOpen ? 0 : 14 }}
          animate={{ width: menuOpen ? 0 : 'auto', opacity: menuOpen ? 0 : 1 }}
          transition={spring}
        >
          <SynapseXLogo size={15} className="text-white flex-shrink-0" />
          <span className="text-white font-medium tracking-tight whitespace-nowrap" style={{ fontSize: 13 }}>SynapseX</span>
        </motion.div>

        {/* Expanding menu mobile */}
        <motion.div
          className="flex items-center h-9 rounded-[10px] overflow-hidden"
          style={{ background: 'rgba(255,255,255,0.15)', backdropFilter: 'blur(12px)' }}
          animate={{ width: menuOpen ? '100%' : 36 }}
          transition={spring}
        >
          <motion.button
            className="flex items-center justify-center flex-shrink-0"
            onClick={() => setMenuOpen(!menuOpen)}
            animate={menuOpen
              ? { width: 32, height: 32, borderRadius: 8, background: 'rgba(255,255,255,0.10)', marginLeft: 4 }
              : { width: 36, height: 36, borderRadius: 10, background: 'transparent', marginLeft: 0 }
            }
            transition={spring}
            style={{ border: 'none', cursor: 'pointer' }}
          >
            <SquashHamburger isOpen={menuOpen} onClick={() => {}} isMobile={true} />
          </motion.button>

          <AnimatePresence>
            {menuOpen && (
              <motion.div
                className="flex items-center gap-4 pl-3 pr-2"
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 10 }}
                transition={{ duration: 0.2 }}
              >
                <button
                  className="text-white/85 cursor-pointer bg-transparent border-none font-normal whitespace-nowrap"
                  style={{ fontSize: 13 }}
                  onClick={() => scrollTo(window.innerHeight)}
                >
                  About
                </button>
                <button
                  className="text-white/85 cursor-pointer bg-transparent border-none font-normal whitespace-nowrap"
                  style={{ fontSize: 13 }}
                  onClick={() => scrollTo(window.innerHeight * 2)}
                >
                  Metrics
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        {/* Download mobile */}
        <motion.button
          className="flex items-center gap-1.5 h-9 px-3.5 rounded-full text-black font-medium cursor-pointer border-none"
          style={{ background: '#ffffff', fontSize: 13 }}
          whileHover={{ scale: 1.03, background: '#e2e2e6' } as any}
          whileTap={{ scale: 0.97 }}
        >
          <i className="bi bi-apple" />
          <span>Celebrate</span>
        </motion.button>
      </div>
    </motion.header>
  );
}
