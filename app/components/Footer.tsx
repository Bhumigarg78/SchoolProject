import { GraduationCap, MapPin, Phone, Mail, Instagram, Youtube, Facebook } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 pt-20 pb-10">
      <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 border-b border-gray-800 pb-16">
        
        {/* Brand Column */}
        <div className="space-y-6">
          <div className="flex items-center gap-2 text-white font-bold text-2xl italic">
            <GraduationCap size={32} className="text-blue-500" />
            <span>EduSmart</span>
          </div>
          <p className="text-sm leading-relaxed">
            Shaping tomorrow's leaders today. Providing excellence in education since 2001 with modern infrastructure and values.
          </p>
          <div className="flex gap-4">
            <a href="#" className="p-2 bg-gray-800 rounded-lg hover:bg-blue-600 transition"><Instagram size={20}/></a>
            <a href="#" className="p-2 bg-gray-800 rounded-lg hover:bg-red-600 transition"><Youtube size={20}/></a>
            <a href="#" className="p-2 bg-gray-800 rounded-lg hover:bg-blue-700 transition"><Facebook size={20}/></a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-white font-bold mb-6 text-lg">Quick Links</h4>
          <ul className="space-y-4 text-sm">
            <li><a href="#home" className="hover:text-blue-400 transition">Home</a></li>
            <li><a href="#about" className="hover:text-blue-400 transition">About Us</a></li>
            <li><a href="#programs" className="hover:text-blue-400 transition">Academic Programs</a></li>
            <li><a href="#faculties" className="hover:text-blue-400 transition">Our Faculties</a></li>
          </ul>
        </div>

        {/* Useful Info */}
        <div>
          <h4 className="text-white font-bold mb-6 text-lg">Useful Info</h4>
          <ul className="space-y-4 text-sm">
            <li><a href="#" className="hover:text-blue-400 transition">Admissions 2026</a></li>
            <li><a href="#" className="hover:text-blue-400 transition">School Calendar</a></li>
            <li><a href="#" className="hover:text-blue-400 transition">Exam Results</a></li>
            <li><a href="#" className="hover:text-blue-400 transition">Privacy Policy</a></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h4 className="text-white font-bold mb-6 text-lg">Get in Touch</h4>
          <ul className="space-y-4 text-sm">
            <li className="flex gap-3">
              <MapPin size={20} className="text-blue-500 shrink-0" />
              <span>123 Education Lane, Knowledge Park, MP, India</span>
            </li>
            <li className="flex gap-3">
              <Phone size={20} className="text-blue-500 shrink-0" />
              <span>+91 98765 43210</span>
            </li>
            <li className="flex gap-3">
              <Mail size={20} className="text-blue-500 shrink-0" />
              <span>contact@edusmart.com</span>
            </li>
          </ul>
        </div>
      </div>

      {/* Copyright */}
      <div className="container mx-auto px-6 mt-10 text-center text-xs text-gray-500 flex flex-col md:flex-row justify-between items-center gap-4">
        <p>© 2026 EduSmart International School. All rights reserved.</p>
        <p>Designed with ❤️ for Future Leaders</p>
      </div>
    </footer>
  );
}