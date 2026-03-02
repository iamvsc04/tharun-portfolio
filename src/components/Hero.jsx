import React from 'react';
import { motion } from 'framer-motion';
import { HiDownload, HiArrowNarrowRight } from 'react-icons/hi';
import profileImage from '../assets/image.jpeg';
import resumeFile from '../assets/Resume.pdf';

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background Glows */}
      <div className="absolute top-1/4 -left-20 w-72 h-72 bg-primary/20 rounded-full blur-[120px] animate-pulse"></div>
      <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-secondary/10 rounded-full blur-[140px] animate-pulse delay-1000"></div>

      <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-12 gap-12 items-center">
        {/* Left Content */}
        <div className="md:col-span-7 space-y-8 z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <span className="px-4 py-2 bg-white/5 border border-white/10 rounded-full text-primary-light text-sm font-semibold tracking-wider uppercase">
              Welcome to my portfolio
            </span>
            <h1 className="text-5xl md:text-7xl font-outfit font-extrabold mt-6 leading-tight">
              I'm <span className="gradient-text">Veerlapati Tharun</span>
            </h1>
            <p className="text-xl md:text-2xl text-slate-400 mt-4 font-medium">
              MBA Marketing | Business Strategist | Market Research Enthusiast
            </p>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-lg text-slate-400 max-w-2xl leading-relaxed"
          >
            A forward-thinking MBA graduate with a passion for decoding market trends and 
            crafting data-driven business strategies. My journey is defined by 
            innovation, leadership, and a commitment to delivering real-world impact.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="flex flex-wrap gap-4 pt-4"
          >
            <a href="#contact" className="btn-primary group">
              Get In Touch
              <HiArrowNarrowRight className="group-hover:translate-x-1 transition-transform" />
            </a>
            <a href={resumeFile} target="_blank" rel="noopener noreferrer" className="btn-secondary group">
              Download Resume
              <HiDownload className="group-hover:-translate-y-1 transition-transform" />
            </a>
          </motion.div>
        </div>

        {/* Right Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="md:col-span-5 relative z-10 flex flex-col items-center gap-6"
        >
          <div className="relative w-full aspect-square max-w-[400px]">
            {/* Animated Ring */}
            <motion.div 
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="absolute -inset-4 border-2 border-dashed border-primary/30 rounded-full"
            ></motion.div>
            
            {/* Image Container */}
            <div className="absolute inset-0 rounded-3xl overflow-hidden glass-card p-2 border-primary/20 shadow-2xl shadow-primary/10">
              <div className="w-full h-full bg-slate-800 flex items-center justify-center">
                <img 
                  src={profileImage} 
                  alt="Veerlapati Tharun" 
                  className="w-full h-full object-cover rounded-2xl" 
                />
              </div>
            </div>
          </div>

          {/* Info Below Image */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="w-full max-w-[400px] p-4 glass-card border-secondary/30 text-center"
          >
            <p className="text-white font-bold text-lg mb-1">MBA 🎓</p>
            <p className="text-primary-light font-medium text-sm tracking-wide uppercase">Business Strategist</p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
