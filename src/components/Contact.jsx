import React from 'react';
import { motion } from 'framer-motion';
import { HiOutlineMail, HiOutlinePhone, HiOutlineLocationMarker } from 'react-icons/hi';
import { FaLinkedinIn } from 'react-icons/fa';

const Contact = () => {
  const contactInfo = [
    { 
      icon: <HiOutlineMail />, 
      label: "Gmail", 
      value: "veerlapatitharun@gmail.com", 
      href: "mailto:veerlapatitharun@gmail.com",
      color: "hover:text-red-400"
    },
    { 
      icon: <HiOutlinePhone />, 
      label: "Phone", 
      value: "+91 9392966901", 
      href: "tel:+919392966901",
      color: "hover:text-emerald-400"
    },
    { 
      icon: <FaLinkedinIn />, 
      label: "LinkedIn", 
      value: "Tharun Veerlapati", 
      href: "https://www.linkedin.com/in/tharun-veerlapati/",
      color: "hover:text-blue-400"
    },
    { 
      icon: <HiOutlineLocationMarker />, 
      label: "Location", 
      value: "Nalgonda,Telangana, India", 
      href: "#",
      color: "hover:text-amber-400"
    },
  ];

  return (
    <section id="contact" className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="section-title after:left-1/2 after:-translate-x-1/2"
          >
            Let's Connect
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-slate-400 max-w-2xl mx-auto"
          >
            Ready to bring strategic value to your team. Feel free to reach out through any of these channels.
          </motion.p>
        </div>

        <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">
          {contactInfo.map((item, idx) => (
            <motion.a
              key={idx}
              href={item.href}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="glass-card p-8 flex items-center gap-6 group hover:border-primary/30 transition-all duration-300"
            >
              <div className="w-16 h-16 rounded-2xl bg-white/5 flex items-center justify-center text-primary text-3xl group-hover:bg-primary group-hover:text-white transition-all duration-500">
                {item.icon}
              </div>
              <div>
                <p className="text-slate-500 text-xs font-bold uppercase tracking-widest mb-1">{item.label}</p>
                <p className={`text-white font-semibold text-lg transition-colors duration-300 ${item.color}`}>
                  {item.value}
                </p>
              </div>
            </motion.a>
          ))}
        </div>

        <motion.div 
           initial={{ opacity: 0, y: 20 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           transition={{ delay: 0.5 }}
           className="text-center mt-16"
        >
           <div className="inline-block p-1 rounded-full bg-gradient-to-r from-primary to-secondary">
              <div className="px-8 py-3 bg-background rounded-full">
                 <p className="text-white font-medium">Open for Opportunities & Collaborations</p>
              </div>
           </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
