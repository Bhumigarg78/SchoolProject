"use client";
import { motion } from "framer-motion";
import { ArrowRight, Play } from "lucide-react";

export default function Hero() {
  // Maine ek solid working link daali hai
  const imageUrl = "https://images.unsplash.com/photo-1541339907198-e08756ebafe3?q=80&w=2070&auto=format&fit=crop";

  return (
    <section id="home" className="relative min-h-screen pt-20 flex items-center bg-[#f8fbff] overflow-hidden">
      
      {/* Background Decorative Shape */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-blue-600/5 rounded-l-[100px] -z-0 hidden lg:block" />

      <div className="container mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center z-10">
        
        {/* Left Side: Content */}
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="inline-flex items-center gap-2 bg-white border border-blue-100 px-4 py-2 rounded-full shadow-sm mb-6">
            <span className="flex h-2 w-2 rounded-full bg-blue-600 animate-ping"></span>
            <span className="text-blue-600 text-sm font-bold tracking-wide uppercase">Admissions Open 2026-27</span>
          </div>

          <h1 className="text-5xl md:text-7xl font-black text-slate-900 leading-[1.1] mb-6 italic">
            Where <span className="text-blue-600">Curiosity</span> <br /> 
            Meets <span className="italic font-serif text-blue-500">Opportunity.</span>
          </h1>

          <p className="text-gray-600 text-lg md:text-xl max-w-lg mb-8 leading-relaxed">
            Hum provide karte hain ek aisa environment jahan technology aur creativity milkar bacho ka future shape karte hain. 
          </p>

          <div className="flex flex-wrap gap-5">
            <a href="#contact" className="bg-blue-600 text-white px-10 py-4 rounded-2xl font-bold shadow-xl shadow-blue-200 flex items-center gap-2 hover:bg-blue-700 transition-all">
              Apply Now <ArrowRight size={20} />
            </a>
            <button className="flex items-center gap-3 font-bold text-slate-800 group">
              <span className="w-12 h-12 flex items-center justify-center bg-white border border-gray-100 rounded-full shadow-md group-hover:bg-blue-50">
                <Play size={18} fill="currentColor" />
              </span>
              Watch Video
            </button>
          </div>
        </motion.div>

        {/* Right Side: Simple Image Tag (No Config Needed) */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          className="relative"
        >
          <div className="relative z-10 w-full h-[400px] md:h-[550px] rounded-[40px] shadow-2xl overflow-hidden border-8 border-white">
             {/* Standard HTML img tag use kiya hai jo config nahi mangta */}
             <img 
    src="https://images.unsplash.com/photo-1546410531-bb4caa6b424d?auto=format&fit=crop&q=80&w=2000" 
    alt="School Campus"
    className="w-full h-full object-cover"
  />
             
             <div className="absolute inset-0 bg-gradient-to-t from-blue-900/30 to-transparent"></div>

             {/* Floating Badge */}
             <motion.div 
               animate={{ y: [0, -15, 0] }}
               transition={{ duration: 4, repeat: Infinity }}
               className="absolute top-10 left-6 bg-white/95 backdrop-blur-md p-4 rounded-2xl shadow-xl border border-white/50"
             >
               <p className="text-[10px] text-gray-500 font-bold uppercase tracking-widest">Global Ranking</p>
               <p className="text-xl font-black text-blue-600">#1 School</p>
             </motion.div>
          </div>

          <div className="absolute -bottom-6 -left-6 w-full h-full border-4 border-dashed border-blue-200 rounded-[40px] -z-10 translate-x-3 translate-y-3"></div>
        </motion.div>
      </div>
    </section>
  );
}