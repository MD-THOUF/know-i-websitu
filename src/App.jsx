import React, {
  lazy, Suspense, useCallback, useEffect, useRef, useState,
} from 'react';
import { motion } from 'framer-motion';
import ParticleBackground from './components/ParticleBackground';
import CinematicPreloader from './components/CinematicPreloader';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Footer from './components/Footer';
import ContactDialog from './components/ContactDialog';

// These sections are below the fold. Loading them separately lets the hero become
// interactive before their code (including GSAP and the photo gallery) is needed.
const Events = lazy(() => import('./components/Events'));
const Team = lazy(() => import('./components/Team'));

function DeferredSection({ children, id, minHeight = 500 }) {
  const ref = useRef(null);
  const [shouldRender, setShouldRender] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element || !('IntersectionObserver' in window)) {
      setShouldRender(true);
      return undefined;
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setShouldRender(true);
        observer.disconnect();
      }
    }, { rootMargin: '600px 0px' });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return <section id={id} ref={ref} style={{ minHeight: shouldRender ? undefined : minHeight }}>{shouldRender && children}</section>;
}

function App() {
  const [showContactDialog, setShowContactDialog] = useState(false);
  const [showPreloader, setShowPreloader] = useState(
    () => !window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
  const [ready, setReady] = useState(
    () => window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );

  const handlePreloaderDone = useCallback(() => {
    setShowPreloader(false);
    setReady(true);
  }, []);

  return (
    <div className="relative min-h-screen bg-bgDark text-textLight overflow-hidden">
      {showPreloader && <CinematicPreloader onComplete={handlePreloaderDone} />}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: ready ? 1 : 0 }}
        transition={{ duration: 0.8, ease: [0.25, 1, 0.5, 1] }}
      >
        {/* Particle Canvas Background */}
        <ParticleBackground />

        {/* Navigation */}
        <Navbar onOpenContact={() => setShowContactDialog(true)} />

        {/* Main Sections */}
        <main className="relative z-10 max-w-7xl mx-auto">
          <Hero />
          <About />
          <Suspense fallback={null}>
            <DeferredSection id="events" minHeight={900}><Events /></DeferredSection>
            <DeferredSection id="team" minHeight={1200}><Team /></DeferredSection>
          </Suspense>
        </main>

        {/* Footer */}
        <Footer onOpenContact={() => setShowContactDialog(true)} />
        {showContactDialog && <ContactDialog onClose={() => setShowContactDialog(false)} />}
      </motion.div>
    </div>
  );
}

export default App;
