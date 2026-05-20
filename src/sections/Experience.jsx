import React from 'react';
import { motion } from 'framer-motion';
import { staggerContainer, textVariant, fadeIn } from '../utils/motion';
import { FaGraduationCap, FaBook, FaSchool, FaStar } from 'react-icons/fa';

const educationData = [
  {
    date: "2023 - 2027",
    title: "Bachelor of Technology (Bsc Cs (Hons))",
    field: "Computer Science & Engineering",
    institution: "Darshan University, Rajkot",
    description: "Currently in the final year of my Computer science program. Gained strong foundation in  Ml, Web Development, Database Management, and Software Engineering.",
    icon: <FaGraduationCap size={24} />,
    isLeft: true
  },
  {
    date: "2021 - 2023",
    title: "Higher Secondary Education (12th)",
    field: "Science Stream (PCB)",
    institution: "Nirmal Vidhyalay , Morbi",
    score: "Percentage: 72.00%",
    description: "Completed my 12th grade with physics, chemistry and Biology.",
    icon: <FaBook size={24} />,
    isLeft: false
  },
  {
    date: "2019- 2021",
    title: "Secondary Education (10th)",
    field: "CBSE",
    institution: "Green Vally , Morbi",
    score: "Percentage: 78.33%",
    description: "Completed my 10th grade with a focus on building strong fundamentals in core subjects and developing a disciplined learning approach.",
    icon: <FaSchool size={24} />,
    isLeft: true
  }
];

const EducationCard = ({ item }) => {
  return (
    <div className={`bg-[#060b19] border border-[#1d2d44] border-opacity-50 p-5 rounded-2xl flex items-start gap-4 shadow-xl hover:shadow-[0_0_15px_rgba(79,172,254,0.15)] hover:border-[#4facfe]/30 transition-all duration-300 w-full ${item.isLeft ? 'flex-row' : 'flex-row-reverse'}`}>
      <div className="w-12 h-12 rounded-lg bg-[#4facfe] bg-opacity-20 flex items-center justify-center flex-shrink-0 text-[#4facfe]">
        {item.icon}
      </div>
      <div className={`flex flex-col w-full ${item.isLeft ? 'items-start text-left' : 'items-end text-right'}`}>
        <span className="text-[#8892b0] text-[12px] font-medium">{item.date}</span>
        <h3 className="text-white font-bold text-[16px] mt-1">{item.title}</h3>
        <span className="text-[#4facfe] text-[13px] font-semibold mt-1">{item.field}</span>
        <span className="text-[#8892b0] text-[13px] mt-2">{item.institution}</span>
        <span className="text-[#8892b0] text-[12px]">{item.score}</span>
      </div>
    </div>
  );
};

const Experience = () => {
  return (
    <section id="experience" className="sm:px-16 px-6 sm:py-16 py-10 max-w-7xl mx-auto relative z-0">
      <motion.div variants={staggerContainer()} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.1 }}>
        <motion.div variants={textVariant()} className="text-center mb-20">
          <p className="sm:text-[14px] text-[12px] text-[#4facfe] uppercase tracking-widest font-semibold">MY EDUCATION JOURNEY</p>
          <h2 className="text-white font-black md:text-[50px] sm:text-[40px] xs:text-[30px] text-[28px] mt-2 tracking-wide">Education.</h2>
          <p className="mt-2 text-secondary text-[15px] max-w-3xl mx-auto">
            My academic background and learning journey so far.
          </p>
        </motion.div>

        <div className="relative flex flex-col items-center w-full max-w-5xl mx-auto">
          {/* Vertical Line */}
          <div className="absolute border-opacity-30 border-white h-full border-l border-dashed left-[20px] md:left-1/2 md:-translate-x-1/2 z-0 top-[20px]"></div>

          <div className="w-full flex flex-col gap-12 md:gap-16">
            {educationData.map((item, index) => (
              <motion.div
                key={index}
                variants={fadeIn("up", "spring", index * 0.3, 0.75)}
                className={`relative flex md:justify-between items-center w-full ${item.isLeft ? 'flex-col md:flex-row' : 'flex-col md:flex-row-reverse'}`}
              >
                {/* Mobile line adjustment inside container is handled globally */}

                {/* Side: Card */}
                <div className={`w-full md:w-5/12 z-10 pl-[50px] md:pl-0 ${item.isLeft ? 'flex justify-end' : 'flex justify-start'}`}>
                  <div className="w-full">
                    <EducationCard item={item} />
                  </div>
                </div>

                {/* Center Node */}
                <div className="absolute left-[13px] md:relative md:left-auto flex items-center justify-center z-20 top-4 md:top-auto">
                  <div className="w-4 h-4 rounded-full bg-[#050816] border-[3px] border-[#4facfe] shadow-[0_0_12px_#4facfe] box-content"></div>
                </div>

                {/* Side: Description Text */}
                <div className={`w-full md:w-5/12 z-10 pt-4 md:pt-0 pl-[50px] md:pl-0 flex ${item.isLeft ? 'justify-start' : 'justify-end'}`}>
                  <p className={`text-secondary text-[14px] leading-relaxed max-w-sm ${item.isLeft ? 'text-left' : 'md:text-right text-left'}`}>
                    {item.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            variants={fadeIn("up", "spring", 1, 0.75)}
            className="mt-16 w-full flex justify-center pl-[50px] md:pl-0 z-10"
          >
            <div className="bg-[#060b19] border border-[#1d2d44] border-opacity-50 px-6 py-4 rounded-xl flex items-center gap-4 max-w-xl shadow-[0_0_15px_rgba(79,172,254,0.05)] w-full block md:inline-flex">
              <div className="w-10 h-10 rounded-lg bg-[#4facfe] bg-opacity-20 flex items-center justify-center flex-shrink-0 text-[#4facfe]">
                <FaStar size={18} />
              </div>
              <div className="flex flex-col">
                <h3 className="text-white font-bold text-[15px]">I am a Fresher</h3>
                <p className="text-secondary text-[13px] mt-1 leading-relaxed">
Hello, I am Prinsi Patel. I am a fresher and currently pursuing my final year in Computer Engineering. I am interested in Full Stack Development and Machine Learning. I have worked with React.js, JavaScript, Node.js, MongoDB, and Tailwind CSS. I am a quick learner, passionate about technology, and eager to start my career in software development.                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
};

export default Experience;
