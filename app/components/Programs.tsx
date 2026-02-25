"use client";
import { motion } from "framer-motion";
import { BookOpen, Award, FlaskConical, Laptop, ArrowUpRight, GraduationCap } from "lucide-react";

const programs = [
  {
    title: "Primary Education",
    age: "5-10 Years",
    desc: "Foundational literacy and creative thinking through playful learning environment.",
    icon: <BookOpen className="w-8 h-8" />,
    gradient: "from-blue-600 to-indigo-700",
    shadow: "shadow-blue-200",
    glow: "group-hover:shadow-blue-500/40"
  },
  {
    title: "Secondary School",
    age: "11-15 Years",
    desc: "Rigorous curriculum designed for higher challenges and specialization.",
    icon: <FlaskConical className="w-8 h-8" />,
    gradient: "from-violet-600 to-purple-800",
    shadow: "shadow-purple-200",
    glow: "group-hover:shadow-purple-500/40"
  },
  {
    title: "Higher Secondary",
    age: "16-18 Years",
    desc: "Expert career counseling in Science, Commerce, and Arts streams.",
    icon: <Award className="w-8 h-8" />,
    gradient: "from-rose-500 to-pink-700",
    shadow: "shadow-rose-200",
    glow: "group-hover:shadow-rose-500/40"
  },
  {
    title: "Skill Lab",
    age: "Open for All",
    desc: "Professional training in Coding, Robotics, Music, and Sports.",
    icon: <Laptop className="w-8 h-8" />,
    gradient: "from-emerald-500 to-teal-700",
    shadow: "shadow-emerald-200",
    glow: "group-hover:shadow-emerald-500/40"
  },
];

export default function Programs() {
  return (
    // 'py-24' ko badal kar 'pt-10 pb-20' kiya hai upar se height kam karne ke liye
    <section id="programs" className="pt-10 pb-20 bg-white relative overflow-hidden">
      <div className="container mx-auto px-6">
        
        {/* Header Section - 'mb-20' ko 'mb-12' kiya hai gap kam karne ke liye */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            className="inline-flex items-center gap-2 px-4 py-2 bg-blue-50 text-blue-700 rounded-full text-xs font-bold uppercase tracking-widest mb-4 border border-blue-100"
          >
            <GraduationCap size={16} /> Academic Excellence
          </motion.div>
          <h2 className="text-3xl md:text-5xl font-black text-slate-900 leading-tight italic">
            Pick Your <span className="text-blue-600 underline decoration-blue-100">Bright</span> Path.
          </h2>
        </div>

        {/* Colorful Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {programs.map((program, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -15, rotateZ: index % 2 === 0 ? 1 : -1 }}
              className="group relative h-full"
            >
              {/* Main Card with Solid Gradient */}
              <div className={`h-full p-10 rounded-[45px] bg-gradient-to-br ${program.gradient} text-white shadow-2xl ${program.shadow} ${program.glow} transition-all duration-500 relative overflow-hidden`}>
                
                {/* Glassy Icon Box */}
                <div className="w-16 h-16 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center mb-8 border border-white/30 group-hover:scale-110 group-hover:rotate-12 transition-all duration-500 shadow-lg">
                  {program.icon}
                </div>

                <span className="text-[10px] font-black uppercase tracking-[0.2em] text-white/70 block mb-2">
                  {program.age}
                </span>

                <h3 className="text-2xl font-black mb-4 italic tracking-tight">
                  {program.title}
                </h3>

                <p className="text-white/80 leading-relaxed mb-10 font-medium">
                  {program.desc}
                </p>

                {/* White Action Button */}
                <button className="flex items-center gap-3 text-xs font-black uppercase tracking-widest bg-white text-slate-900 px-6 py-3 rounded-2xl hover:bg-slate-100 transition-colors shadow-xl">
                  Enroll <ArrowUpRight size={14} />
                </button>

                {/* Abstract Design inside Card */}
                <div className="absolute -top-10 -right-10 w-32 h-32 bg-white/10 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-700" />
              </div>

              {/* Decorative Blur behind card */}
              <div className={`absolute -inset-2 bg-gradient-to-br ${program.gradient} rounded-[50px] opacity-0 group-hover:opacity-20 blur-xl transition-opacity duration-500 -z-10`} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}