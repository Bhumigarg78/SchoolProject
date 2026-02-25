"use client";
import { motion } from "framer-motion";
import { Monitor, Book, Bus, ShieldCheck, ArrowRight } from "lucide-react";

export default function Services() {
  const data = [
    { 
      icon: <Monitor size={32} />, 
      title: "Digital Classes", 
      desc: "Interactive smart boards aur VR technology se bacho ko modern tarike se padhaya jata hai.",
      gradient: "from-blue-500 to-cyan-400" 
    },
    { 
      icon: <Bus size={32} />, 
      title: "Smart Transport", 
      desc: "Fully air-conditioned buses jo Real-time GPS tracking aur female attendants ke saath aati hain.",
      gradient: "from-purple-500 to-pink-500" 
    },
    { 
      icon: <Book size={32} />, 
      title: "Modern Library", 
      desc: "20,000+ books aur high-speed internet ke saath digital research lab ka access.",
      gradient: "from-emerald-500 to-teal-400" 
    },
    { 
      icon: <ShieldCheck size={32} />, 
      title: "AI Security", 
      desc: "Campus ki har activity AI-powered CCTV aur facial recognition system se secure hai.",
      gradient: "from-orange-500 to-amber-400" 
    },
  ];

  return (
    <section id="services" className="py-24 bg-[#fcfdfe] relative overflow-hidden">
      {/* Decorative background shapes */}
      <div className="absolute top-0 left-1/4 w-64 h-64 bg-blue-100 rounded-full blur-3xl opacity-40 -z-10"></div>
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-100 rounded-full blur-3xl opacity-30 -z-10"></div>

      <div className="container mx-auto px-6">
        {/* Header Section */}
        <div className="text-center max-w-2xl mx-auto mb-20">
          <motion.span 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-blue-600 font-bold tracking-[0.2em] uppercase text-sm"
          >
            Excellence in Every Detail
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-black text-slate-900 mt-4 italic"
          >
            Premium <span className="text-blue-600">Facilities</span>
          </motion.h2>
          <p className="text-slate-500 mt-6 text-lg">
            Hum sirf education nahi, balki ek lifestyle provide karte hain jo bacho ko har field mein aage rakhta hai.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {data.map((item, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -10 }}
              className="relative group"
            >
              <div className="h-full p-8 bg-white border border-slate-100 rounded-[32px] shadow-sm group-hover:shadow-2xl group-hover:border-blue-100 transition-all duration-500 overflow-hidden">
                
                {/* Icon Box with Gradient Background on Hover */}
                <div className={`inline-flex items-center justify-center w-16 h-16 rounded-2xl mb-8 bg-slate-50 text-blue-600 group-hover:bg-gradient-to-br ${item.gradient} group-hover:text-white transition-all duration-500 shadow-inner`}>
                  {item.icon}
                </div>

                <h3 className="text-2xl font-bold text-slate-800 mb-4 tracking-tight group-hover:text-blue-600 transition-colors">
                  {item.title}
                </h3>
                
                <p className="text-slate-500 leading-relaxed mb-8 group-hover:text-slate-600 transition-colors">
                  {item.desc}
                </p>

                {/* Bottom Link Animation */}
                <div className="flex items-center gap-2 text-sm font-bold text-blue-600 opacity-0 group-hover:opacity-100 transition-all transform translate-y-4 group-hover:translate-y-0">
                  Explore More <ArrowRight size={16} />
                </div>

                {/* Decorative circle that appears on hover */}
                <div className="absolute -bottom-12 -right-12 w-32 h-32 bg-slate-50 rounded-full group-hover:scale-150 transition-transform duration-700 -z-10 opacity-50"></div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}