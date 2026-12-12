import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';

const logoPath = '/knowi.jpeg';

const navLinks = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Events', href: '#events' },
  { name: 'Team', href: '#team' },
];

const Navbar = ({ onOpenContact }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const sectionIds = navLinks.map((link) => link.href.replace('#', ''));
    const observedSections = new Set();

    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setIsScrolled(scrollTop > 20);
      setScrollProgress(docHeight > 0 ? Math.min((scrollTop / docHeight) * 100, 100) : 0);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      {
        rootMargin: '-30% 0px -55% 0px',
        threshold: 0.1,
      }
    );

    const observeSections = () => {
      sectionIds.forEach((id) => {
        const section = document.getElementById(id);
        if (section && !observedSections.has(section)) {
          observer.observe(section);
          observedSections.add(section);
        }
      });
    };
    const mutationObserver = new MutationObserver(observeSections);
    mutationObserver.observe(document.querySelector('main') || document.body, {
      childList: true,
      subtree: true,
    });
    observeSections();

    handleScroll();

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
      mutationObserver.disconnect();
      observer.disconnect();
    };
  }, []);

  const handleLinkClick = (e, href) => {
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      window.scrollTo({
        top: target.offsetTop - 80,
        behavior: 'smooth',
      });
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <>
      <motion.div
        className="fixed left-0 top-0 z-[60] h-[2px] origin-left bg-accentBlue shadow-[0_0_20px_rgba(246,198,75,0.55)]"
        style={{ width: `${scrollProgress}%` }}
      />

      {/* Change 11: Header is always transparent; only gains glass background when scrolled */}
      <header
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
          isScrolled
            ? 'py-3 glass-navbar shadow-lg'
            : 'py-4 bg-[#080808]/70 border-b border-white/[0.06] backdrop-blur-md'
        }`}
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 md:px-12 flex justify-between items-center gap-8">
          {/* Change 2: Logo image now in header next to KNOW-I text */}
          <a
            href="#home"
            onClick={(e) => handleLinkClick(e, '#home')}
            className="flex items-center gap-3 text-xl font-bold tracking-tight text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accentBlue"
          >
            <div className="h-9 w-9 rounded-xl overflow-hidden border border-accentBlue/30 bg-[#080808] flex-shrink-0">
              <img
                src={logoPath}
                alt="KNOW-I logo"
                className="h-full w-full object-cover object-center scale-[1.2]"
                width="36"
                height="36"
                fetchPriority="high"
                decoding="async"
              />
            </div>
            <span className="font-display">
              KNOW-<span className="text-accentBlue">I</span>
            </span>
          </a>

          <nav aria-label="Main navigation" className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(event) => handleLinkClick(event, link.href)}
                aria-current={activeSection === link.href.slice(1) ? 'location' : undefined}
                className={`rounded-full px-4 py-2 text-sm font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accentBlue ${
                  activeSection === link.href.slice(1)
                    ? 'text-accentBlue'
                    : 'text-white/65 hover:text-white'
                }`}
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* CTA & Mobile Toggle */}
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={onOpenContact}
              className="hidden sm:inline-flex items-center rounded-full bg-accentBlue px-5 py-2.5 text-sm font-bold text-[#080808] transition-colors hover:bg-[#ffda74] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accentBlue"
            >
              Connect with us
            </button>
            {/* Change 3: Show 'Menu' when closed, and an X button when open */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-2 text-textLight hover:text-accentBlue focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accentBlue border border-white/10 rounded-full px-4 py-2 flex items-center gap-2 transition-colors hover:border-accentBlue/40"
              aria-label="Toggle menu"
              aria-expanded={isMobileMenuOpen}
            >
              {isMobileMenuOpen ? (
                <>
                  <X className="w-4 h-4" />
                  <span className="text-sm font-medium">Close</span>
                </>
              ) : (
                <span className="text-sm font-medium">Menu</span>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Fullscreen Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="fixed inset-0 z-50 bg-bgDark/95 backdrop-blur-md flex lg:hidden"
          >
            <div className="w-full max-w-4xl px-10 py-12 overflow-y-auto">
              <div className="flex items-center justify-between mb-10">
                <a href="#home" onClick={(e) => handleLinkClick(e, '#home')} className="flex items-center gap-3 text-white">
                  <div className="h-9 w-9 rounded-xl overflow-hidden border border-accentBlue/30 bg-[#080808] flex-shrink-0">
                    <img
                      src={logoPath}
                      alt="KNOW-I logo"
                      className="h-full w-full object-cover object-center scale-[1.2]"
                    />
                  </div>
                  <span className="text-2xl font-display">KNOW-<span className="text-accentBlue">I</span></span>
                </a>
                {/* Change 3: Explicit close button inside the menu */}
                <button
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="flex items-center gap-2 text-textLight hover:text-accentBlue border border-white/10 hover:border-accentBlue/40 rounded-full px-4 py-2 transition-colors"
                  aria-label="Close menu"
                >
                  <X className="w-4 h-4" />
                  <span className="text-sm font-medium">Close</span>
                </button>
              </div>

              <nav className="flex flex-col gap-8 mt-6">
                {navLinks.map((link, idx) => (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={(e) => handleLinkClick(e, link.href)}
                    className="group"
                  >
                    <span className="block text-sm text-accentBlue uppercase mb-2">0{idx + 1}</span>
                    <span className={`text-3xl sm:text-5xl md:text-6xl font-bold tracking-tight uppercase transition-colors ${activeSection === link.href.replace('#', '') ? 'text-accentBlue' : 'text-white/90 group-hover:text-accentBlue'}`} style={{ lineHeight: 0.9 }}>
                      {link.name}
                    </span>
                  </a>
                ))}
              </nav>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
