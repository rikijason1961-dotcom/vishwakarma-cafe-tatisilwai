
import React from 'react';
import { Link } from 'react-router-dom';

const About: React.FC = () => {
  const stats = [
    { label: 'Active Since', value: '2014', icon: '📅' },
    { label: 'Successful Cases', value: '12K+', icon: '✅' },
    { label: 'Services in Hub', value: '45+', icon: '⚡' },
    { label: 'Customer Trust', value: '4.9/5', icon: '⭐' },
  ];

  const values = [
    {
      title: 'Digital Integrity',
      desc: 'We handle your Aadhar, PAN, and sensitive documents with military-grade confidentiality.',
      icon: '🛡️',
      color: 'bg-indigo-500'
    },
    {
      title: 'Technical Precision',
      desc: 'Zero-rejection policy. Every form is reviewed by an expert before the final submission.',
      icon: '🎯',
      color: 'bg-emerald-500'
    },
    {
      title: 'Community First',
      desc: 'Born in Tatisilwai, we are dedicated to bridging the digital divide for our local neighbors.',
      icon: '🤝',
      color: 'bg-amber-500'
    }
  ];

  return (
    <div className="space-y-32 pb-32 animate-in fade-in duration-700">
      {/* Hero Section */}
      <section className="relative pt-24 pb-12 px-4">
        <div className="max-w-5xl mx-auto text-center space-y-8">
          <div className="inline-flex items-center gap-3 px-5 py-2 rounded-full glass border border-indigo-600/10 text-[10px] font-black uppercase tracking-[0.3em] text-indigo-600 dark:text-indigo-400">
            <span className="w-2 h-2 bg-indigo-600 rounded-full animate-pulse"></span>
            Established in 2014
          </div>
          <h1 className="text-6xl md:text-8xl font-black tracking-tighter leading-[0.85] text-slate-900 dark:text-white">
            The Digital Heart of <br/>
            <span className="gradient-text">Tatisilwai.</span>
          </h1>
          <p className="text-lg md:text-xl text-slate-500 dark:text-slate-400 max-w-2xl mx-auto font-medium leading-relaxed">
            More than just a cyber café. We are a high-performance technical hub dedicated to professional documentation and hardware excellence.
          </p>
        </div>
      </section>

      {/* Stats Board */}
      <section className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, idx) => (
            <div key={idx} className="glass p-10 rounded-[3rem] border border-black/5 dark:border-white/5 space-y-4 hover:border-indigo-500/30 transition-all group">
              <div className="text-3xl grayscale group-hover:grayscale-0 transition duration-500">{stat.icon}</div>
              <div>
                <p className="text-4xl font-black tracking-tighter">{stat.value}</p>
                <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 mt-1">{stat.label}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Our Mission & Image */}
      <section className="max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
        <div className="relative">
          <div className="aspect-square rounded-[4rem] overflow-hidden border-8 border-white dark:border-slate-800 shadow-2xl rotate-3 hover:rotate-0 transition-transform duration-700">
            <img 
              src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=800&q=80" 
              alt="Tech Lab" 
              className="w-full h-full object-cover"
            />
          </div>
          <div className="absolute -bottom-10 -right-10 w-64 h-64 glass rounded-[3rem] p-8 hidden md:flex flex-col justify-center border-2 border-indigo-600/20 shadow-3xl -rotate-6">
             <p className="text-3xl font-black text-indigo-600">10 Years</p>
             <p className="text-xs font-bold text-slate-500 uppercase tracking-widest leading-tight mt-2">Of uncompromised digital service delivery</p>
          </div>
        </div>

        <div className="space-y-10">
          <div className="space-y-4">
            <h2 className="text-4xl font-black tracking-tight leading-tight">Bridging the Gap Between <br/> <span className="text-indigo-600">People & Technology</span></h2>
            <p className="text-slate-600 dark:text-slate-400 text-lg leading-relaxed font-medium">
              Vishwakarma Computers was founded on a simple premise: Everyone deserves access to seamless digital services without the frustration of complex paperwork.
            </p>
          </div>

          <div className="space-y-6">
            <p className="text-slate-600 dark:text-slate-400 font-medium">
              Over the last decade, we have transformed from a basic internet hub into a specialized documentation center. We handle everything from passport applications and income tax filing to high-end laptop chip-level repairs.
            </p>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {['Government Portal Experts', 'Certified Hardware Techs', 'Instant Print Hub', 'Secure Data Handling'].map((item, i) => (
                <li key={i} className="flex items-center gap-3 text-xs font-black uppercase tracking-widest text-slate-500">
                  <span className="w-5 h-5 bg-emerald-500 rounded-full flex items-center justify-center text-white text-[10px]">✓</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="bg-slate-100 dark:bg-white/5 py-32">
        <div className="max-w-7xl mx-auto px-4 space-y-20">
          <div className="text-center space-y-4">
            <h2 className="text-4xl font-black uppercase tracking-tight">The Hub Philosophy</h2>
            <p className="text-slate-500 font-medium uppercase text-xs tracking-[0.4em]">Why we are Tatisilwai's #1 Choice</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {values.map((v, i) => (
              <div key={i} className="bg-white dark:bg-slate-900 p-12 rounded-[4rem] shadow-sm hover:shadow-2xl transition-all duration-500 border border-black/5 dark:border-white/5 space-y-8">
                <div className={`w-16 h-16 ${v.color} rounded-3xl flex items-center justify-center text-3xl text-white shadow-xl`}>
                  {v.icon}
                </div>
                <div className="space-y-3">
                  <h3 className="text-2xl font-black">{v.title}</h3>
                  <p className="text-slate-500 dark:text-slate-400 leading-relaxed text-sm font-medium">{v.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Founder Message */}
      <section className="max-w-4xl mx-auto px-4 text-center space-y-12">
        <div className="w-24 h-24 bg-indigo-600 rounded-full mx-auto flex items-center justify-center text-3xl shadow-2xl">👨‍💻</div>
        <div className="space-y-6">
          <h2 className="text-3xl font-black">A Message From The Founder</h2>
          <p className="text-xl italic font-medium text-slate-700 dark:text-slate-300 leading-relaxed">
            "We started Vishwakarma Computers not just to provide services, but to build a trust-based relationship with the people of Ranchi. Every application we submit and every laptop we repair is a testament to our commitment to excellence."
          </p>
          <div>
            <p className="font-black text-indigo-600 uppercase tracking-widest">Riki Jason</p>
            <p className="text-[10px] text-slate-400 font-black uppercase tracking-widest mt-1">Chief Hub Architect & Founder</p>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="max-w-7xl mx-auto px-4">
        <div className="bg-indigo-600 rounded-[4rem] p-16 md:p-24 text-center space-y-10 text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 w-full h-full bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.2),transparent)]"></div>
          <h2 className="text-4xl md:text-6xl font-black tracking-tighter leading-none relative z-10">Experience the Professional <br/> Difference Today.</h2>
          <div className="flex flex-col sm:flex-row justify-center gap-6 relative z-10">
             <Link to="/services" className="px-12 py-5 bg-white text-indigo-600 rounded-3xl font-black uppercase tracking-widest text-xs hover:scale-105 transition active:scale-95 shadow-2xl">View Online Services</Link>
             <Link to="/contact" className="px-12 py-5 bg-indigo-500 text-white border border-white/20 rounded-3xl font-black uppercase tracking-widest text-xs hover:bg-indigo-400 transition active:scale-95">Contact Tatisilwai Hub</Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
