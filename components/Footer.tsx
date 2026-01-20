
import React from 'react';
import { Link } from 'react-router-dom';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-100 dark:bg-slate-900 border-t border-black/5 dark:border-white/5 py-16 px-4 transition-colors duration-300">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
        <div className="space-y-6">
          <div className="flex items-center space-x-3">
            {/* Removed image and kept text branding */}
            <span className="font-bold text-lg">Vishwakarma Computer</span>
          </div>
          <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed font-medium">
            Your trusted partner for all digital, government, and hardware solutions in Tatisilwai. Serving the community since 2014.
          </p>
        </div>

        <div>
          <h4 className="font-bold text-xs uppercase tracking-[0.2em] mb-6 text-indigo-600 dark:text-indigo-400">Quick Links</h4>
          <ul className="space-y-3 text-sm text-slate-600 dark:text-slate-400">
            <li><Link to="/" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition font-bold">Home</Link></li>
            <li><Link to="/services" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition font-bold">Online Services</Link></li>
            <li><Link to="/hardware" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition font-bold">Hardware & Repair</Link></li>
            <li><Link to="/contact" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition font-bold">Contact</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-bold text-xs uppercase tracking-[0.2em] mb-6 text-indigo-600 dark:text-indigo-400">Hardware & Sales</h4>
          <ul className="space-y-3 text-sm text-slate-600 dark:text-slate-400">
            <li><Link to="/hardware" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition font-bold">Laptop Repairing</Link></li>
            <li><Link to="/hardware" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition font-bold">Printer Servicing</Link></li>
            <li><Link to="/hardware" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition font-bold">Used Laptops</Link></li>
            <li><Link to="/hardware" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition font-bold">Printer Spare Parts</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-bold text-xs uppercase tracking-[0.2em] mb-6 text-indigo-600 dark:text-indigo-400">Contact Us</h4>
          <ul className="space-y-4 text-sm text-slate-600 dark:text-slate-400">
            <li className="flex items-start gap-3">
              <span className="text-indigo-500">📍</span>
              <span className="font-bold text-slate-700 dark:text-slate-300 text-xs leading-relaxed">Tatisilwai Chowk Near BEED Banglo, Ranchi, JH-835103</span>
            </li>
            <li className="flex items-center gap-3">
              <span className="text-indigo-500">📞</span>
              <span className="font-bold text-slate-700 dark:text-slate-300 text-xs">7491021576</span>
            </li>
            <li className="flex items-center gap-3">
              <span className="text-indigo-500">⏰</span>
              <span className="font-bold text-slate-700 dark:text-slate-300 text-xs">Mon - Sat: 9 AM - 8 PM</span>
            </li>
          </ul>
        </div>
      </div>
      <div className="max-w-7xl mx-auto mt-16 pt-8 border-t border-black/5 dark:border-white/5 text-center">
        <p className="text-[10px] font-black uppercase tracking-[0.4em] text-slate-400">
          © {new Date().getFullYear()} VISHWAKARMA COMPUTER | ALL RIGHTS RESERVED
        </p>
      </div>
    </footer>
  );
};

export default Footer;
