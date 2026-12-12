import React from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Cpu, Search, Wifi } from 'lucide-react';
import SectionHeading from './SectionHeading';

const About = () => {
  const pillars = [
    {
      title: 'Learn',
      description: 'Delve into advanced Machine Learning theory, analyze breakthrough research papers, and master modern architectures.',
      icon: BookOpen,
    },
    {
      title: 'Build',
      description: 'Engineer real-world AI systems, build robust deep learning pipelines, and deploy scalable models to production.',
      icon: Cpu,
    },
    {
      title: 'Research',
      description: 'Conduct novel experiments, explore cutting-edge methodologies, and publish academic papers for peer review.',
      icon: Search,
    },
    {
      // Change 7: Replaced 'Share' with 'Connect'
      title: 'Connect',
      description: 'Build meaningful relationships with peers, mentors, and industry professionals. Network your way to the frontier of AI.',
      icon: Wifi,
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: 'easeOut' },
    },
  };

  return (
    <section id="about" className="py-14 sm:py-16 relative overflow-hidden border-t border-white/[0.06]">
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <SectionHeading eyebrow="Curiosity into capability" title="What we do" className="mb-9" />

        <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:gap-10 mb-10">
          <p className="text-3xl sm:text-4xl font-semibold font-display tracking-tight text-white leading-tight">
            Research is how <span className="text-accentBlue">curiosity</span> becomes something real.
          </p>
          <p className="text-xl sm:text-2xl lg:text-[1.65rem] font-medium text-white/70 leading-8 sm:leading-9 lg:leading-10 max-w-3xl">
            KNOW-I is the AI &amp; ML research community at SVCE. We bring students together to explore new ideas, learn from one another, and build practical projects through research, workshops, and shared experimentation.
          </p>
        </div>

        {/* Pillars Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-5"
        >
          {pillars.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <motion.div
                key={pillar.title}
                variants={cardVariants}
                whileHover={{ y: -8, transition: { duration: 0.2 } }}
                className="group p-6 sm:p-7 lg:min-h-[280px] rounded-2xl bg-white/[0.025] hover:bg-white/[0.045] transition-all duration-300 flex flex-col items-start cursor-default border border-white/[0.08] hover:border-accentBlue/25"
              >
                <div className="p-4 rounded-xl bg-accentBlue/5 text-accentBlue mb-5 group-hover:bg-accentBlue group-hover:text-bgDark transition-colors duration-300">
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="text-2xl font-bold font-display text-white mb-2">
                  {pillar.title}
                </h3>
                <p className="text-base text-white/60 leading-7">
                  {pillar.description}
                </p>
              </motion.div>
            );
          })}
        </motion.div>

      </div>
    </section>
  );
};

export default About;
