import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDownRight, Brain, CalendarDays, Users } from 'lucide-react';

const logoKowiPath = new URL('../../logo-kowi.png', import.meta.url).href;

const Hero = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15, delayChildren: 0.2 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1, y: 0,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] },
    },
  };

  return (
    <section id="home" className="relative min-h-[min(900px,100svh)] flex items-center overflow-hidden pt-24 pb-16">
      {/* Background glows */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-x-0 top-0 h-[34rem] bg-glow-gradient blur-[120px] opacity-60" />
        <div className="absolute left-1/2 top-16 h-[24rem] w-[24rem] -translate-x-1/2 rounded-full bg-accentBlue/10 blur-[130px]" />
        <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-accentBlue/25 to-transparent" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">

          {/* ── Left Column — Copy ── */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="lg:col-span-6 flex flex-col items-start space-y-7"
          >
            {/* Badge */}
            <motion.div
              variants={itemVariants}
              className="inline-flex items-center gap-3 rounded-full border border-accentBlue/25 bg-accentBlue/[0.07] px-4 py-2 text-xs sm:text-sm font-medium text-white/85"
            >
              <span className="h-2.5 w-2.5 rounded-full bg-accentBlue shadow-[0_0_18px_rgba(246,198,75,0.8)]" />
              AI &amp; ML Research Club &middot; CSE &middot; SVCE
            </motion.div>

            {/* Headline */}
            <motion.h1
              variants={itemVariants}
              className="text-5xl sm:text-6xl md:text-7xl lg:text-[4.2rem] xl:text-[4.7rem] font-extrabold tracking-[-0.055em] font-display text-white leading-[0.98]"
            >
              <span className="block text-accentBlue">Where ideas</span>
              <span className="block">meet intelligence.</span>
            </motion.h1>

            {/* Sub-copy */}
            <motion.p variants={itemVariants} className="max-w-xl text-base sm:text-lg leading-8 text-white/65">
              A student-led AI &amp; ML research community at SVCE. Learn deeply, build boldly, and turn promising ideas into real-world projects.
            </motion.p>

            <motion.div variants={itemVariants} className="flex flex-wrap items-center gap-3">
              <a
                href="#events"
                className="inline-flex items-center gap-2 rounded-full bg-accentBlue px-6 py-3 text-sm font-bold text-[#080808] transition-all hover:bg-[#ffda74] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accentBlue"
              >
                Explore events <ArrowDownRight className="h-4 w-4" />
              </a>
              <a
                href="#team"
                className="inline-flex items-center rounded-full border border-white/15 px-6 py-3 text-sm font-semibold text-white/80 transition-colors hover:border-white/35 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accentBlue"
              >
                Meet the team
              </a>
            </motion.div>

            {/* Feature cards */}
            <motion.div variants={itemVariants} className="grid gap-3 sm:grid-cols-3 w-full pt-2">
              {[
                { title: 'Workshops', text: 'Deep-dives into LLMs, agents, and more.', icon: CalendarDays },
                { title: 'Projects',  text: 'Guiding Projects, Growing Potential',     icon: Brain },
                { title: 'Community', text: 'Peers, research buddies, night builders.', icon: Users },
              ].map((card) => {
                const Icon = card.icon;
                return (
                  <div key={card.title} className="rounded-2xl border border-white/[0.08] bg-white/[0.025] p-4 sm:p-5 transition-colors hover:border-accentBlue/25">
                    <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-accentBlue/10 text-accentBlue">
                      <Icon className="h-4 w-4" />
                    </div>
                    <div className="text-xs uppercase tracking-[0.2em] text-accentBlue mb-2">{card.title}</div>
                    <p className="text-sm text-white/60 leading-6">{card.text}</p>
                  </div>
                );
              })}
            </motion.div>
          </motion.div>

          {/* ── Right Column — Camouflaged Club Logo ── */}
          <motion.div
            className="lg:col-span-6 relative flex items-center justify-center w-full"
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.4, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          >
            {/* Glowing background halo */}
            <div
              className="absolute w-[80%] h-[80%] rounded-full pointer-events-none"
              style={{
                background: 'radial-gradient(circle, rgba(246,198,75,0.08) 0%, transparent 70%)',
                filter: 'blur(40px)',
                transform: 'translate3d(0, -40px, 0)'
              }}
            />

            {/* Logo Image */}
            <div className="relative w-full flex justify-center items-center pointer-events-none select-none">
              <img
                src={logoKowiPath}
                alt="KNOW-I Logo"
                className="w-[72%] sm:w-[88%] max-w-[480px] object-contain lg:-mt-8"
                width="530"
                height="530"
                fetchPriority="high"
                decoding="async"
                style={{
                  mixBlendMode: 'screen',
                  filter: 'drop-shadow(0 18px 48px rgba(0,0,0,0.45))'
                }}
              />
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Hero;
