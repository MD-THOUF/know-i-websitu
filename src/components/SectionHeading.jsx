import React from 'react';
import { motion } from 'framer-motion';

const SectionHeading = ({ eyebrow, title, className = 'mb-16' }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.7 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className={`flex flex-col ${className}`}
    >
      <span className="text-xs font-bold tracking-widest text-accentBlue uppercase mb-3">
        {eyebrow}
      </span>
      <h2 className="text-3xl sm:text-4xl font-bold font-display text-white">
        {title}
      </h2>
      <div className="h-1 w-12 bg-accentBlue mt-4 rounded-full" />
    </motion.div>
  );
};

export default SectionHeading;
