import React from 'react';
import { motion } from 'framer-motion';
import { fadeIn, textVariant, staggerContainer } from '../utils/motion';

const aboutCards = [
  { title: 'Projects', value: '10+', suffix: 'Completed' },
  { title: 'Technologies', value: '15+', suffix: 'Mastered' },
  { title: 'Experience', value: '1+', suffix: 'Years' },
  { title: 'Certifications', value: '5+', suffix: 'Earned' },
];

const   About = () => {
  return (
    <section id="about" className="sm:px-16 px-6 sm:py-16 py-10 max-w-7xl mx-auto relative z-0">
      <motion.div
        variants={staggerContainer()}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.25 }}
      >
        <motion.div variants={textVariant()}>
          <p className="sm:text-[18px] text-[14px] text-secondary uppercase tracking-wider">Introduction</p>
          <h2 className="text-white font-black md:text-[60px] sm:text-[50px] xs:text-[40px] text-[30px]">About Me.</h2>
        </motion.div>

        <motion.p
          variants={fadeIn("", "", 0.1, 1)}
          className="mt-4 text-secondary text-[17px] max-w-3xl leading-[30px]"
        >
          Hi, my name is Prinsi Patel. I am currently pursuing my final year in Computer Engineering and I am passionate about Full Stack Development and Machine Learning. I have experience working with technologies like React.js, JavaScript, Node.js, Express.js, MongoDB, and Tailwind CSS.

          I enjoy building responsive and user-friendly web applications and learning new technologies. Along with web development, I am also interested in Machine Learning and AI-based projects, where I like exploring how intelligent systems can solve real-world problems.

          I am a quick learner, self-motivated, and always eager to improve my technical and problem-solving skills. I am looking for an opportunity where I can grow as a Full Stack Developer and contribute to innovative projects.

        </motion.p>

        <div className="mt-20 flex flex-wrap gap-10 justify-center">
          {aboutCards.map((card, index) => (
            <motion.div
              key={card.title}
              variants={fadeIn("right", "spring", 0.2 * index, 0.75)}
              className="w-full sm:w-[200px] glassmorphism p-[1px] rounded-[20px] shadow-card hover:scale-105 transition-all duration-300"
            >
              <div className="bg-tertiary rounded-[20px] py-5 px-12 min-h-[200px] flex justify-evenly items-center flex-col relative overflow-hidden group">
                <div className="absolute inset-0 bg-gradient-to-r from-[#4facfe] to-[#00f2fe] opacity-0 group-hover:opacity-10 transition-opacity duration-300"></div>
                <h3 className="text-gradient text-[40px] font-bold">{card.value}</h3>
                <p className="text-white text-[16px] font-bold text-center">{card.title}</p>
                <p className="text-secondary text-[12px] text-center mt-1">{card.suffix}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default About;
