import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';
import SectionHeading from './SectionHeading';

const GithubIcon = (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);


const Projects = () => {
  const projects = [
    {
      title: 'Sentiment Analysis on Regional-Language Tweets',
      description: 'Multi-class classification of code-mixed regional language text using fine-tuned transformer architectures.',
      tags: ['PyTorch', 'Hugging Face', 'FastAPI', 'BERT'],
      github: 'https://github.com/Know-IResearchClub',
      demo: 'https://demo.knowi.in/sentiment',
    },
    {
      title: 'Real-Time Edge Object Tracking',
      description: 'High-throughput object detection and tracking optimized for edge computing platforms and drone video streams.',
      tags: ['YOLOv8', 'OpenCV', 'TensorRT', 'C++'],
      github: 'https://github.com/Know-IResearchClub',
      demo: 'https://demo.knowi.in/tracker',
    },
    {
      title: 'Medical Imaging Brain Tumor Segmentation',
      description: '3D U-Net implementation for precise localization and volume measurement of tumors in brain MRI scans.',
      tags: ['TensorFlow', 'Keras', 'NiBabel', 'Docker'],
      github: 'https://github.com/Know-IResearchClub',
      demo: 'https://demo.knowi.in/segmentation',
    },
    {
      title: 'Autonomous Drone Pathfinding Simulation',
      description: 'Reinforcement learning system training agents to navigate dynamic, obstacle-rich environments using PPO.',
      tags: ['Gymnasium', 'Stable-Baselines3', 'ROS', 'Unity'],
      github: 'https://github.com/Know-IResearchClub',
      demo: 'https://demo.knowi.in/drone-sim',
    },
    {
      title: 'Vocal Speech to Sign Language Synthesizer',
      description: 'Multi-modal sequence-to-sequence model converting spoken speech to real-time sign language visual avatars.',
      tags: ['PyTorch', 'MediaPipe', 'PySide6', 'gTTS'],
      github: 'https://github.com/Know-IResearchClub',
      demo: 'https://demo.knowi.in/speech-sign',
    },
    {
      title: 'Decentralized Federated Learning Framework',
      description: 'Secure, privacy-preserving training pipeline over distributed client nodes incorporating Differential Privacy.',
      tags: ['PySyft', 'PyTorch', 'WebRTC', 'FastAPI'],
      github: 'https://github.com/Know-IResearchClub',
      demo: 'https://demo.knowi.in/federated',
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
      transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
    },
  };

  return (
    <section id="projects" className="py-24 relative overflow-hidden border-t border-borderDark/50">
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        <SectionHeading eyebrow="Portfolio of Innovation" title="Projects" />

        {/* Projects Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {projects.map((project, idx) => (
            <motion.div
              key={idx}
              variants={cardVariants}
              whileHover={{ y: -8, transition: { duration: 0.2 } }}
              className="group flex flex-col justify-between p-8 rounded-2xl glass-panel border border-white/5 hover:border-accentBlue/25 hover:bg-cardDarkHover transition-all duration-300 h-full"
            >
              <div>
                {/* Title */}
                <h3 className="text-xl font-bold font-display text-white group-hover:text-accentBlue transition-colors duration-300 mb-3 leading-snug">
                  {project.title}
                </h3>
                
                {/* Description */}
                <p className="text-sm text-textMuted leading-relaxed mb-6">
                  {project.description}
                </p>

                {/* Tech Chips */}
                <div className="flex flex-wrap gap-2 mb-8">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 rounded-full text-xs font-medium bg-white/5 text-textMuted border border-white/5"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center gap-4 border-t border-borderDark pt-6">
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-xs font-semibold text-textMuted hover:text-white transition-colors py-1.5 focus:outline-none"
                >
                  <GithubIcon className="w-4 h-4" />
                  GitHub Code
                </a>
                <a
                  href={project.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 text-xs font-semibold text-accentBlue hover:underline transition-all py-1.5 ml-auto focus:outline-none"
                >
                  Live Demo
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
};

export default Projects;
