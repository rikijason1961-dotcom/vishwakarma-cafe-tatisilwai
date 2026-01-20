
import React, { useState, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { getStoredServices, getCurrentUser, saveBooking } from '../services/db';
import { sendBookingNotification } from '../services/notifications';
import { Service } from '../types';

const Booking: React.FC = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const serviceId = searchParams.get('serviceId');
  const user = getCurrentUser();
  
  const [services, setServices] = useState<Service[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    serviceId: serviceId || '',
    date: '',
    time: '',
    details: '',
    quantity: 1
  });

  useEffect(() => {
    setServices(getStoredServices());
  }, []);

  const selectedService = services.find(s => s.id === formData.serviceId);
  const totalAmount = selectedService ? selectedService.price * formData.quantity : 0;

  useEffect(() => {
    if (!user) {
      navigate('/login?redirect=booking');
    }
  }, [user, navigate]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !selectedService || isSubmitting) return;

    setIsSubmitting(true);

    const newBooking = {
      id: Math.random().toString(36).substr(2, 9),
      userId: user.id,
      serviceId: selectedService.id,
      serviceName: selectedService.name,
      amount: totalAmount,
      status: 'Pending' as const,
      date: formData.date,
      time: formData.time,
      details: formData.details,
      createdAt: new Date().toISOString()
    };

    saveBooking(newBooking);

    // Trigger AI notification in the background
    await sendBookingNotification(newBooking, user, 'Confirmation');

    alert('Booking confirmed! An AI-generated confirmation email has been dispatched to your inbox.');
    navigate('/dashboard');
    setIsSubmitting(false);
  };

  return (
    <div className="max-w-2xl mx-auto px-4 py-12">
      <div className="glass p-8 md:p-12 rounded-[3rem] border border-black/5 dark:border-white/10 space-y-8">
        <div className="text-center space-y-2">
          <h1 className="text-3xl font-bold">Online Booking</h1>
          <p className="text-slate-600 dark:text-slate-400">Secure your slot and receive instant email confirmation</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <label className="text-sm font-bold text-slate-600 dark:text-slate-300">Select Service</label>
            <select 
              required
              disabled={isSubmitting}
              className="w-full px-5 py-3 bg-white dark:bg-white/5 border border-black/10 dark:border-white/10 rounded-2xl focus:border-indigo-500 focus:outline-none transition appearance-none text-slate-900 dark:text-white"
              value={formData.serviceId}
              onChange={(e) => setFormData({...formData, serviceId: e.target.value})}
            >
              <option value="" className="bg-white dark:bg-slate-900">Choose a service...</option>
              {services.map(s => (
                <option key={s.id} value={s.id} className="bg-white dark:bg-slate-900">{s.name} (₹{s.price})</option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-600 dark:text-slate-300">Preferred Date</label>
              <input 
                required
                disabled={isSubmitting}
                type="date" 
                className="w-full px-5 py-3 bg-white dark:bg-white/5 border border-black/10 dark:border-white/10 rounded-2xl focus:border-indigo-500 focus:outline-none transition text-slate-900 dark:text-white"
                value={formData.date}
                onChange={(e) => setFormData({...formData, date: e.target.value})}
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-600 dark:text-slate-300">Preferred Time</label>
              <input 
                required
                disabled={isSubmitting}
                type="time" 
                className="w-full px-5 py-3 bg-white dark:bg-white/5 border border-black/10 dark:border-white/10 rounded-2xl focus:border-indigo-500 focus:outline-none transition text-slate-900 dark:text-white"
                value={formData.time}
                onChange={(e) => setFormData({...formData, time: e.target.value})}
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-bold text-slate-600 dark:text-slate-300">Quantity / Units</label>
            <input 
              type="number" 
              min="1"
              disabled={isSubmitting}
              className="w-full px-5 py-3 bg-white dark:bg-white/5 border border-black/10 dark:border-white/10 rounded-2xl focus:border-indigo-500 focus:outline-none transition text-slate-900 dark:text-white"
              value={formData.quantity}
              onChange={(e) => setFormData({...formData, quantity: parseInt(e.target.value) || 1})}
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-bold text-slate-600 dark:text-slate-300">Additional Details / Documents Needed</label>
            <textarea 
              rows={4}
              disabled={isSubmitting}
              placeholder="E.g. Mention Aadhar number, or specific requirements..."
              className="w-full px-5 py-3 bg-white dark:bg-white/5 border border-black/10 dark:border-white/10 rounded-2xl focus:border-indigo-500 focus:outline-none transition text-slate-900 dark:text-white"
              value={formData.details}
              onChange={(e) => setFormData({...formData, details: e.target.value})}
            ></textarea>
          </div>

          <div className="p-6 bg-indigo-600/5 dark:bg-indigo-600/10 rounded-3xl border border-indigo-600/10 dark:border-indigo-500/20 space-y-2">
            <div className="flex justify-between items-center text-slate-500 font-medium">
              <span>Service Fee</span>
              <span>₹{selectedService?.price || 0} x {formData.quantity}</span>
            </div>
            <div className="flex justify-between items-center text-xl font-black">
              <span>Total Payable</span>
              <span className="text-indigo-600 dark:text-indigo-400">₹{totalAmount}</span>
            </div>
          </div>

          <button 
            type="submit"
            disabled={isSubmitting}
            className="w-full py-4 bg-indigo-600 hover:bg-indigo-700 text-white rounded-2xl font-bold transition shadow-xl shadow-indigo-600/30 disabled:opacity-50 flex items-center justify-center gap-3"
          >
            {isSubmitting ? (
              <>
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                Syncing with Hub...
              </>
            ) : 'Confirm Booking'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Booking;
