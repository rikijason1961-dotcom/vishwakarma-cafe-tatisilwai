
import React, { useState, useContext, useEffect } from 'react';
import { AuthContext } from '../App';

const Contact: React.FC = () => {
  const { user } = useContext(AuthContext);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  useEffect(() => {
    if (user) {
      setFormData(prev => ({
        ...prev,
        name: user.name || '',
        email: user.email || ''
      }));
    }
  }, [user]);

  const handleWhatsAppSend = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.name || !formData.message) {
      alert("Please enter at least your name and a message.");
      return;
    }

    const phoneNumber = "917491021576"; 
    
    // Background info gathering - doesn't show in the form fields
    let profileDetails = '';
    if (user) {
      profileDetails = `\n\n*Profile Metadata:*\n` +
                       `*Phone:* ${user.phone || 'Not provided'}\n` +
                       `*Address:* ${user.address || 'Not provided'}`;
    }

    const encodedMessage = encodeURIComponent(
      `*New Inquiry via Website*\n\n` +
      `*Name:* ${formData.name}\n` +
      `*Email:* ${formData.email || 'Not provided'}\n` +
      `*Subject:* ${formData.subject || 'General Inquiry'}\n\n` +
      `*Message:* ${formData.message}` +
      profileDetails
    );

    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;
    window.open(whatsappUrl, '_blank');
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-12 space-y-12">
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-bold">Get In <span className="gradient-text">Touch</span></h1>
        <p className="text-slate-600 dark:text-slate-400">Your profile details will be shared automatically for faster support.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="glass p-8 rounded-[3rem] space-y-8 border border-black/5 dark:border-white/10 shadow-lg">
          <div className="space-y-2">
            <h3 className="text-2xl font-bold">Compose Message</h3>
            <p className="text-xs text-slate-500 font-bold uppercase tracking-widest">Connect with our Tatisilwai HQ</p>
          </div>
          
          <form className="space-y-6" onSubmit={handleWhatsAppSend}>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="space-y-1">
                <label className="text-[10px] font-black uppercase text-slate-400 ml-1">Display Name</label>
                <input 
                  required
                  type="text" 
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full px-5 py-3.5 bg-white dark:bg-white/5 border border-black/10 dark:border-white/10 rounded-2xl focus:border-indigo-500 focus:outline-none transition font-bold"
                />
              </div>
              <div className="space-y-1">
                <label className="text-[10px] font-black uppercase text-slate-400 ml-1">Email (Optional)</label>
                <input 
                  type="email" 
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full px-5 py-3.5 bg-white dark:bg-white/5 border border-black/10 dark:border-white/10 rounded-2xl focus:border-indigo-500 focus:outline-none transition font-bold"
                />
              </div>
            </div>
            
            <div className="space-y-1">
              <label className="text-[10px] font-black uppercase text-slate-400 ml-1">Subject</label>
              <input 
                type="text" 
                name="subject"
                placeholder="What is this about?"
                value={formData.subject}
                onChange={handleChange}
                className="w-full px-5 py-3.5 bg-white dark:bg-white/5 border border-black/10 dark:border-white/10 rounded-2xl focus:border-indigo-500 focus:outline-none transition font-bold"
              />
            </div>

            <div className="space-y-1">
              <label className="text-[10px] font-black uppercase text-slate-400 ml-1">Message</label>
              <textarea 
                required
                rows={6} 
                name="message"
                placeholder="Tell us what you need..." 
                value={formData.message}
                onChange={handleChange}
                className="w-full px-5 py-3.5 bg-white dark:bg-white/5 border border-black/10 dark:border-white/10 rounded-2xl focus:border-indigo-500 focus:outline-none transition font-bold"
              ></textarea>
            </div>
            
            <button 
              type="submit"
              className="w-full py-5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-3xl font-black uppercase tracking-widest text-xs transition shadow-2xl shadow-emerald-600/30 flex items-center justify-center gap-3"
            >
              Send Secure via WhatsApp
            </button>
          </form>
        </div>

        <div className="space-y-6">
          <div className="glass p-8 rounded-[2.5rem] space-y-6 border border-black/5 dark:border-white/10">
             <div className="flex items-center gap-6">
                <div className="w-12 h-12 bg-indigo-600/10 dark:bg-indigo-600/20 text-indigo-600 dark:text-indigo-400 rounded-xl flex items-center justify-center text-xl">📍</div>
                <div>
                  <h4 className="font-bold">Main Center</h4>
                  <p className="text-sm text-slate-600 dark:text-slate-400">Tatisilwai Chowk, Ranchi, JH</p>
                </div>
              </div>
              <div className="flex items-center gap-6">
                <div className="w-12 h-12 bg-emerald-600/10 dark:bg-emerald-600/20 text-emerald-600 dark:text-emerald-400 rounded-xl flex items-center justify-center text-xl">📞</div>
                <div>
                  <h4 className="font-bold">Contact No.</h4>
                  <p className="text-sm text-slate-600 dark:text-slate-400">7491021576</p>
                </div>
              </div>
          </div>

          <div className="h-80 rounded-[3rem] overflow-hidden glass border border-black/5 dark:border-white/10 grayscale hover:grayscale-0 transition duration-500">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14652.893112108873!2d85.42232335!3d23.3439401!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39f4e2424075b9f7%3A0x63d04736f1c79a93!2sTatisilwai%2C%20Jharkhand%20835103!5e0!3m2!1sen!2sin!4v1710000000000!5m2!1sen!2sin" 
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen 
              loading="lazy"
              title="Vishwakarma Computers Map"
            ></iframe>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
