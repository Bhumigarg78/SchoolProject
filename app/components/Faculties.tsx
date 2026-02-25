"use client";
import { motion } from "framer-motion";
import { Facebook, Twitter, Linkedin, Mail, GraduationCap } from "lucide-react";

const teachers = [
  { 
    name: "Dr. Sarah Johnson", 
    role: "Principal", 
    exp: "15+ Yrs Exp", 
    img: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=800&auto=format&fit=crop" 
  },
  { 
    name: "Mr. Rajesh Kumar", 
    role: "HOD Mathematics", 
    exp: "10+ Yrs Exp", 
    img: "https://images.unsplash.com/photo-1566492031773-4f4e44671857?q=80&w=800&auto=format&fit=crop" 
  },
  { 
    name: "Ms. Priya Sharma", 
    role: "English Mentor", 
    exp: "8+ Yrs Exp", 
    img: "https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=800&auto=format&fit=crop" 
  },
  { 
    name: "Mr. David Smith", 
    role: "Physics Expert", 
    exp: "12+ Yrs Exp", 
    img: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=800&auto=format&fit=crop" 
  },
];

export default function Faculties() {
  return (
    <section id="faculties" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        
        {/* Header Section */}
        <div className="text-center mb-16">
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="flex items-center justify-center gap-2 text-blue-600 font-bold text-sm uppercase tracking-widest mb-4"
          >
            <GraduationCap size={20} /> Our Mentors
          </motion.div>
          <h2 className="text-3xl md:text-5xl font-black text-slate-900 italic mb-4">
            Meet Our <span className="text-blue-600">Expert Faculties</span>
          </h2>
          <p className="text-slate-500 max-w-xl mx-auto text-lg">
            Hamare teachers sirf mentors nahi, balki guides hain jo students ko har kadam par support karte hain.
          </p>
        </div>

        {/* Teachers Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {teachers.map((teacher, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -10 }}
              className="relative group bg-white rounded-[40px] overflow-hidden border border-slate-100 shadow-xl shadow-slate-200/50 hover:shadow-2xl hover:border-blue-100 transition-all duration-500"
            >
              {/* Profile Image Container */}
              <div className="h-72 w-full overflow-hidden relative">
                <img 
                  src={teacher.img} 
                  alt={teacher.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 grayscale-[30%] group-hover:grayscale-0"
                />
                {/* Gradient Overlay on Hover */}
                <div className="absolute inset-0 bg-gradient-to-t from-blue-900/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>

              {/* Info Area */}
              <div className="p-6 text-center relative z-10 bg-white">
                <h3 className="text-xl font-bold text-slate-900 group-hover:text-blue-600 transition-colors">
                  {teacher.name}
                </h3>
                <p className="text-blue-600 font-bold text-sm mb-1">{teacher.role}</p>
                <p className="text-slate-400 text-[10px] font-black uppercase tracking-widest">
                  {teacher.exp}
                </p>
                
                {/* Social Links that appear on Hover */}
                <div className="mt-4 flex justify-center gap-4 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-4 group-hover:translate-y-0">
                  <a href="#" className="w-8 h-8 rounded-full bg-blue-50 flex items-center justify-center text-blue-600 hover:bg-blue-600 hover:text-white transition-all">
                    <Linkedin size={16} />
                  </a>
                  <a href="#" className="w-8 h-8 rounded-full bg-blue-50 flex items-center justify-center text-blue-400 hover:bg-blue-400 hover:text-white transition-all">
                    <Twitter size={16} />
                  </a>
                  <a href="#" className="w-8 h-8 rounded-full bg-blue-50 flex items-center justify-center text-red-500 hover:bg-red-500 hover:text-white transition-all">
                    <Mail size={16} />
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}