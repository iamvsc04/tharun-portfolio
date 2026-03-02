import React from 'react';
import { motion } from 'framer-motion';
import { 
  HiOutlineSearch, HiOutlineLightBulb, HiOutlineUsers, HiOutlineTrendingUp,
  HiOutlineChartBar, HiOutlineDesktopComputer, HiOutlineColorSwatch, HiOutlinePresentationChartBar,
  HiOutlineUserGroup, HiOutlineChatAlt2, HiOutlineClock, HiOutlinePuzzle
} from 'react-icons/hi';

const skillCategories = [
  {
    title: "Business Skills",
    icon: <HiOutlineTrendingUp className="text-primary-light" />,
    skills: [
      { name: "Market Research", icon: <HiOutlineSearch /> },
      { name: "Lead Generation", icon: <HiOutlineLightBulb /> },
      { name: "Brand Strategy", icon: <HiOutlineColorSwatch /> },
      { name: "Relationship Mgmt", icon: <HiOutlineUsers /> },
    ]
  },
  {
    title: "Technical Skills",
    icon: <HiOutlineDesktopComputer className="text-secondary-light" />,
    skills: [
      { name: "MS Excel", icon: <HiOutlineChartBar /> },
      { name: "Power BI", icon: <HiOutlineChartBar /> },
      { name: "Canva", icon: <HiOutlineColorSwatch /> },
      { name: "Presentation", icon: <HiOutlinePresentationChartBar /> },
    ]
  },
  {
    title: "Soft Skills",
    icon: <HiOutlineUserGroup className="text-accent" />,
    skills: [
      { name: "Leadership", icon: <HiOutlineUserGroup /> },
      { name: "Communication", icon: <HiOutlineChatAlt2 /> },
      { name: "Time Management", icon: <HiOutlineClock /> },
      { name: "Critical Thinking", icon: <HiOutlinePuzzle /> },
    ]
  }
];

const Skills = () => {
  return (
    <section id="skills" className="py-24 bg-slate-900/50 relative">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="section-title after:left-1/2 after:-translate-x-1/2"
          >
            Core Competencies
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-slate-400 max-w-2xl mx-auto"
          >
            A blend of analytical rigor, business acumen, and interpersonal 
            skills designed to drive value in the modern marketplace.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {skillCategories.map((category, idx) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="glass-card p-8 group hover:-translate-y-2"
            >
              <div className="flex items-center gap-4 mb-8">
                <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center text-3xl group-hover:scale-110 transition-transform">
                  {category.icon}
                </div>
                <h3 className="text-xl font-bold">{category.title}</h3>
              </div>

              <div className="grid grid-cols-1 gap-4">
                {category.skills.map((skill, sIdx) => (
                  <div 
                    key={skill.name} 
                    className="flex items-center gap-3 p-3 rounded-lg bg-white/5 border border-white/5 hover:border-white/10 hover:bg-white/10 transition-all cursor-default"
                  >
                    <span className="text-primary-light text-xl">{skill.icon}</span>
                    <span className="text-slate-300 font-medium">{skill.name}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
