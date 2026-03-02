import React from 'react';
import { motion } from 'framer-motion';
import { HiOutlineAcademicCap, HiOutlineBadgeCheck, HiOutlineTranslate, HiOutlineTerminal } from 'react-icons/hi';

const education = [
  {
    institution: "ISSM Business School",
    degree: "MBA & PGPM",
    period: "2024 - 2026",
    details: "Specializing in Marketing and Business Strategy. Focus on data-driven decision making and consumer psychology."
  },
  {
    institution: "Nagarjuna Government College",
    degree: "BBA (Bachelor of Business Administration)",
    period: "2021 - 2024",
    details: "Foundational studies in organizational behavior, accountancy, and marketing principles."
  }
];

const certifications = [
  { name: "Wadhwani Certification", issuer: "Wadhwani Foundation", icon: "🏆" },
  { name: "Digital Marketing", issuer: "Google/HubSpot", icon: "📱" },
  { name: "Cursa Professional", issuer: "Cursa", icon: "🎓" },
  { name: "Brand & Product Mgmt", issuer: "Coursera", icon: "🏷️" }
];

const languages = [
  { name: "English", level: "Professional" },
  { name: "Telugu", level: "Native" },
  { name: "Tamil", level: "Conversational" },
  { name: "Hindi", level: "Conversational" }
];

const tools = ["MS Excel", "Power BI", "Canva", "Mircosoft PowerPoint"];

const EduCert = () => {
  return (
    <section id="education" className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          {/* Left: Education & Certs */}
          <div className="space-y-12">
            <div>
              <h2 className="section-title">Education</h2>
              <div className="space-y-8 mt-8">
                {education.map((edu, idx) => (
                  <motion.div 
                    key={idx}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    className="relative pl-8 border-l-2 border-primary/30"
                  >
                    <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-primary shadow-lg shadow-primary/50"></div>
                    <h3 className="text-xl font-bold text-white">{edu.institution}</h3>
                    <p className="text-primary-light font-semibold">{edu.degree}</p>
                    <p className="text-slate-500 text-sm mb-2">{edu.period}</p>
                    <p className="text-slate-400 text-sm leading-relaxed">{edu.details}</p>
                  </motion.div>
                ))}
              </div>
            </div>

            <div>
              <h2 className="section-title">Certifications</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-8">
                {certifications.map((cert, idx) => (
                  <motion.div 
                    key={idx}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.1 }}
                    className="glass-card p-4 flex items-center gap-4 border-white/5 hover:border-primary/20"
                  >
                    <div className="text-2xl">{cert.icon}</div>
                    <div>
                      <h4 className="text-white font-bold text-sm">{cert.name}</h4>
                      <p className="text-slate-500 text-xs">{cert.issuer}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Languages & Tools */}
          <div className="space-y-12">
            <div>
              <h2 className="section-title">Languages</h2>
              <div className="flex flex-wrap gap-4 mt-8">
                {languages.map((lang, idx) => (
                  <motion.div 
                    key={idx}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    className="glass-card px-6 py-4 flex items-center gap-4 group"
                  >
                    <HiOutlineTranslate className="text-secondary text-2xl group-hover:rotate-12 transition-transform" />
                    <div>
                      <h4 className="text-white font-bold">{lang.name}</h4>
                      <p className="text-slate-500 text-xs">{lang.level}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            <div>
              <h2 className="section-title">Tools & Ecosystem</h2>
              <div className="flex flex-wrap gap-3 mt-8">
                {tools.map((tool, idx) => (
                  <motion.span 
                    key={idx}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.05 }}
                    className="px-4 py-2 bg-white/5 border border-white/10 rounded-xl text-slate-300 font-medium hover:bg-primary/10 hover:border-primary/30 transition-all cursor-default flex items-center gap-2"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-primary-light"></span>
                    {tool}
                  </motion.span>
                ))}
              </div>
            </div>

            {/* Quote/Branding glass box */}
            <motion.div 
               initial={{ opacity: 0, y: 20 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: true }}
               className="p-8 glass-card border-secondary/20 bg-gradient-to-br from-secondary/5 to-transparent mt-12"
            >
               <p className="text-xl font-outfit font-bold italic text-white/90 leading-relaxed">
                  "In the world of business, data is the compass, but strategy is the ship. I aim to master both."
               </p>
               <p className="text-secondary-light font-bold mt-4">— Veerlapati Tharun</p>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default EduCert;
