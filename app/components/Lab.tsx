"use client";
import { motion } from "framer-motion";
import { CheckCircle2, Beaker, Microchip, FlaskConical } from "lucide-react";

export default function Lab() {
  // 100% Working Professional Lab Image Link
  const labImage = "https://images.unsplash.com/photo-1562774053-701939374585?q=80&w=1986&auto=format&fit=crop";

  return (
    <section id="lab" className="py-20 bg-white overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center gap-12">
          
          {/* --- Left Side: Image Container --- */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex-1 w-full"
          >
            <div className="relative group">
              {/* Main Image */}
              <div className="relative h-[350px] md:h-[450px] w-full rounded-[40px] overflow-hidden shadow-2xl border-4 border-blue-50">
                <img 
                  src={labImage} 
                  alt="Modern Science Lab" 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                {/* Overlay for depth */}
                <div className="absolute inset-0 bg-gradient-to-t from-blue-900 to-transparent"></div>
              </div>

              {/* Floating Status Card */}
              <div className="absolute -bottom-6 -right-4 md:right-6 bg-white p-5 rounded-2xl shadow-xl border border-blue-50 flex items-center gap-4 z-20">
                <div className="bg-blue-600 p-3 rounded-xl text-white">
                  <Microchip size={24} />
                </div>
                <div>
                  <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">Equipped with</p>
                  <p className="text-sm font-black text-slate-800">Latest AI Tech</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* --- Right Side: Content --- */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex-1"
          >
            <div className="inline-flex items-center gap-2 text-blue-600 font-bold text-sm mb-4 uppercase tracking-wider">
              <Beaker size={18} /> Research Excellence
            </div>
            
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6 leading-tight">
              Advanced Research & <br /> 
              <span className="text-blue-600">Innovation Laboratories</span>
            </h2>
            
            <p className="text-gray-600 text-lg mb-8 leading-relaxed">
              Hamari labs fully equipped hain AI, Robotics, aur Bio-tech equipment ke saath. Hum students ko hands-on experiments ka mauka dete hain taaki wo technology ke saath kadam se kadam mila sakein.
            </p>

            {/* Feature List Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-10">
              {[
                { name: "Modern Physics Lab", icon: <FlaskConical size={16}/> },
                { name: "AI & Computer Center", icon: <Microchip size={16}/> },
                { name: "Chemical Research Wing", icon: <Beaker size={16}/> },
                { name: "Robotics Workshop", icon: <CheckCircle2 size={16}/> }
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3 p-3 bg-blue-50/50 rounded-xl border border-blue-100/50 group hover:bg-blue-600 hover:text-white transition-all duration-300">
                  <span className="text-blue-600 group-hover:text-white">{item.icon}</span>
                  <span className="text-sm font-bold text-slate-700 group-hover:text-white">{item.name}</span>
                </div>
              ))}
            </div>

            <button className="bg-blue-600 text-white px-8 py-3.5 rounded-xl font-bold hover:bg-blue-700 transition-all shadow-lg shadow-blue-200">
              Explore Research Wings
            </button>
          </motion.div>

        </div>
      </div>
    </section>
  );
}