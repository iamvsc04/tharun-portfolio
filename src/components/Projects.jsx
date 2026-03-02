import React from 'react';
import { motion } from 'framer-motion';

const projects = [
  {
    id: 1,
    title: "Hitting the Field",
    category: "Field Sales Experiment",
    summary: "A challenging sales experiment selling a product at 5x its market price through psychological positioning and premium storytelling.",
    color: "from-blue-500 to-indigo-600"
  },
  {
    id: 2,
    title: "Business Explorer",
    category: "Operational Study",
    summary: "Shadowed micro-entrepreneurs to analyze operational challenges and unit economics of informal sector pushcart businesses.",
    color: "from-rose-500 to-pink-600"
  },
  {
    id: 3,
    title: "AIM Association",
    category: "Leadership & Training",
    summary: "Trained 1000+ students in critical interview and communication skills, bridging the graduate employability gap.",
    color: "from-emerald-500 to-teal-600"
  },
  {
    id: 4,
    title: "Retail Evaluation",
    category: "Consumer Research",
    summary: "Collected data from 500+ unique customers to redesign product layouts, resulting in a 15% increase in cross-selling.",
    color: "from-amber-500 to-orange-600"
  }
];

const Projects = () => {
  return (
    <section id="projects" className="py-24 bg-slate-900/30">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="section-title after:left-1/2 after:-translate-x-1/2"
          >
            Strategic Projects
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-slate-400 max-w-2xl mx-auto"
          >
            A showcase of applied business understanding, problem-solving, and leadership in diverse environments.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {projects.map((project, idx) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="glass-card overflow-hidden group"
            >
              <div className={`h-48 bg-gradient-to-br ${project.color} relative overflow-hidden flex items-end p-6`}>
                 <div className="absolute inset-0 bg-black/10 transition-colors duration-500"></div>
                 <div className="relative z-10 w-full">
                    <span className="px-3 py-1 bg-black/30 backdrop-blur-md rounded-full text-xs font-bold text-white uppercase tracking-wider border border-white/20">
                        {project.category}
                    </span>
                    <h3 className="text-2xl font-bold text-white mt-2">{project.title}</h3>
                 </div>
              </div>
              <div className="p-6">
                <p className="text-slate-300 text-sm leading-relaxed">
                  {project.summary}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
