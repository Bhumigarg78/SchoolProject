"use client";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Send, Clock, Sparkles } from "lucide-react";

export default function Contact() {
  return (
    <section id="contact" className="py-24 bg-[#fcfdfe] relative overflow-hidden">
      
      {/* Decorative Background Elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-blue-100 rounded-full blur-[100px] opacity-50 -z-10"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-indigo-100 rounded-full blur-[100px] opacity-50 -z-10"></div>

      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row gap-16 items-stretch">
          
          {/* --- Left Side: Contact Info --- */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex-1 space-y-10"
          >
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-50 text-blue-600 rounded-lg text-xs font-bold uppercase tracking-widest mb-6 border border-blue-100">
                <Sparkles size={14} /> Contact Us
              </div>
              <h2 className="text-4xl md:text-6xl font-black text-slate-900 leading-tight italic">
                Let’s Start <br />
                <span className="text-blue-600">A Conversation.</span>
              </h2>
              <p className="text-slate-500 mt-6 text-lg max-w-sm">
                Admission inquiry ho ya koi feedback, hamari team aapki help ke liye hamesha ready hai.
              </p>
            </div>

            <div className="space-y-6">
              {[
                { icon: <Phone />, title: "Call Us Anytime", detail: "+91 98765 43210", color: "text-blue-600", bg: "bg-blue-50" },
                { icon: <Mail />, title: "Email Support", detail: "admissions@school.com", color: "text-indigo-600", bg: "bg-indigo-50" },
                { icon: <MapPin />, title: "Visit Campus", detail: "Sector 12, Arera Colony, Bhopal", color: "text-emerald-600", bg: "bg-emerald-50" },
                { icon: <Clock />, title: "Office Hours", detail: "Mon - Sat: 8:00 AM - 4:00 PM", color: "text-amber-600", bg: "bg-amber-50" }
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-5 group">
                  <div className={`w-14 h-14 ${item.bg} ${item.color} rounded-2xl flex items-center justify-center shadow-sm group-hover:scale-110 transition-transform duration-300`}>
                    {item.icon}
                  </div>
                  <div>
                    <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">{item.title}</p>
                    <p className="text-lg font-bold text-slate-800">{item.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* --- Right Side: Modern Form --- */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex-1"
          >
            <div className="bg-white p-8 md:p-12 rounded-[40px] shadow-2xl shadow-slate-200/60 border border-slate-100 relative overflow-hidden">
              {/* Form Decorative Element */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-blue-600/5 rounded-bl-[100px] -z-0"></div>
              
              <h3 className="text-2xl font-black text-slate-900 mb-8 italic">Send a Message</h3>
              
              <form className="space-y-6 relative z-10">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-black text-slate-400 uppercase ml-1">Full Name</label>
                    <input type="text" placeholder="John Doe" className="w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:ring-2 ring-blue-500/20 focus:bg-white transition-all font-medium" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-black text-slate-400 uppercase ml-1">Email Address</label>
                    <input type="email" placeholder="john@example.com" className="w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:ring-2 ring-blue-500/20 focus:bg-white transition-all font-medium" />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-black text-slate-400 uppercase ml-1">Subject</label>
                  <select className="w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:ring-2 ring-blue-500/20 focus:bg-white transition-all font-medium text-slate-500">
                    <option>Admission Inquiry</option>
                    <option>General Feedback</option>
                    <option>Career Opportunities</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-black text-slate-400 uppercase ml-1">Your Message</label>
                  <textarea placeholder="How can we help you?" className="w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:ring-2 ring-blue-500/20 focus:bg-white transition-all font-medium h-32 resize-none"></textarea>
                </div>

                <motion.button 
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full bg-slate-900 text-white py-5 rounded-2xl font-black text-lg flex items-center justify-center gap-3 shadow-xl shadow-slate-200 hover:bg-blue-600 transition-all duration-300"
                >
                  Submit Inquiry <Send size={20} />
                </motion.button>
              </form>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}