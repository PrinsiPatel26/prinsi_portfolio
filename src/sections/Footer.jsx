import React from 'react';
import { motion } from 'framer-motion';
import { FiGithub, FiLinkedin, FiTwitter, FiArrowUp } from 'react-icons/fi';
import { fadeIn, textVariant } from '../utils/motion';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <footer className="w-full bg-black-200 border-t border-[rgba(255,255,255,0.05)] pt-16 pb-8 px-6 sm:px-16 mt-20 relative z-0">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center md:items-start gap-10">
        
        {/* Brand */}
        <motion.div variants={fadeIn("up", "tween", 0.1, 1)} initial="hidden" whileInView="show" viewport={{ once: true }} className="flex flex-col items-center md:items-start">
          <p className="text-white text-[30px] font-bold cursor-pointer flex gap-1">
            Port<span className="text-gradient">folio</span>
          </p>
          <p className="mt-4 text-secondary text-[14px] max-w-xs text-center md:text-left">
            Crafting premium, high-performance web experiences with modern technologies and stunning designs.
          </p>
        </motion.div>

        {/* Quick Links */}
        <motion.div variants={fadeIn("up", "tween", 0.2, 1)} initial="hidden" whileInView="show" viewport={{ once: true }} className="flex flex-col items-center md:items-start">
          <h4 className="text-white font-bold text-[18px] mb-4">Quick Links</h4>
          <ul className="flex flex-col gap-2">
            <li><a href="#about" className="text-secondary hover:text-[#4facfe] transition-colors text-[14px]">About</a></li>
            <li><a href="#skills" className="text-secondary hover:text-[#4facfe] transition-colors text-[14px]">Skills</a></li>
            <li><a href="#projects" className="text-secondary hover:text-[#4facfe] transition-colors text-[14px]">Projects</a></li>
            <li><a href="#contact" className="text-secondary hover:text-[#4facfe] transition-colors text-[14px]">Contact</a></li>
          </ul>
        </motion.div>

        {/* Socials */}
        <motion.div variants={fadeIn("up", "tween", 0.3, 1)} initial="hidden" whileInView="show" viewport={{ once: true }} className="flex flex-col items-center md:items-start">
          <h4 className="text-white font-bold text-[18px] mb-4">Let's Connect</h4>
          <div className="flex gap-4">
            <a href="https://github.com/PrinsiPatel26" target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full glassmorphism flex justify-center items-center text-white hover:text-[#4facfe] hover:scale-110 transition-all"><FiGithub size={20} /></a>
            <a href="https://www.linkedin.com/in/prinsi-aghera-a58369350/" target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full glassmorphism flex justify-center items-center text-white hover:text-[#4facfe] hover:scale-110 transition-all"><FiLinkedin size={20} /></a>
            <a href="#" className="w-10 h-10 rounded-full glassmorphism flex justify-center items-center text-white hover:text-[#4facfe] hover:scale-110 transition-all"><FiTwitter size={20} /></a>
          </div>
        </motion.div>
      </div>

      <motion.div variants={fadeIn("", "", 0.5, 1)} initial="hidden" whileInView="show" viewport={{ once: true }} className="w-full max-w-7xl mx-auto mt-12 pt-8 border-t border-[rgba(255,255,255,0.05)] flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="text-secondary text-[14px] text-center">
          &copy; {new Date().getFullYear()} Prinsi Patel. All rights reserved.
        </p>
        <button 
          onClick={scrollToTop}
          className="w-12 h-12 rounded-full bg-gradient-to-r from-[#4facfe] to-[#00f2fe] flex justify-center items-center text-white hover:shadow-[0_0_20px_#4facfe] transition-all hover:-translate-y-1"
        >
          <FiArrowUp size={24} />
        </button>
      </motion.div>
    </footer>
  );
};

export default Footer;
