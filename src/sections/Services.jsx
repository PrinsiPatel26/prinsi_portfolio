import React from 'react';
import { motion } from 'framer-motion';
import { staggerContainer, textVariant, fadeIn } from '../utils/motion';
import { FiMonitor, FiServer, FiSmartphone, FiDatabase, FiLayout } from 'react-icons/fi';

const services = [
  {
    title: "Frontend Development",
    icon: <FiMonitor size={40} className="mb-4 text-[#4facfe]" />,
    description: "Building responsive and interactive user interfaces using React.js, Next.js, and modern CSS frameworks like Tailwind CSS."
  },
  {
    title: "Full Stack Development",
    icon: <FiServer size={40} className="mb-4 text-[#00f2fe]" />,
    description: "End-to-end web application development encompassing both frontend and robust Node.js/Express backends."
  },
  {
    title: "Responsive Web Design",
    icon: <FiSmartphone size={40} className="mb-4 text-[#4facfe]" />,
    description: "Designing websites that look perfect on all devices, from large desktop monitors to mobile phones."
  },
  {
    title: ".Net development",
    icon: <FiDatabase size={40} className="mb-4 text-[#00f2fe]" />,
    description: ".NET is a free and open-source development platform created by Microsoft used to build web applications, desktop software, APIs, mobile apps, and cloud applications using languages like C# ."
  },
  {
    title: "Machine Learning",
    icon: <FiLayout size={40} className="mb-4 text-[#4facfe]" />,
    description: "Machine Learning is a type of AI that helps computers learn from data and make predictions or decisions automatically without direct programming."
  }
];

const Services = () => {
  return (
    <section id="services" className="sm:px-16 px-6 sm:py-16 py-10 max-w-7xl mx-auto relative z-0">
      <motion.div variants={staggerContainer()} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.25 }}>
        <motion.div variants={textVariant()}>
          <p className="sm:text-[18px] text-[14px] text-secondary uppercase tracking-wider text-center">What I Offer</p>
          <h2 className="text-white font-black md:text-[60px] sm:text-[50px] xs:text-[40px] text-[30px] text-center">Services.</h2>
        </motion.div>

        <div className="mt-20 flex flex-wrap gap-8 justify-center">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              variants={fadeIn("up", "spring", index * 0.2, 0.75)}
              className="w-full sm:w-[320px] p-[1px] rounded-[20px] glassmorphism hover:shadow-[0_0_25px_rgba(79,172,254,0.3)] transition-all duration-300"
              whileHover={{ y: -10 }}
            >
              <div className="bg-tertiary rounded-[20px] py-8 px-6 min-h-[280px] flex justify-start items-center flex-col relative overflow-hidden group">
                <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[#4facfe]/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
                {service.icon}
                <h3 className="text-white text-[22px] font-bold text-center mb-4">{service.title}</h3>
                <p className="text-secondary text-[14px] text-center">{service.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default Services;
