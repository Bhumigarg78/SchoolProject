"use client";
import { motion } from "framer-motion";
import { CheckCircle2, Target, Eye } from "lucide-react";

export default function About() {
  // 100% Working Image Link (School Theme)
  const aboutImageUrl = "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?auto=format&fit=crop&q=80&w=2070";

  return (
    <section id="about" className="py-24 bg-gray-50 overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          
          {/* Left Side: Image Section */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="flex-1 relative"
          >
            <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl border-8 border-white h-[400px] md:h-[550px]">
              {/* Standard img tag for better compatibility */}
              <img 
                src={aboutImageUrl} 
                alt="School Library and Learning" 
                className="w-full h-full object-cover"
              />
            </div>
            
            {/* Experience Badge */}
            <div className="absolute -bottom-6 -right-6 md:right-10 bg-yellow-500 text-blue-900 p-6 rounded-2xl shadow-xl z-20">
              <p className="text-4xl font-black italic leading-none">25+</p>
              <p className="text-sm font-bold uppercase tracking-tight leading-tight">Years of <br /> Excellence</p>
            </div>

            {/* Background Decorative Element */}
            <div className="absolute -top-10 -left-10 w-40 h-40 bg-blue-200 rounded-full mix-blend-multiply filter blur-2xl opacity-70 animate-pulse"></div>
          </motion.div>

          {/* Right Side: Content Section */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="flex-1"
          >
            <span className="text-blue-600 font-bold tracking-widest uppercase text-sm mb-4 block">
              About Our Institution
            </span>
            <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-6 leading-tight italic">
              Legacy of <span className="text-blue-600">Knowledge</span> & Character
            </h2>
            <p className="text-gray-600 text-lg mb-8 leading-relaxed">
              Founded in 2001, hamara school sirf academic marks par nahi, balki student ki overall personality par focus karta hai. Hum modern technology aur traditional values ka ek perfect balance provide karte hain.
            </p>

            {/* Mission & Vision Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
              <div className="flex gap-4 p-4 bg-white rounded-xl shadow-sm border-l-4 border-blue-600 hover:shadow-md transition-shadow">
                <Target className="text-blue-600 shrink-0" />
                <div>
                  <h4 className="font-bold text-gray-800">Our Mission</h4>
                  <p className="text-sm text-gray-500">Global leaders taiyar karna through quality education.</p>
                </div>
              </div>
              <div className="flex gap-4 p-4 bg-white rounded-xl shadow-sm border-l-4 border-emerald-500 hover:shadow-md transition-shadow">
                <Eye className="text-emerald-500 shrink-0" />
                <div>
                  <h4 className="font-bold text-gray-800">Our Vision</h4>
                  <p className="text-sm text-gray-500">Ek aisa environment dena jahan innovation ko pankh milein.</p>
                </div>
              </div>
            </div>

            {/* Key Features List */}
            <ul className="space-y-4 mb-10">
              {["Global Standard Curriculum", "Focus on Co-curricular Activities", "Safe & Inclusive Environment"].map((item, i) => (
                <li key={i} className="flex items-center gap-3 text-gray-700 font-medium">
                  <CheckCircle2 className="text-blue-600 w-5 h-5" />
                  {item}
                </li>
              ))}
            </ul>

            <button className="px-8 py-4 bg-gray-900 text-white rounded-xl font-bold hover:bg-blue-700 transition-all shadow-lg hover:-translate-y-1 transform">
              Read More History
            </button>
          </motion.div>

        </div>
      </div>
    </section>
  );
}