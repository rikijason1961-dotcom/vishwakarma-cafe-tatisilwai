
import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getStoredOrders, getAppSettings, getStoredBookings, getStoredUsers, getStoredProducts } from '../services/db';
import { Order, AppSettings, Booking, User, Product } from '../types';

const Invoice: React.FC = () => {
  const { type, id } = useParams<{ type: string; id: string }>();
  const [data, setData] = useState<{
    id: string;
    customerName: string;
    customerAddress: string;
    customerPhone: string;
    itemName: string;
    itemType: string;
    amount: number;
    date: string;
    paymentMethod: string;
    paymentStatus: string;
    codeLabel: string;
    codeValue: string;
    image?: string;
  } | null>(null);
  
  const settings = getAppSettings();

  useEffect(() => {
    if (type === 'order') {
      const found = getStoredOrders().find(o => o.id === id);
      if (found) {
        const product = getStoredProducts().find(p => p.id === found.productId);
        setData({
          id: found.id,
          customerName: found.userName,
          customerAddress: found.userAddress,
          customerPhone: found.userPhone,
          itemName: found.productName,
          itemType: 'Certified Hardware Asset',
          amount: found.amount,
          date: found.createdAt,
          paymentMethod: found.paymentMethod === 'PhonePe' ? 'Digital UPI Payment' : 'Cash on Delivery',
          paymentStatus: found.paymentStatus,
          codeLabel: 'HSN',
          codeValue: '8471',
          image: product?.image
        });
      }
    } else if (type === 'booking') {
      const found = getStoredBookings().find(b => b.id === id);
      if (found) {
        const users = getStoredUsers();
        const user = users.find(u => u.id === found.userId);
        
        setData({
          id: found.id,
          customerName: user?.name || found.userName || 'Guest Customer',
          customerAddress: user?.address || 'N/A',
          customerPhone: user?.phone || 'N/A',
          itemName: found.serviceName,
          itemType: 'Digital & Online Service',
          amount: found.amount,
          date: found.createdAt,
          paymentMethod: 'Offline/Hub Payment',
          paymentStatus: found.status === 'Completed' ? 'Paid' : 'Pending',
          codeLabel: 'SAC',
          codeValue: '9983'
        });
      }
    }
  }, [type, id]);

  if (!data) return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center space-y-4">
        <div className="w-12 h-12 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin mx-auto"></div>
        <p className="text-slate-500 font-bold uppercase tracking-widest text-xs">Fetching Document...</p>
      </div>
    </div>
  );

  const handlePrint = () => {
    setTimeout(() => {
      window.print();
    }, 100);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <div className="bg-white dark:bg-slate-900 p-12 rounded-[3rem] shadow-2xl border border-black/5 dark:border-white/10 invoice-card relative overflow-hidden" id="printable-invoice">
        {/* Paid Stamp */}
        {data.paymentStatus === 'Paid' && (
          <div className="absolute top-10 right-10 -rotate-12 border-8 border-emerald-500 text-emerald-500 font-black text-4xl px-8 py-4 rounded-3xl opacity-20 pointer-events-none select-none">
            PAID IN FULL
          </div>
        )}

        {/* Invoice Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8 border-b-4 border-indigo-600 pb-12 mb-12">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="flex items-center justify-center w-12 h-12 bg-white rounded-xl shadow-sm border border-slate-100 p-1.5">
                <span className="font-black text-indigo-600 text-lg">VC</span>
              </div>
              <h1 className="text-3xl font-black tracking-tight dark:text-white">Vishwakarma Computer</h1>
            </div>
            <div className="text-slate-500 text-xs font-bold space-y-1">
              <p>{settings.address}</p>
              <p>Email: {settings.email} | GSTIN: 20VKCPT0000Z1</p>
              <p>Phone: +91 {settings.phone}</p>
            </div>
          </div>
          <div className="text-right space-y-2">
            <h2 className="text-5xl font-black text-indigo-600 uppercase italic tracking-tighter">TAX INVOICE</h2>
            <div className="text-sm font-black dark:text-white">
              <p>Document ID: <span className="text-indigo-600">#{data.id.toUpperCase()}</span></p>
              <p>Date: {new Date(data.date).toLocaleDateString('en-IN', { day: '2-digit', month: 'long', year: 'numeric' })}</p>
            </div>
          </div>
        </div>

        {/* Client Details */}
        <div className="grid grid-cols-2 gap-12 mb-12">
          <div className="space-y-4">
            <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-400">Bill To / Recipient</h3>
            <div className="space-y-1">
              <p className="text-xl font-bold dark:text-white">{data.customerName}</p>
              <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">{data.customerAddress}</p>
              <p className="text-slate-600 dark:text-slate-400 text-sm font-bold">Ph: {data.customerPhone}</p>
            </div>
          </div>
          <div className="bg-indigo-600/5 p-8 rounded-[2.5rem] text-right border border-indigo-600/10">
             <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-indigo-600 mb-4">Transaction Summary</h3>
             <div className="space-y-2">
               <p className="font-bold dark:text-white">{data.paymentMethod}</p>
               <div className={`inline-block px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest ${data.paymentStatus === 'Paid' ? 'bg-emerald-500 text-white shadow-lg shadow-emerald-500/20' : 'bg-amber-500 text-white shadow-lg shadow-amber-500/20'}`}>
                  {data.paymentStatus.toUpperCase()}
               </div>
             </div>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-hidden border border-black/5 dark:border-white/5 rounded-[2.5rem] mb-12">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-indigo-600 text-white text-[10px] font-black uppercase tracking-widest">
                <th className="px-8 py-5">Description</th>
                <th className="px-8 py-5">{data.codeLabel}</th>
                <th className="px-8 py-5">Qty</th>
                <th className="px-8 py-5 text-right">Total Amount</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-black/5 dark:divide-white/5 font-bold">
              <tr className="dark:text-white">
                <td className="px-8 py-8">
                  <div className="flex items-center gap-4">
                    {data.image && (
                      <div className="w-16 h-16 rounded-2xl overflow-hidden border border-black/5 bg-slate-50 flex-shrink-0">
                        <img src={data.image} alt="" className="w-full h-full object-cover" />
                      </div>
                    )}
                    <div>
                      <p className="text-lg leading-tight">{data.itemName}</p>
                      <p className="text-[10px] text-slate-400 font-medium uppercase tracking-widest">{data.itemType}</p>
                    </div>
                  </div>
                </td>
                <td className="px-8 py-8 text-slate-500">{data.codeValue}</td>
                <td className="px-8 py-8">01</td>
                <td className="px-8 py-8 text-right text-lg">₹{data.amount}</td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* Totals & Signature */}
        <div className="flex flex-col md:flex-row justify-between items-start gap-12">
          <div className="max-w-xs space-y-4">
            <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">Terms & Conditions</p>
            <p className="text-[10px] text-slate-500 leading-relaxed italic">
              1. This is a computer-generated invoice.<br/>
              2. Document services are non-refundable once processed.<br/>
              3. For hardware, warranty claims require this original invoice.
            </p>
          </div>
          <div className="w-full md:w-80 space-y-4 bg-slate-50 dark:bg-white/5 p-8 rounded-[2.5rem]">
             <div className="flex justify-between text-sm font-bold text-slate-500">
               <span>Base Value</span>
               <span>₹{(data.amount / 1.18).toFixed(2)}</span>
             </div>
             <div className="flex justify-between text-sm font-bold text-slate-500">
               <span>Tax (GST 18%)</span>
               <span>₹{(data.amount - (data.amount / 1.18)).toFixed(2)}</span>
             </div>
             <div className="pt-6 border-t-2 border-indigo-600 flex justify-between items-center">
               <span className="text-lg font-black dark:text-white">TOTAL</span>
               <span className="text-4xl font-black text-indigo-600">₹{data.amount}</span>
             </div>
             <div className="pt-12 text-center space-y-4">
                <div className="h-px bg-black/10 dark:bg-white/10 w-full"></div>
                <div>
                   <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">Authorized Hub Signature</p>
                   <p className="text-[8px] text-slate-400 mt-1">Vishwakarma Digital Services</p>
                </div>
             </div>
          </div>
        </div>
      </div>

      <div className="mt-12 flex flex-col sm:flex-row justify-center gap-6 no-print">
        <button 
          onClick={handlePrint}
          className="px-10 py-5 bg-indigo-600 text-white rounded-[2rem] font-black uppercase tracking-widest text-xs shadow-2xl shadow-indigo-600/30 hover:scale-105 transition active:scale-95 flex items-center gap-3 justify-center"
        >
          📥 Download / Print PDF
        </button>
        <Link 
          to="/dashboard"
          className="px-10 py-5 glass rounded-[2rem] font-black uppercase tracking-widest text-xs hover:bg-black/5 dark:hover:bg-white/10 transition text-center"
        >
          Return to Dashboard
        </Link>
      </div>
      
      <style>{`
        @media print {
          * { -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; }
          nav, footer, .no-print, button, a { display: none !important; }
          @page { size: A4; margin: 10mm; }
          body { background: white !important; margin: 0; padding: 0; }
          .max-w-4xl { max-width: 100% !important; margin: 0 !important; padding: 0 !important; }
          .invoice-card { 
            border: none !important; 
            box-shadow: none !important; 
            background: white !important; 
            padding: 0 !important; 
            width: 100% !important;
            margin: 0 !important;
          }
          .dark .invoice-card { background: white !important; color: black !important; }
          .dark .text-white { color: black !important; }
          .dark .text-slate-400 { color: #64748b !important; }
          .dark .bg-slate-900 { background: white !important; }
          .dark .bg-white\/5 { background: #f8fafc !important; }
        }
      `}</style>
    </div>
  );
};

export default Invoice;
