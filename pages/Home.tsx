
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getStoredServices, onDatabaseUpdate } from '../services/db';
import { Service } from '../types';

const Home: React.FC = () => {
  const [featuredServices, setFeaturedServices] = useState<Service[]>([]);

  const loadFeatured = () => {
    const allServices = getStoredServices();
    setFeaturedServices(allServices.filter(s => s.isActive).slice(0, 4));
  };

  useEffect(() => {
    loadFeatured();
    const unsubscribe = onDatabaseUpdate(loadFeatured);
    return () => unsubscribe();
  }, []);

  return (
    <div className="space-y-24 pb-20 animate-in fade-in duration-500">
      {/* Hero Section - Static Background (Fixed Blinking) */}
      <section className="relative pt-20 pb-32 px-4 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full -z-10 opacity-10 dark:opacity-20 pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-indigo-600 rounded-full blur-[120px]"></div>
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-fuchsia-600 rounded-full blur-[120px]"></div>
        </div>

        <div className="max-w-5xl mx-auto text-center space-y-10">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-indigo-600/5 dark:bg-white/5 border border-indigo-600/10 dark:border-white/10 text-indigo-600 dark:text-indigo-400 text-[10px] font-black uppercase tracking-widest">
            <span className="w-2 h-2 bg-indigo-600 rounded-full"></span>
            Tatisilwai's Premier Digital Hub
          </div>
          <h1 className="text-5xl md:text-8xl font-black tracking-tighter leading-[0.9] text-slate-900 dark:text-white">
            Simplify Your <span className="gradient-text">Digital Journey</span>
          </h1>
          <p className="text-lg md:text-xl text-slate-500 dark:text-slate-400 max-w-2xl mx-auto leading-relaxed font-medium">
            Professional government documentation and high-performance hardware solutions. Fast, reliable, and expert-handled.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <Link to="/services" className="w-full sm:w-auto px-10 py-5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-[2rem] font-black uppercase tracking-widest text-xs transition shadow-2xl shadow-indigo-600/30">
              Explore Services
            </Link>
            <Link to="/hardware" className="w-full sm:w-auto px-10 py-5 glass hover:bg-black/5 dark:hover:bg-white/10 rounded-[2rem] font-black uppercase tracking-widest text-xs transition border border-black/5">
              Hardware Store
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Services */}
      <section className="max-w-7xl mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-4">
          <div className="space-y-2">
            <h2 className="text-4xl font-black tracking-tight">Popular <span className="text-indigo-600">Requests</span></h2>
            <p className="text-slate-500 font-medium">Our most frequently requested digital services.</p>
          </div>
          <Link to="/services" className="text-[10px] font-black uppercase tracking-widest bg-indigo-600/10 text-indigo-600 px-6 py-3 rounded-2xl hover:bg-indigo-600 hover:text-white transition">Browse All ➔</Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {featuredServices.map(service => (
            <div key={service.id} className="glass p-8 rounded-[2.5rem] border border-black/5 dark:border-white/10 hover:border-indigo-500/50 transition-all duration-500 group relative overflow-hidden">
              <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
                 <span className="text-8xl">{service.icon}</span>
              </div>
              <div className="text-5xl mb-6 group-hover:scale-110 transition-transform duration-500 inline-block relative z-10">{service.icon}</div>
              <h3 className="text-xl font-black mb-2 relative z-10">{service.name}</h3>
              <p className="text-slate-500 dark:text-slate-400 text-xs mb-6 line-clamp-2 leading-relaxed font-medium relative z-10">{service.description}</p>
              <div className="flex items-center justify-between mt-auto pt-4 border-t border-black/5 relative z-10">
                <span className="font-black text-indigo-600 dark:text-indigo-400 text-xl">₹{service.price}</span>
                <Link 
                  to={`/service/${service.id}`}
                  className="px-5 py-2.5 text-[9px] font-black uppercase tracking-widest bg-white dark:bg-white/5 border border-black/5 rounded-xl hover:bg-indigo-600 hover:text-white transition duration-300"
                >
                  Detail
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Trust & Quality Section */}
      <section className="max-w-7xl mx-auto px-4 py-24 bg-indigo-600 rounded-[4rem] text-white shadow-3xl shadow-indigo-600/20 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full opacity-10">
           <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
              <path d="M0,100 C30,80 70,80 100,100 L100,0 L0,0 Z" fill="white" />
           </svg>
        </div>
        
        <div className="relative z-10 text-center mb-20 space-y-4">
          <h2 className="text-4xl md:text-5xl font-black tracking-tight">The Vishwakarma Standard</h2>
          <p className="text-white/70 max-w-xl mx-auto font-medium">Why thousands of locals choose our hub for their tech needs.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-16 max-w-6xl mx-auto relative z-10">
          <div className="space-y-6">
            <div className="w-16 h-16 bg-white/20 backdrop-blur-md rounded-2xl flex items-center justify-center text-3xl">🛡️</div>
            <h4 className="text-2xl font-black">Data Privacy</h4>
            <p className="text-white/70 text-sm leading-relaxed font-medium">Your sensitive documents and PAN/Passport data are handled with military-grade confidentiality.</p>
          </div>
          <div className="space-y-6">
            <div className="w-16 h-16 bg-white/20 backdrop-blur-md rounded-2xl flex items-center justify-center text-3xl">⚡</div>
            <h4 className="text-2xl font-black">Swift Delivery</h4>
            <p className="text-white/70 text-sm leading-relaxed font-medium">Most online applications are processed within 24 hours. No long queues, no unnecessary delays.</p>
          </div>
          <div className="space-y-6">
            <div className="w-16 h-16 bg-white/20 backdrop-blur-md rounded-2xl flex items-center justify-center text-3xl">💎</div>
            <h4 className="text-2xl font-black">Expert Quality</h4>
            <p className="text-white/70 text-sm leading-relaxed font-medium">Zero-rejection policy. We review every form manually before submission to ensure success.</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
