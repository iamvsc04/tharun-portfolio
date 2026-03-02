import React from 'react';
import { motion } from 'framer-motion';
import { HiOutlineBriefcase } from 'react-icons/hi';

const experiences = [
  {
    company: "Staffbee Solutions Pvt Ltd",
    role: "Business Development Associate",
    period: "Dec 2025 - Feb 2026",
    description: "Managed vendor onboarding and business development for U.S. IT staffing requirements.",
    keyContributions: [
      "Identified and onboarded high-potential vendors to streamline recruitment cycles.",
      "Liaised between clients and technical teams to ensure requirement alignment.",
      "Optimized vendor relationship management processes for faster turnaround."
    ],
    skills: ["Vendor Management", "IT Staffing", "Business Development"]
  },
  {
    company: "Indian Tobacco Company (ITC)",
    role: "Market Research Intern",
    period: "June 2024 - July 2024",
    description: "Conducted intensive market research and shop owner surveys to analyze consumer purchasing behavior and retail dynamics.",
    keyContributions: [
      "Surveyed 100+ shop owners to gather insights on product placement and competition.",
      "Analyzed consumer behavior patterns to identify brand loyalty drivers.",
      "Generated data-driven recommendations for improving supply chain visibility."
    ],
    skills: ["Market Research", "Data Analysis", "Consumer Behavior"]
  },
  {
    company: "Bajaj Electronics",
    role: "Internal Survey Lead",
    period: "March 2023 - April 2023",
    description: "Led internal employee surveys to collect insights for operational and HR improvements.",
    keyContributions: [
      "Designed and executed employee satisfaction surveys across multiple departments.",
      "Visualized survey data to present key findings to department heads.",
      "Identified critical friction points in internal communication channels."
    ],
    skills: ["Employee Insights", "Data Visualization", "Operational Strategy"]
  }
];

const Experience = () => {
  return (
    <section id="experience" className="py-24 relative">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="section-title after:left-1/2 after:-translate-x-1/2"
          >
            Professional Journey
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-slate-400 max-w-2xl mx-auto"
          >
            A timeline of practical exposure, strategic contributions, and real-world results.
          </motion.p>
        </div>

        <div className="relative max-w-4xl mx-auto">
          {/* Vertical Line */}
          <div className="absolute left-0 md:left-1/2 md:-translate-x-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-primary via-secondary to-transparent"></div>

          <div className="space-y-16">
            {experiences.map((exp, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                className={`relative flex flex-col md:flex-row items-center justify-between ${
                  index % 2 === 0 ? 'md:flex-row-reverse' : ''
                }`}
              >
                {/* Dot */}
                <div className="absolute left-0 md:left-1/2 md:-translate-x-1/2 w-4 h-4 rounded-full bg-background border-2 border-primary z-10 shadow-[0_0_10px_rgba(79,70,229,0.5)]"></div>

                {/* Content Card */}
                <div className="w-full md:w-[45%] ml-8 md:ml-0 glass-card p-6 md:p-8 hover:border-primary/30 transition-all duration-500">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="p-3 rounded-lg bg-primary/10 text-primary">
                      <HiOutlineBriefcase size={24} />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-white">{exp.company}</h3>
                      <p className="text-primary-light font-semibold text-sm">{exp.role}</p>
                    </div>
                  </div>
                  
                  <p className="text-slate-400 text-sm mb-4 font-medium italic">
                    {exp.period}
                  </p>
                  
                  <p className="text-slate-300 text-sm mb-6 leading-relaxed">
                    {exp.description}
                  </p>

                  <div className="space-y-3 mb-6">
                    {exp.keyContributions.map((point, kIdx) => (
                      <div key={kIdx} className="flex gap-2 text-sm text-slate-400">
                        <span className="text-secondary-light font-bold">•</span>
                        <span>{point}</span>
                      </div>
                    ))}
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {exp.skills.map(skill => (
                      <span key={skill} className="px-3 py-1 bg-white/5 border border-white/10 rounded-full text-xs text-slate-400">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Spacer for Desktop */}
                <div className="hidden md:block w-[45%]"></div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
