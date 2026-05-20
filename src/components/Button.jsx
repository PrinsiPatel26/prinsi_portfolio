import React from 'react';
import { motion } from 'framer-motion';

const Button = ({ text, onClick, isPrimary = true, icon: Icon }) => {
  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      onClick={onClick}
      className={`px-8 py-3 rounded-full font-semibold text-lg flex items-center justify-center gap-2 transition-all duration-300 shadow-lg ${
        isPrimary
          ? 'bg-gradient-to-r from-[#4facfe] to-[#00f2fe] text-white hover:shadow-[0_0_20px_#4facfe]'
          : 'bg-transparent border-2 border-[#4facfe] text-white hover:bg-[rgba(79,172,254,0.1)]'
      }`}
    >
      {text}
      {Icon && <Icon className="text-xl" />}
    </motion.button>
  );
};

export default Button;
