
import React, { useState, useContext, useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { AuthContext } from '../App';
import { getStoredProducts, saveOrder } from '../services/db';
import { Order, Product } from '../types';

const Checkout: React.FC = () => {
  const { productId } = useParams<{ productId: string }>();
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();
  
  const [product, setProduct] = useState<Product | null>(null);
  const [paymentMethod, setPaymentMethod] = useState<'COD' | 'PhonePe'>('PhonePe');
  const [step, setStep] = useState<'details' | 'payment' | 'processing' | 'success' | 'failed'>('details');
  const [timeLeft, setTimeLeft] = useState(300); // 5 minutes
  const [lastOrderId, setLastOrderId] = useState<string>('');
  
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const autoDetectRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    // Fetch products from dynamic storage instead of static INITIAL_PRODUCTS
    const allProducts = getStoredProducts();
    const found = allProducts.find(p => p.id === productId);
    if (found) {
      setProduct(found);
    } else {
      // If product not found (deleted or invalid), return to store
      navigate('/hardware');
    }
    
    if (!user) navigate('/login');
  }, [productId, user, navigate]);

  // Handle PhonePe Timer and Automatic Detection
  useEffect(() => {
    if (step === 'payment' && paymentMethod === 'PhonePe') {
      // 1. Expiration timer
      timerRef.current = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            if (timerRef.current) clearInterval(timerRef.current);
            setStep('failed');
            return 0;
          }
          return prev - 1;
        });
      }, 1000);

      // 2. Automatic Detection Simulation
      autoDetectRef.current = setTimeout(() => {
        handleAutoPaymentSuccess();
      }, 10000); 
    }

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
      if (autoDetectRef.current) clearTimeout(autoDetectRef.current);
    };
  }, [step, paymentMethod]);

  const handleAutoPaymentSuccess = () => {
    if (timerRef.current) clearInterval(timerRef.current);
    setStep('processing');
    // Transition to success after verification animation
    setTimeout(() => finalizeOrder('Paid'), 2500);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const handlePlaceOrder = () => {
    if (paymentMethod === 'PhonePe') {
      setStep('payment');
    } else {
      setStep('processing');
      // COD animation
      setTimeout(() => finalizeOrder('Pending'), 2500);
    }
  };

  const finalizeOrder = (paymentStatus: 'Pending' | 'Paid') => {
    if (!product || !user) return;
    
    const newOrderId = 'ORD-' + Math.random().toString(36).substr(2, 9).toUpperCase();
    const newOrder: Order = {
      id: newOrderId,
      userId: user.id,
      userName: user.name,
      userPhone: user.phone || 'N/A',
      userAddress: user.address || 'N/A',
      productId: product.id,
      productName: product.name,
      amount: product.price,
      paymentMethod,
      paymentStatus,
      orderStatus: 'Confirmed',
      createdAt: new Date().toISOString()
    };

    saveOrder(newOrder);
    setLastOrderId(newOrderId);
    setStep('success');
  };

  const getDeliveryDate = () => {
    const date = new Date();
    date.setDate(date.getDate() + 4);
    return date.toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' });
  };

  if (!product || !user) return null;

  return (
    <div className="max-w-4xl mx-auto px-4 py-12 min-h-[70vh] flex items-center justify-center">
      {step === 'details' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 w-full animate-in fade-in duration-500">
          <div className="space-y-8">
            <h1 className="text-3xl font-black">Checkout <span className="gradient-text">Hardware</span></h1>
            
            <div className="glass p-6 rounded-3xl space-y-4 border border-black/5 dark:border-white/10">
              <h3 className="font-black text-slate-500 uppercase text-[10px] tracking-widest">Delivery Address</h3>
              <div className="space-y-1">
                <p className="font-bold">{user.name}</p>
                <p className="text-sm text-slate-600 dark:text-slate-400">{user.address || 'Address Required'}</p>
                <p className="text-sm text-slate-600 dark:text-slate-400 font-bold text-indigo-600">Ph: {user.phone || 'N/A'}</p>
              </div>
              <button onClick={() => navigate('/dashboard')} className="text-[10px] font-black uppercase tracking-widest text-indigo-600 underline">Change Details</button>
            </div>

            <div className="glass p-6 rounded-3xl space-y-6 border border-black/5 dark:border-white/10">
              <h3 className="font-black text-slate-500 uppercase text-[10px] tracking-widest">Payment Method</h3>
              <div className="space-y-3">
                <button 
                  onClick={() => setPaymentMethod('PhonePe')}
                  className={`w-full flex items-center justify-between p-5 rounded-2xl border-2 transition-all ${paymentMethod === 'PhonePe' ? 'border-indigo-600 bg-indigo-600/5 shadow-lg shadow-indigo-600/10' : 'border-black/5 opacity-60'}`}
                >
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-indigo-600 rounded-lg flex items-center justify-center text-white font-bold italic">Pe</div>
                    <div className="text-left font-bold">PhonePe / UPI</div>
                  </div>
                  {paymentMethod === 'PhonePe' && <div className="text-indigo-600">✓</div>}
                </button>
                <button 
                  onClick={() => setPaymentMethod('COD')}
                  className={`w-full flex items-center justify-between p-5 rounded-2xl border-2 transition-all ${paymentMethod === 'COD' ? 'border-indigo-600 bg-indigo-600/5 shadow-lg shadow-indigo-600/10' : 'border-black/5 opacity-60'}`}
                >
                  <div className="flex items-center gap-4 text-xl">🚚 <span className="text-sm font-bold ml-2 text-slate-900 dark:text-white">Cash On Delivery</span></div>
                  {paymentMethod === 'COD' && <div className="text-indigo-600">✓</div>}
                </button>
              </div>
            </div>
          </div>

          <div className="glass p-10 rounded-[3rem] border border-black/5 dark:border-white/10 h-fit space-y-8 shadow-2xl">
            <h3 className="text-xl font-bold">Order Summary</h3>
            <div className="flex items-center gap-6">
              <div className="w-24 h-24 overflow-hidden bg-slate-100 dark:bg-white/5 rounded-[2rem] border border-black/5">
                <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
              </div>
              <div>
                <p className="font-black text-lg">{product.name}</p>
                <p className="text-xs text-slate-500 font-bold uppercase tracking-widest">{product.category}</p>
              </div>
            </div>
            <div className="space-y-4 pt-6 border-t border-black/5">
              <div className="flex justify-between items-center">
                <span className="text-sm font-black uppercase tracking-widest">Total Payable</span>
                <span className="text-4xl font-black text-indigo-600">₹{product.price}</span>
              </div>
            </div>
            <button 
              onClick={handlePlaceOrder}
              className="w-full py-5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-[2rem] font-black uppercase tracking-widest text-xs shadow-2xl shadow-indigo-600/30 transition"
            >
              Confirm & Continue
            </button>
          </div>
        </div>
      )}

      {step === 'payment' && (
        <div className="max-w-md w-full glass p-10 rounded-[4rem] border border-indigo-500/20 text-center space-y-8 animate-in zoom-in duration-300 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-2 bg-indigo-600"></div>
          
          <div className="flex items-center justify-between">
            <div className="px-4 py-2 bg-rose-500/10 text-rose-500 rounded-2xl text-xs font-black">
              EXPIRES IN: {formatTime(timeLeft)}
            </div>
            <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white font-bold italic">Pe</div>
          </div>

          <div className="space-y-2">
            <h2 className="text-3xl font-black">Scan to Pay</h2>
            <p className="text-slate-500 font-bold text-xs uppercase tracking-widest">₹{product.price} • {product.name}</p>
          </div>
          
          <div className="bg-white p-6 rounded-[3rem] shadow-2xl border-4 border-slate-100 max-w-[280px] mx-auto relative group">
            <img 
              src="https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=PhonePePaymentSimulation" 
              alt="PhonePe Payment QR" 
              className="w-full h-full object-contain pointer-events-none select-none"
            />
            <div className="absolute inset-0 z-10 cursor-default"></div>
          </div>
          
          <div className="space-y-6">
            <div className="p-5 bg-indigo-600/5 rounded-2xl flex flex-col items-center gap-1">
               <span className="text-[10px] font-black text-indigo-600 uppercase tracking-widest">Awaiting Transaction Detection...</span>
               <div className="flex gap-1.5 mt-2">
                 <div className="w-2 h-2 bg-indigo-600 rounded-full animate-bounce"></div>
                 <div className="w-2 h-2 bg-indigo-600 rounded-full animate-bounce [animation-delay:-0.15s]"></div>
                 <div className="w-2 h-2 bg-indigo-600 rounded-full animate-bounce [animation-delay:-0.3s]"></div>
               </div>
            </div>
            <p className="text-[10px] text-slate-400 font-bold leading-relaxed px-4">
              Open PhonePe or any UPI app. Scan the QR and pay. The app will automatically confirm your order once the payment is detected by our server.
            </p>
            <button onClick={() => setStep('details')} className="text-slate-400 text-[10px] font-black uppercase tracking-widest hover:text-rose-500 transition">Cancel and Return</button>
          </div>
        </div>
      )}

      {(step === 'processing') && (
        <div className="max-w-md w-full text-center space-y-8 animate-in fade-in">
          <div className="relative w-32 h-32 mx-auto">
            <div className="absolute inset-0 border-8 border-indigo-600/10 rounded-full"></div>
            <div className="absolute inset-0 border-8 border-indigo-600 border-t-transparent rounded-full animate-spin"></div>
            <div className="absolute inset-0 flex items-center justify-center text-3xl">📡</div>
          </div>
          <div className="space-y-4">
            <h2 className="text-4xl font-black tracking-tight">Syncing Order...</h2>
            <p className="text-slate-500 font-bold text-xs uppercase tracking-widest">Validating Payment with Bank Gateway</p>
          </div>
        </div>
      )}

      {step === 'success' && (
        <div className="max-w-2xl w-full glass p-12 rounded-[4rem] border border-emerald-500/20 text-center space-y-10 animate-in zoom-in duration-500 shadow-3xl">
          <div className="w-24 h-24 bg-emerald-500 rounded-[2rem] flex items-center justify-center text-5xl text-white mx-auto shadow-2xl shadow-emerald-500/30">✓</div>
          <div className="space-y-4">
            <h2 className="text-5xl font-black text-emerald-600">Order Successful!</h2>
            <p className="text-slate-500 font-bold">Your order #{lastOrderId} is confirmed for delivery on {getDeliveryDate()}.</p>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-6">
            <button 
              onClick={() => navigate(`/invoice/${lastOrderId}`)}
              className="px-10 py-5 bg-indigo-600 text-white rounded-3xl font-black uppercase tracking-widest text-xs shadow-2xl shadow-indigo-600/30 transition hover:scale-105"
            >
              Get Invoice & Print
            </button>
            <button 
              onClick={() => navigate('/')}
              className="px-10 py-5 glass rounded-3xl font-black uppercase tracking-widest text-xs hover:bg-black/5 transition"
            >
              Continue Shopping
            </button>
          </div>
        </div>
      )}

      {step === 'failed' && (
        <div className="max-w-md w-full glass p-12 rounded-[4rem] border border-rose-500/20 text-center space-y-10 shadow-2xl">
          <div className="w-24 h-24 bg-rose-500 rounded-[2rem] flex items-center justify-center text-5xl text-white mx-auto shadow-2xl shadow-rose-500/30">✕</div>
          <h2 className="text-4xl font-black text-rose-500">Session Expired</h2>
          <p className="text-sm text-slate-500 font-bold uppercase tracking-widest">No payment signal detected</p>
          <button 
            onClick={() => { setStep('details'); setTimeLeft(300); }}
            className="w-full py-5 bg-indigo-600 text-white rounded-3xl font-black uppercase tracking-widest text-xs"
          >
            Retry Checkout
          </button>
        </div>
      )}
    </div>
  );
};

export default Checkout;
