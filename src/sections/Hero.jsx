import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FiGithub, FiLinkedin, FiMail, FiDownload } from 'react-icons/fi';
import Button from '../components/Button';
import { fadeIn, textVariant } from '../utils/motion';
import resumeFile from './prinsi-resume.pdf';
import profilePic from './prinshu.jpeg';

const TypewriterText = ({ text }) => {
  const [displayText, setDisplayText] = useState('');
  useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      setDisplayText((prev) => prev + text.charAt(index));
      index++;
      if (index === text.length) clearInterval(interval);
    }, 100);
    return () => clearInterval(interval);
  }, [text]);
  return <span>{displayText}</span>;
};

const Hero = () => {
  return (
    <section className="relative w-full h-screen mx-auto flex items-center overflow-hidden">
      {/* Background Particles/Glow */}
      <div className="absolute top-0 left-0 w-full h-full justify-center items-center -z-10 bg-primary opacity-80">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500 rounded-full mix-blend-multiply filter blur-[128px] opacity-20 animate-blob"></div>
        <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-purple-500 rounded-full mix-blend-multiply filter blur-[128px] opacity-20 animate-blob animation-delay-2000"></div>
        <div className="absolute bottom-1/4 left-1/2 w-96 h-96 bg-pink-500 rounded-full mix-blend-multiply filter blur-[128px] opacity-20 animate-blob animation-delay-4000"></div>
      </div>

      <div className="max-w-7xl mx-auto px-6 sm:px-16 flex flex-col md:flex-row items-center justify-between w-full mt-20">

        {/* Left Side: Text */}
        <motion.div
          className="flex-1 flex flex-col items-start justify-center"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.25 }}
        >
          <motion.h1 variants={textVariant(0.1)} className="text-white font-black lg:text-[70px] sm:text-[50px] xs:text-[40px] text-[30px] lg:leading-[90px] mt-2">
                    Hi, I'm <span className="text-gradient"><TypewriterText text="Prinsi Patel" /></span>
          </motion.h1>
          <motion.h2 variants={textVariant(0.2)} className="text-[#dfd9ff] font-medium lg:text-[30px] sm:text-[26px] xs:text-[20px] text-[16px] lg:leading-[40px] mt-2">
            Full Stack/ Ml Devloper
          </motion.h2>
          <motion.p variants={fadeIn("up", "tween", 0.3, 1)} className="mt-4 text-secondary text-[16px] max-w-lg leading-[30px]">
            React.js | Node.js | MongoDB | JavaScript | Ml Etc...
          </motion.p>

          <motion.div variants={fadeIn("up", "tween", 0.4, 1)} className="mt-8 flex flex-wrap gap-4">
            <Button text="Hire Me" onClick={() => document.getElementById('contact').scrollIntoView()} />
            <Button text="Download Resume" icon={FiDownload} isPrimary={false} onClick={() => window.open(resumeFile, '_blank')} />
          </motion.div>

          <motion.div variants={fadeIn("up", "tween", 0.5, 1)} className="mt-10 flex gap-6">
            <a href="https://github.com/PrinsiPatel26" target="_blank" rel="noreferrer" className="w-12 h-12 rounded-full glassmorphism flex justify-center items-center text-white hover:text-[#4facfe] transition-colors hover:scale-110 duration-300"><FiGithub size={24} /></a>
            <a href="https://www.linkedin.com/in/prinsi-aghera-a58369350/" target="_blank" rel="noreferrer" className="w-12 h-12 rounded-full glassmorphism flex justify-center items-center text-white hover:text-[#4facfe] transition-colors hover:scale-110 duration-300"><FiLinkedin size={24} /></a>
            <a href="mailto:prinsiaghera2611@gmail.com" className="w-12 h-12 rounded-full glassmorphism flex justify-center items-center text-white hover:text-[#4facfe] transition-colors hover:scale-110 duration-300"><FiMail size={24} /></a>
          </motion.div>
        </motion.div>

        {/* Right Side: Photo */}
        <motion.div
          className="flex-1 flex justify-center mt-10 md:mt-0"
          variants={fadeIn("left", "tween", 0.3, 1)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.25 }}
        >
          <div className="relative w-[300px] h-[300px] md:w-[450px] md:h-[450px]">
            <div className="absolute inset-0 bg-gradient-to-r from-[#4facfe] to-[#00f2fe] rounded-full blur-2xl opacity-30 animate-pulse"></div>
            <motion.img
              src={profilePic}
              alt="Profile"
              className="w-full h-full object-cover rounded-full z-10 relative border-4 border-[rgba(255,255,255,0.1)] shadow-card"
              animate={{
                y: [-10, 10, -10],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
          </div>
        </motion.div>
      </div>

      <div className="absolute xs:bottom-10 bottom-32 w-full flex justify-center items-center">
        <a href="#about">
          <div className="w-[35px] h-[64px] rounded-3xl border-4 border-secondary flex justify-center items-start p-2">
            <motion.div
              animate={{
                y: [0, 24, 0],
              }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
                repeatType: 'loop',
              }}
              className="w-3 h-3 rounded-full bg-secondary mb-1"
            />
          </div>
        </a>
      </div>
    </section>
  );
};

export default Hero;
