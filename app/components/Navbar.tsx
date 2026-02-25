"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, GraduationCap, LogIn, Sun, Moon } from "lucide-react";

const navLinks = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Services", href: "#services" },
  { name: "Programs", href: "#programs" },
  { name: "Lab", href: "#lab" },
  { name: "Faculties", href: "#faculties" },
  { name: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isDark, setIsDark] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Scroll effect for glassmorphism
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className={`fixed w-full z-[100] transition-all duration-300 ${
      scrolled ? "bg-white/90 backdrop-blur-xl shadow-lg py-3" : "bg-transparent py-5"
    }`}>
      <div className="container mx-auto px-6 flex justify-between items-center">
        
        {/* Logo */}
        <div className="flex items-center gap-2 text-blue-600 font-black text-2xl italic tracking-tighter cursor-pointer">
          <div className="p-1.5 bg-blue-600 rounded-lg shadow-lg shadow-blue-500/30">
            <GraduationCap size={28} className="text-white" />
          </div>
          <span>EduSmart</span>
        </div>

        {/* Desktop Links (Correct Order) */}
        <div className="hidden lg:flex items-center space-x-7">
          <div className="flex space-x-6 font-bold text-slate-700">
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href} 
                className="relative text-sm uppercase tracking-widest hover:text-blue-600 transition-colors group"
              >
                {link.name}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-blue-600 transition-all duration-300 group-hover:w-full"></span>
              </a>
            ))}
          </div>

          {/* Action Buttons */}
          <div className="flex items-center gap-4 pl-6 border-l border-slate-200">
            <button 
              onClick={() => setIsDark(!isDark)}
              className="p-2.5 rounded-full bg-slate-100 text-slate-600 hover:bg-blue-600 hover:text-white transition-all shadow-inner"
            >
              {isDark ? <Sun size={18} /> : <Moon size={18} />}
            </button>
            <button className="flex items-center gap-2 bg-slate-900 text-white px-6 py-2.5 rounded-full font-black text-xs uppercase tracking-widest hover:bg-blue-600 transition-all shadow-xl shadow-slate-200">
              <LogIn size={16} /> Login
            </button>
          </div>
        </div>

        {/* Mobile Controls */}
        <div className="flex items-center gap-4 lg:hidden">
            <button onClick={() => setIsDark(!isDark)} className="p-2 text-slate-600">
              {isDark ? <Sun size={20} /> : <Moon size={20} />}
            </button>
            <button className="text-slate-900 p-1" onClick={() => setIsOpen(!isOpen)}>
              {isOpen ? <X size={30} /> : <Menu size={30} />}
            </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-white border-t border-slate-50 overflow-hidden shadow-2xl"
          >
            <div className="container mx-auto px-6 py-8 flex flex-col space-y-5">
              {navLinks.map((link, i) => (
                <motion.a 
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: i * 0.05 }}
                  key={link.name} 
                  href={link.href} 
                  onClick={() => setIsOpen(false)} 
                  className="text-xl font-black text-slate-800 italic hover:text-blue-600 transition-colors flex justify-between items-center"
                >
                  {link.name}
                  <span className="w-8 h-[1px] bg-slate-100"></span>
                </motion.a>
              ))}
              
              <div className="pt-6 border-t border-slate-100 flex flex-col gap-4">
                 <button className="w-full bg-blue-600 text-white py-4 rounded-2xl font-black text-sm uppercase tracking-[0.2em] flex items-center justify-center gap-2 shadow-lg shadow-blue-200">
                   <LogIn size={18} /> Student Login
                 </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}