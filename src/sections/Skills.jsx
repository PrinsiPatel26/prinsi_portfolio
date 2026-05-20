import React from 'react';
import { motion } from 'framer-motion';
import { staggerContainer, textVariant, fadeIn } from '../utils/motion';
import { FaHtml5, FaCss3Alt, FaJs, FaReact, FaNodeJs, FaGithub, FaBrain, FaPython } from 'react-icons/fa';
import { SiNextdotjs, SiExpress, SiMongodb, SiMysql, SiPostman } from 'react-icons/si';
import { VscVscode } from 'react-icons/vsc';

const skillsData = [
  {
    category: 'Frontend', items: [
      { name: 'HTML', icon: FaHtml5, color: '#E34F26' },
      { name: 'CSS', icon: FaCss3Alt, color: '#1572B6' },
      { name: 'JavaScript', icon: FaJs, color: '#F7DF1E' },
      { name: 'React.js', icon: FaReact, color: '#61DAFB' },
      { name: 'Next.js', icon: SiNextdotjs, color: '#ffffff' },
    ]
  },
  {
    category: 'Backend', items: [
      { name: 'Node.js', icon: FaNodeJs, color: '#339933' },
      { name: 'Express.js', icon: SiExpress, color: '#ffffff' },
    ]
  },
  {
    category: 'Database', items: [
      { name: 'MongoDB', icon: SiMongodb, color: '#47A248' },
      { name: 'MySQL', icon: SiMysql, color: '#4479A1' },
    ]
  },
  {
    category: 'Machine Learning', items: [
      { name: 'Python', icon: FaPython, color: '#3776AB' },
      { name: 'ML & AI', icon: FaBrain, color: '#FF9900' },
    ]
  },
  {
    category: 'Tools', items: [
      { name: 'GitHub', icon: FaGithub, color: '#ffffff' },
      { name: 'VS Code', icon: VscVscode, color: '#007ACC' },
      { name: 'Postman', icon: SiPostman, color: '#FF6C37' },
    ]
  },
];

const Skills = () => {
  return (
    <section id="skills" className="sm:px-16 px-6 sm:py-16 py-10 max-w-7xl mx-auto relative z-0">
      <motion.div variants={staggerContainer()} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.25 }}>
        <motion.div variants={textVariant()}>
          <p className="sm:text-[18px] text-[14px] text-secondary uppercase tracking-wider text-center">What I know</p>
          <h2 className="text-white font-black md:text-[60px] sm:text-[50px] xs:text-[40px] text-[30px] text-center">My Skills.</h2>
        </motion.div>

        <div className="mt-20 flex flex-col gap-10">
          {skillsData.map((skillGroup, index) => (
            <motion.div key={skillGroup.category} variants={fadeIn("up", "spring", index * 0.2, 0.75)} className="w-full">
              <h3 className="text-white text-[24px] font-bold mb-6 text-center md:text-left">{skillGroup.category}</h3>
              <div className="flex flex-wrap justify-center md:justify-start gap-6">
                {skillGroup.items.map((skill) => (
                  <motion.div
                    key={skill.name}
                    whileHover={{ scale: 1.1, translateY: -10 }}
                    transition={{ type: "spring", stiffness: 300 }}
                    className="w-[120px] h-[120px] rounded-2xl glassmorphism flex flex-col items-center justify-center p-4 hover:shadow-[0_0_20px_rgba(79,172,254,0.5)] cursor-pointer"
                  >
                    <skill.icon size={50} color={skill.color} className="mb-3 drop-shadow-lg" />
                    <p className="text-white text-[14px] font-medium text-center">{skill.name}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default Skills;
