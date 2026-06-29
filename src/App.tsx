import { useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { CinematicSection } from './components/CinematicSection';
import { MetricsSection } from './components/MetricsSection';
import { TechSection } from './components/TechSection';
import { ArchitectureSection } from './components/ArchitectureSection';
import { Footer } from './components/Footer';
import './index.css';

function App() {
  const [entranceComplete, setEntranceComplete] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setEntranceComplete(true), 800);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div
      style={{ fontFamily: '"Space Mono", monospace', background: '#000', color: '#fff' }}
    >
      <Navbar entranceComplete={entranceComplete} />
      <Hero entranceComplete={entranceComplete} />
      <CinematicSection />
      <MetricsSection />
      <TechSection />
      <ArchitectureSection />
      <Footer />
    </div>
  );
}

export default App;
