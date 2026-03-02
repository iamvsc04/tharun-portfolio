import React from 'react';
import { motion } from 'framer-motion';

const About = () => {
  const highlights = [
    { label: 'Specialization', value: 'MBA - Marketing & Business Strategy' },
    { label: 'Mindset', value: 'Data-Driven & Growth Oriented' },
    { label: 'Communication', value: 'Fluent in 4 Languages' },
    { label: 'Leadership', value: 'Trained 1000+ Students' },
  ];

  return (
    <section id="about" className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          {/* Text Content */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:w-1/2 space-y-8"
          >
            <div>
              <h2 className="section-title">Professional Narrative</h2>
              <p className="text-lg text-slate-400 leading-relaxed mt-4">
                As an MBA Marketing professional, I bridge the gap between complex 
                market data and actionable business strategies. My academic journey 
                at ISSM Business School has refined my ability to analyze consumer behavior, 
                identify emerging trends, and craft narratives that resonate with target audiences.
              </p>
              <p className="text-lg text-slate-400 leading-relaxed mt-4">
                I thrive in environments that challenge me to think critically and act 
                strategically. Whether it's conducting on-ground market research for 
                ITC or managing vendor relations in the IT staffing industry, I bring 
                a results-oriented approach to every project.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {highlights.map((item, index) => (
                <div key={index} className="p-4 glass-card border-white/5">
                  <p className="text-primary-light text-sm font-bold uppercase tracking-wider">
                    {item.label}
                  </p>
                  <p className="text-white font-medium mt-1">{item.value}</p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Business Values Card */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:w-1/2 w-full"
          >
            <div className="glass-card p-8 md:p-12 relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-full -mr-16 -mt-16 blur-2xl group-hover:bg-primary/20 transition-colors"></div>
              
              <h3 className="text-2xl font-bold mb-6">Core Business Values</h3>
              <div className="space-y-6">
                {[
                  { title: "Strategic Thinking", desc: "Analyzing market dynamics to anticipate shifts and identify opportunities for sustainable growth." },
                  { title: "Empathetic Research", desc: "Connecting with consumers on a human level to understand the psychological drivers behind behavior." },
                  { title: "Agile Problem Solving", desc: "Adapting quickly to changing variables while maintaining a focus on core objectives." }
                ].map((value, i) => (
                  <div key={i} className="flex gap-4">
                    <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary/20 border border-primary/30 flex items-center justify-center text-primary font-bold text-sm">
                      {i + 1}
                    </div>
                    <div>
                      <h4 className="text-white font-semibold">{value.title}</h4>
                      <p className="text-slate-400 text-sm mt-1 leading-relaxed">{value.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
