
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getStoredServices, onDatabaseUpdate } from '../services/db';
import { Service, ServiceCategory } from '../types';

const Services: React.FC = () => {
  const [services, setServices] = useState<Service[]>([]);
  const [activeCategory, setActiveCategory] = useState<ServiceCategory | 'All'>('All');
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    const loadServices = () => setServices(getStoredServices());
    
    // Initial load
    loadServices();

    // Enhanced real-time listener (works across tabs)
    const unsubscribe = onDatabaseUpdate(loadServices);
    return () => unsubscribe();
  }, []);

  const categories = ['All', ...Object.values(ServiceCategory)];

  const filteredServices = services.filter(service => {
    const matchesCategory = activeCategory === 'All' || service.category === activeCategory;
    const matchesSearch = service.name.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 py-12 space-y-12 animate-in fade-in duration-500">
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-black">Our <span className="gradient-text">Hub Services</span></h1>
        <p className="text-slate-600 dark:text-slate-400 max-w-xl mx-auto font-medium text-sm">Transparent pricing. Professional delivery. Instantly updated from our Tatisilwai HQ.</p>
      </div>

      <div className="flex flex-col md:flex-row gap-6 items-center justify-between sticky top-20 z-40 bg-slate-50/80 dark:bg-slate-950/80 backdrop-blur-xl p-4 rounded-3xl border border-black/5 dark:border-white/5">
        <div className="flex flex-wrap justify-center gap-2">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat as any)}
              className={`px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${
                activeCategory === cat 
                ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/20' 
                : 'bg-black/5 dark:bg-white/5 text-slate-500 dark:text-slate-400 hover:bg-black/10 dark:hover:bg-white/10'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
        
        <div className="w-full md:w-72">
          <input 
            type="text" 
            placeholder="Search services..." 
            className="w-full px-6 py-3 bg-white dark:bg-white/5 border border-black/10 dark:border-white/10 rounded-2xl focus:border-indigo-500 focus:outline-none transition text-sm font-bold shadow-sm"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
        {filteredServices.length > 0 ? (
          filteredServices.map(service => (
            <div key={service.id} className="glass group rounded-[2.5rem] overflow-hidden flex flex-col border border-black/5 dark:border-white/10 hover:border-indigo-500/50 transition duration-300 hover:shadow-2xl hover:shadow-indigo-600/5">
              {/* Service Visual */}
              <div className="h-40 overflow-hidden relative">
                {service.imageUrl ? (
                  <img src={service.imageUrl} alt={service.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                ) : (
                  <div className="w-full h-full bg-slate-100 dark:bg-white/5 flex items-center justify-center text-5xl">
                    {service.icon}
                  </div>
                )}
                <div className="absolute top-4 right-4 text-[8px] font-black uppercase tracking-[0.2em] px-3 py-1 bg-indigo-600/10 backdrop-blur-md text-indigo-600 rounded-lg">
                  {service.category}
                </div>
              </div>

              <div className="p-8 space-y-6">
                <div>
                  <h3 className="text-lg font-black group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition leading-tight">{service.name}</h3>
                  <p className="text-slate-500 dark:text-slate-400 text-[11px] mt-2 line-clamp-2 leading-relaxed font-medium">{service.description}</p>
                </div>
                <div className="pt-2">
                  <span className="text-2xl font-black text-slate-900 dark:text-white">₹{service.price}</span>
                  <span className="text-slate-400 text-[9px] font-black uppercase ml-1">/ {service.unit}</span>
                </div>
              </div>
              <div className="mt-auto p-4 flex gap-2 bg-slate-50/50 dark:bg-white/5 border-t border-black/5 dark:border-white/5">
                <Link 
                  to={`/service/${service.id}`}
                  className="flex-1 text-center py-3 text-[9px] font-black uppercase tracking-widest rounded-xl glass hover:bg-black/5 dark:hover:bg-white/10 transition border border-black/5 dark:border-white/10"
                >
                  Details
                </Link>
                <Link 
                  to={`/booking?serviceId=${service.id}`}
                  className="flex-1 text-center py-3 text-[9px] font-black uppercase tracking-widest rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white transition shadow-lg shadow-indigo-600/20"
                >
                  Book
                </Link>
              </div>
            </div>
          ))
        ) : (
          <div className="col-span-full py-32 text-center">
            <div className="text-5xl mb-6 grayscale opacity-20">🔎</div>
            <h3 className="text-lg font-bold">No Services Found</h3>
            <p className="text-slate-500 text-sm mt-2">Try adjusting your filters or search keywords.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Services;
