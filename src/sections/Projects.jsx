import React from 'react';
import { motion } from 'framer-motion';
import { staggerContainer, textVariant, fadeIn } from '../utils/motion';
import { FiGithub, FiExternalLink } from 'react-icons/fi';

const projects = [
  {
    name: 'AI Resume Screener',
    description: 'Job Recommendation System using AI to analyze candidate resumes and match them to best jobs.',
    tags: [{ name: 'react', color: 'text-blue-500' }, { name: 'python', color: 'text-green-500' }, { name: 'mongodb', color: 'text-green-400' }],
    image: 'https://images.unsplash.com/photo-1586281380349-632531db7ed4?q=80&w=600&auto=format&fit=crop',
    source_code_link: '#',
    live_link: '#'
  },
  {
    name: 'Real-Time Chat App',
    description: 'A seamless real-time messaging application communicating instantly through WebSockets.',
    tags: [{ name: 'react', color: 'text-blue-500' }, { name: 'socket.io', color: 'text-white' }, { name: 'node.js', color: 'text-green-500' }],
    image: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?q=80&w=600&auto=format&fit=crop',
    source_code_link: '#',
    live_link: '#'
  },
  {
    name: 'E-Commerce Website',
    description: 'Fully functional online store complete with payment gateways and a powerful admin dashboard.',
    tags: [{ name: 'next.js', color: 'text-white' }, { name: 'stripe', color: 'text-purple-500' }, { name: 'tailwind', color: 'text-teal-400' }],
    image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?q=80&w=600&auto=format&fit=crop',
    source_code_link: '#',
    live_link: '#'
  },
  {
    name: 'Weather App',
    description: 'A comprehensive weather dashboard using public APIs to track conditions globally.',
    tags: [{ name: 'javascript', color: 'text-yellow-400' }, { name: 'api', color: 'text-blue-400' }, { name: 'css', color: 'text-blue-500' }],
    image: 'https://images.unsplash.com/photo-1592210454359-9043f067919b?q=80&w=600&auto=format&fit=crop',
    source_code_link: '#',
    live_link: '#'
  },
  {
    name: 'Portfolio Website',
    description: 'A premium, custom 3D animated portfolio utilizing framer motion and modern UI practices.',
    tags: [{ name: 'react', color: 'text-blue-500' }, { name: 'framer-motion', color: 'text-pink-500' }, { name: 'tailwind', color: 'text-teal-400' }],
    image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=600&auto=format&fit=crop',
    source_code_link: '#',
    live_link: '#'
  }
];

const ProjectCard = ({ index, name, description, tags, image, source_code_link, live_link }) => {
  return (
    <motion.div variants={fadeIn("up", "spring", index * 0.2, 0.75)}>
      <div className="bg-tertiary p-5 rounded-2xl sm:w-[360px] w-full glassmorphism relative group overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[#00f2fe]/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
        <div className="relative w-full h-[230px]">
          <img src={image} alt={name} className="w-full h-full object-cover rounded-2xl group-hover:scale-105 transition-transform duration-500" />
          <div className="absolute inset-0 flex justify-end m-3 card-img_hover gap-2">
            <div
              onClick={() => window.open(source_code_link, "_blank")}
              className="w-10 h-10 rounded-full glassmorphism flex justify-center items-center cursor-pointer hover:bg-black/50 transition-colors"
            >
              <FiGithub className="text-white text-xl" />
            </div>
            <div
              onClick={() => window.open(live_link, "_blank")}
              className="w-10 h-10 rounded-full glassmorphism flex justify-center items-center cursor-pointer hover:bg-[#4facfe]/50 transition-colors"
            >
              <FiExternalLink className="text-white text-xl" />
            </div>
          </div>
        </div>

        <div className="mt-5">
          <h3 className="text-white font-bold text-[24px] group-hover:text-[#4facfe] transition-colors">{name}</h3>
          <p className="mt-2 text-secondary text-[14px] leading-[24px]">{description}</p>
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          {tags.map((tag) => (
            <p key={tag.name} className={`text-[14px] ${tag.color}`}>
              #{tag.name}
            </p>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

const Projects = () => {
  return (
    <section id="projects" className="sm:px-16 px-6 sm:py-16 py-10 max-w-7xl mx-auto relative z-0">
      <motion.div variants={staggerContainer()} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.25 }}>
        <motion.div variants={textVariant()}>
          <p className="sm:text-[18px] text-[14px] text-secondary uppercase tracking-wider">My Work</p>
          <h2 className="text-white font-black md:text-[60px] sm:text-[50px] xs:text-[40px] text-[30px]">Projects.</h2>
        </motion.div>

        <div className="w-full flex">
          <motion.p
            variants={fadeIn("", "", 0.1, 1)}
            className="mt-3 text-secondary text-[17px] max-w-3xl leading-[30px]"
          >
            Following projects showcase my skills and experience through real-world examples of my work. Each project is briefly described with links to code repositories and live demos.
          </motion.p>
        </div>

        <div className="mt-20 flex flex-wrap gap-7 justify-center md:justify-start">
          {projects.map((project, index) => (
            <ProjectCard key={`project-${index}`} index={index} {...project} />
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default Projects;
