import React from 'react';
import { motion } from 'framer-motion';
import { staggerContainer, textVariant, fadeIn } from '../utils/motion';

const testimonials = [
  {
    testimonial: "An outstanding developer who consistently delivers high-quality code. The attention to detail and UI/UX is truly impressive.",
    name: "Sarah Lee",
    designation: "Product Manager",
    company: "TechNova",
    image: "https://randomuser.me/api/portraits/women/4.jpg",
  },
  {
    testimonial: "I've never met a web developer who truly cares about their clients' success like this. Highly recommended!",
    name: "Michael Chen",
    designation: "CEO",
    company: "StartUp Boost",
    image: "https://randomuser.me/api/portraits/men/5.jpg",
  },
  {
    testimonial: "Transformed our ideas into a beautiful, performant web application. A massive asset to any development team.",
    name: "Lisa Wang",
    designation: "CTO",
    company: "FutureWeb",
    image: "https://randomuser.me/api/portraits/women/6.jpg",
  }
];

const Testimonials = () => {
  return (
    <section className="sm:px-16 px-6 sm:py-16 py-10 max-w-7xl mx-auto relative z-0">
      <motion.div variants={staggerContainer()} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.25 }}>

        <div className="bg-black-100 rounded-[20px] p-8 md:p-12 glassmorphism relative overflow-hidden">
          {/* Glowing background */}
          <div className="absolute top-[-50%] left-[-10%] w-[50%] h-[150%] bg-[#4facfe] opacity-5 filter blur-[100px] skew-x-12 pointer-events-none"></div>

          <motion.div variants={textVariant()}>
            <p className="sm:text-[18px] text-[14px] text-secondary uppercase tracking-wider">What others say</p>
            <h2 className="text-white font-black md:text-[60px] sm:text-[50px] xs:text-[40px] text-[30px]">Testimonials.</h2>
          </motion.div>

          <div className="mt-12 flex flex-wrap gap-7 overflow-x-auto pb-8 snap-x snap-mandatory hide-scrollbars">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={testimonial.name}
                variants={fadeIn("", "spring", index * 0.3, 0.75)}
                className="bg-black-200 p-8 rounded-3xl sm:w-[320px] w-full flex-shrink-0 snap-center border border-[rgba(255,255,255,0.05)] shadow-xl relative group"
              >
                <p className="text-white font-black text-[48px] opacity-20 absolute top-4 left-6 group-hover:text-[#4facfe] transition-colors">"</p>
                <div className="mt-6">
                  <p className="text-white tracking-wider text-[16px] leading-[28px]">{testimonial.testimonial}</p>
                  <div className="mt-7 flex justify-between items-center gap-1">
                    <div className="flex-1 flex flex-col">
                      <p className="text-white font-medium text-[16px]">
                        <span className="text-[#4facfe]">@</span> {testimonial.name}
                      </p>
                      <p className="mt-1 text-secondary text-[12px]">
                        {testimonial.designation} of {testimonial.company}
                      </p>
                    </div>
                    <img src={testimonial.image} alt={`feedback_by-${testimonial.name}`} className="w-12 h-12 rounded-full object-cover border-2 border-[#4facfe]" />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default Testimonials;
