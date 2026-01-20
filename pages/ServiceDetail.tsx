
import React, { useState, useEffect, useContext } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getStoredServices } from '../services/db';
import { Service } from '../types';
import { AuthContext } from '../App';

const ServiceDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { user } = useContext(AuthContext);
  const [service, setService] = useState<Service | null>(null);

  useEffect(() => {
    const allServices = getStoredServices();
    const found = allServices.find(s => s.id === id);
    if (found) setService(found);
  }, [id]);

  const handleWhatsAppInquiry = () => {
    if (!service) return;
    const adminPhone = "917491021576";
    
    let userInfo = '';
    if (user) {
      userInfo = `\n\n*Customer Details:*\n` +
                 `*Name:* ${user.name}\n` +
                 `*Phone:* ${user.phone || 'Not set in profile'}\n` +
                 `*Address:* ${user.address || 'Not set in profile'}`;
    }

    const message = encodeURIComponent(
      `Hello Vishwakarma Computers, I am looking for information about the service: *${service.name}*.\n` +
      `Category: ${service.category}\n` +
      `Price: ₹${service.price}` +
      userInfo
    );
    window.open(`https://wa.me/${adminPhone}?text=${message}`, '_blank');
  };

  if (!service) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-32 text-center">
        <h1 className="text-3xl font-bold mb-4">Service Not Found</h1>
        <Link to="/services" className="text-indigo-600 dark:text-indigo-400 hover:underline font-bold">Return to services</Link>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-4 py-12">
      <div className="glass rounded-[3rem] overflow-hidden border border-black/5 dark:border-white/10 shadow-2xl">
        {/* Visual Header */}
        {service.imageUrl && (
          <div className="h-64 md:h-80 w-full overflow-hidden relative">
            <img src={service.imageUrl} alt={service.name} className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent"></div>
            <div className="absolute bottom-10 left-10 text-white">
               <span className="text-[10px] font-black uppercase tracking-[0.3em] bg-indigo-600 px-4 py-1.5 rounded-full shadow-xl">
                 {service.category}
               </span>
               <h1 className="text-4xl md:text-5xl font-black mt-4 tracking-tighter">{service.name}</h1>
            </div>
          </div>
        )}

        <div className="p-8 md:p-12 space-y-12">
          {!service.imageUrl && (
            <div className="flex flex-col md:flex-row gap-8 items-start md:items-center justify-between border-b border-black/5 dark:border-white/5 pb-8">
              <div className="flex items-center gap-6">
                <div className="text-6xl p-6 bg-black/5 dark:bg-white/5 rounded-3xl">{service.icon}</div>
                <div>
                  <span className="text-xs uppercase tracking-widest text-indigo-600 dark:text-indigo-400 font-bold">{service.category}</span>
                  <h1 className="text-4xl font-black mt-1 tracking-tight">{service.name}</h1>
                </div>
              </div>
              <div className="text-right">
                <div className="text-4xl font-black">₹{service.price}</div>
                <p className="text-slate-500 text-xs font-bold uppercase tracking-widest">Per {service.unit}</p>
              </div>
            </div>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2 space-y-10">
              <section className="space-y-4">
                <h3 className="text-xl font-black uppercase tracking-tight">Technical Overview</h3>
                <p className="text-slate-600 dark:text-slate-400 leading-relaxed font-medium">{service.longDescription}</p>
              </section>

              {service.process && service.process.length > 0 && (
                <section className="space-y-6">
                  <h3 className="text-xl font-black uppercase tracking-tight">Workflow & Delivery</h3>
                  <div className="space-y-3">
                    {service.process.map((step, idx) => (
                      <div key={idx} className="flex items-center gap-4 p-4 rounded-2xl bg-slate-50 dark:bg-white/5 border border-slate-100 dark:border-white/5">
                        <div className="w-7 h-7 rounded-lg bg-indigo-600 text-white flex items-center justify-center font-black text-[10px]">
                          {idx + 1}
                        </div>
                        <span className="text-sm font-bold text-slate-700 dark:text-slate-300">{step}</span>
                      </div>
                    ))}
                  </div>
                </section>
              )}
            </div>

            <div className="space-y-8">
              <section className="glass p-8 rounded-[2.5rem] space-y-6 border border-black/5 dark:border-white/10 shadow-xl">
                <div>
                  <h3 className="text-lg font-black mb-1">Secure Execution</h3>
                  <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">Processing Time: {service.timeRequired}</p>
                </div>
                <div className="space-y-3">
                   <Link 
                    to={`/booking?serviceId=${service.id}`}
                    className="block w-full text-center py-4 bg-indigo-600 hover:bg-indigo-700 text-white rounded-2xl font-black uppercase tracking-widest text-[10px] transition shadow-2xl shadow-indigo-600/30"
                  >
                    Establish Booking
                  </Link>
                  <button 
                    onClick={handleWhatsAppInquiry}
                    className="w-full py-4 bg-emerald-600 hover:bg-emerald-700 text-white rounded-2xl font-black uppercase tracking-widest text-[10px] transition flex items-center justify-center gap-2"
                  >
                    💬 Quick Inquiry
                  </button>
                </div>
              </section>

              {service.documents && service.documents.length > 0 && (
                <section className="bg-slate-50 dark:bg-white/5 p-8 rounded-[2.5rem] space-y-5 border border-slate-100 dark:border-white/5">
                  <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">Prerequisites</h3>
                  <ul className="space-y-3">
                    {service.documents.map((doc, idx) => (
                      <li key={idx} className="flex items-start gap-3 text-[11px] font-bold text-slate-600 dark:text-slate-400 leading-tight">
                        <span className="text-emerald-500 mt-0.5">✓</span>
                        {doc}
                      </li>
                    ))}
                  </ul>
                </section>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ServiceDetail;
