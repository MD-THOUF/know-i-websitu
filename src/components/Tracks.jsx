import React from 'react';
import { motion } from 'framer-motion';
import { MessageSquare, Eye, Gamepad2, Server, Sparkles, Scale } from 'lucide-react';
import SectionHeading from './SectionHeading';

const Tracks = () => {
  const tracks = [
    {
      title: 'NLP & LLMs',
      description: 'Developing text processing frameworks, semantic search engines, and fine-tuning large language models.',
      icon: MessageSquare,
    },
    {
      title: 'Computer Vision',
      description: 'Building deep networks for spatial recognition, image segmentation, object detection, and tracking systems.',
      icon: Eye,
    },
    {
      title: 'Reinforcement Learning',
      description: 'Studying intelligent decision agents, model-based control, game environments, and reward optimization.',
      icon: Gamepad2,
    },
    {
      title: 'MLOps & Deployment',
      description: 'Designing automated model training systems, scalable inference endpoints, and performance monitoring.',
      icon: Server,
    },
    {
      title: 'Generative AI',
      description: 'Researching diffusion architectures, generative adversarial networks, and synthetic media synthesis.',
      icon: Sparkles,
    },
    {
      title: 'AI Ethics & Policy',
      description: 'Addressing structural algorithmic bias, evaluating safety bounds, and designing alignment frameworks.',
      icon: Scale,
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
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  };

  return (
    <section id="tracks" className="py-24 relative overflow-hidden border-t border-borderDark/50 bg-bgDark/30">
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        <SectionHeading eyebrow="Fields of Research" title="Research Tracks" />

        {/* Tracks Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {tracks.map((track) => {
            const Icon = track.icon;
            return (
              <motion.div
                key={track.title}
                variants={cardVariants}
                whileHover={{ y: -5, transition: { duration: 0.2 } }}
                className="group relative p-8 rounded-2xl glass-panel border border-white/5 hover:border-accentBlue/25 hover:bg-cardDarkHover transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="p-3.5 w-fit rounded-xl bg-accentBlue/5 text-accentBlue mb-6 group-hover:bg-accentBlue group-hover:text-bgDark transition-colors duration-300">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-xl font-bold font-display text-white mb-3">
                    {track.title}
                  </h3>
                  <p className="text-sm text-textMuted leading-relaxed">
                    {track.description}
                  </p>
                </div>
                
                {/* Accent glow on card hover */}
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-accentBlue/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
              </motion.div>
            );
          })}
        </motion.div>

      </div>
    </section>
  );
};

export default Tracks;
