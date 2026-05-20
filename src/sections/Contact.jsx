import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import emailjs from '@emailjs/browser';
import { staggerContainer, slideIn } from '../utils/motion';
import Button from '../components/Button';
import { FiSend, FiMapPin, FiPhone, FiMail } from 'react-icons/fi';

const Contact = () => {
  const formRef = useRef();
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);

    // Setup EmailJS: emailjs.send('service_id', 'template_id', templateParams, 'public_key')
    // Placeholder setup for demonstration
    setTimeout(() => {
      setLoading(false);
      alert('Thank you! I will get back to you as soon as possible.');
      setForm({ name: '', email: '', message: '' });
    }, 2000);
  };

  return (
    <section id="contact" className="sm:px-16 px-6 sm:py-16 py-10 max-w-7xl mx-auto relative z-0">
      <motion.div
        variants={staggerContainer()}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.25 }}
        className="flex xl:flex-row flex-col-reverse gap-10 overflow-hidden"
      >
        <motion.div
          variants={slideIn('left', 'tween', 0.2, 1)}
          className="flex-[0.7] glassmorphism p-8 rounded-2xl relative"
        >
          <div className="absolute top-0 right-0 w-32 h-32 bg-[#4facfe] opacity-10 rounded-full filter blur-[50px] -z-10 animate-pulse"></div>

          <p className="sm:text-[18px] text-[14px] text-secondary uppercase tracking-wider">Get in touch</p>
          <h3 className="text-white font-black md:text-[60px] sm:text-[50px] xs:text-[40px] text-[30px]">Contact.</h3>

          <form ref={formRef} onSubmit={handleSubmit} className="mt-8 flex flex-col gap-6">
            <label className="flex flex-col">
              <span className="text-white font-medium mb-3">Your Name</span>
              <input type="text" name="name" value={form.name} onChange={handleChange} placeholder="What's your name?" className="bg-tertiary py-4 px-6 placeholder:text-secondary text-white rounded-lg outline-none border-none font-medium focus:ring-2 focus:ring-[#4facfe] transition-all" required />
            </label>
            <label className="flex flex-col">
              <span className="text-white font-medium mb-3">Your Email</span>
              <input type="email" name="email" value={form.email} onChange={handleChange} placeholder="What's your email?" className="bg-tertiary py-4 px-6 placeholder:text-secondary text-white rounded-lg outline-none border-none font-medium focus:ring-2 focus:ring-[#4facfe] transition-all" required />
            </label>
            <label className="flex flex-col">
              <span className="text-white font-medium mb-3">Your Message</span>
              <textarea rows="6" name="message" value={form.message} onChange={handleChange} placeholder="What do you want to say?" className="bg-tertiary py-4 px-6 placeholder:text-secondary text-white rounded-lg outline-none border-none font-medium focus:ring-2 focus:ring-[#4facfe] transition-all resize-none" required />
            </label>

            <button type="submit" className="bg-gradient-to-r from-[#4facfe] to-[#00f2fe] py-4 px-8 mt-4 rounded-xl outline-none w-fit text-white font-bold shadow-md shadow-primary hover:scale-105 transition-transform flex items-center justify-center gap-2">
              {loading ? 'Sending...' : 'Send Message'}
              {!loading && <FiSend size={20} />}
            </button>
          </form>
        </motion.div>

        <motion.div
          variants={slideIn('right', 'tween', 0.2, 1)}
          className="xl:flex-1 xl:h-auto md:h-[550px] h-[350px] rounded-2xl overflow-hidden shadow-[0_0_30px_#211e35] border border-[rgba(255,255,255,0.05)] relative"
        >
          {/* Custom Info Overlay */}
          <div className="absolute top-4 left-4 z-10 glassmorphism p-6 rounded-xl border border-white/10 hidden md:block">
            <h4 className="text-white font-bold text-xl mb-4">Contact Info</h4>
            <div className="flex flex-col gap-4 text-white">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#4facfe]/20 flex justify-center items-center"><FiMail className="text-[#4facfe]" /></div>
                <span>prinsiaghera2611@gmail.com</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#4facfe]/20 flex justify-center items-center"><FiPhone className="text-[#4facfe]" /></div>
                <span>9558426620</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#4facfe]/20 flex justify-center items-center"><FiMapPin className="text-[#4facfe]" /></div>
                <span>Morbi,Gujarat</span>
              </div>
            </div>
          </div>
          {/* Google Maps Embed */}
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d193595.25279998188!2d-74.14448744576369!3d40.69766374874431!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c24fa5d33f083b%3A0xc80b8f06e177fe62!2sNew%20York%2C%20NY%2C%20USA!5e0!3m2!1sen!2s!4v1703276856515!5m2!1sen!2s"
            width="100%"
            height="100%"
            style={{ border: 0, filter: "invert(90%) hue-rotate(180deg)" }}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade">
          </iframe>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Contact;
