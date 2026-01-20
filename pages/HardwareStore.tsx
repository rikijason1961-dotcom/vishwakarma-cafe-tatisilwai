
import React, { useContext, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../App';
import { getStoredProducts, onDatabaseUpdate } from '../services/db';
import { Product } from '../types';

const HardwareStore: React.FC = () => {
  const { user } = useContext(AuthContext);
  const [products, setProducts] = useState<Product[]>([]);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [activeImgIdx, setActiveImgIdx] = useState(0);
  const navigate = useNavigate();
  const phoneNumber = "917491021576";

  const loadData = () => setProducts(getStoredProducts());

  useEffect(() => {
    loadData();
    const unsubscribe = onDatabaseUpdate(loadData);
    return () => unsubscribe();
  }, []);

  const handleInquiry = (item: string) => {
    let userInfo = '';
    if (user) {
      userInfo = `\n\n*Customer Details:*\n` +
                 `*Name:* ${user.name}\n` +
                 `*Phone:* ${user.phone || 'Not provided'}\n` +
                 `*Address:* ${user.address || 'Not provided'}`;
    }

    const message = encodeURIComponent(
      `Hi Vishwakarma Computers, I am interested in: *${item}*.\n` +
      `Please provide more details regarding pricing and availability.` +
      userInfo
    );
    window.open(`https://wa.me/${phoneNumber}?text=${message}`, '_blank');
  };

  const handleBuyNow = (productId: string) => {
    if (!user) {
      navigate(`/login?redirect=checkout/${productId}`);
      return;
    }
    navigate(`/checkout/${productId}`);
  };

  const repairServices = [
    { title: "Laptop Repairing", desc: "Chip level repairing, Screen replacement, Hinges repair & Battery change.", icon: "💻" },
    { title: "Printer Servicing", desc: "Head cleaning, Pickup roller change, Scanner repair & Logic board fix.", icon: "🖨️" },
    { title: "Software & OS", desc: "Windows 10/11 Installation, Antivirus, and Software troubleshooting.", icon: "💿" },
    { title: "Data Recovery", desc: "Recover deleted data from HDD, SSD, and Corrupted Pen drives.", icon: "💾" },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 py-12 space-y-24">
      {/* Hero Header */}
      <section className="text-center space-y-6 animate-in fade-in duration-1000">
        <span className="px-4 py-1.5 rounded-full bg-indigo-600/10 text-indigo-600 dark:text-indigo-400 text-[10px] font-black uppercase tracking-widest">Premium Inventory</span>
        <h1 className="text-5xl md:text-7xl font-black tracking-tighter leading-[0.9]">Certified <span className="gradient-text">Hardware</span> Store</h1>
        <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto font-medium text-lg leading-relaxed">
          Each unit is manually tested and verified by our experts. Browse actual photos of our refurbished laptops and printers before buying.
        </p>
      </section>

      {/* Product Store */}
      <section className="space-y-16">
        <div className="flex items-center gap-8">
          <h2 className="text-2xl font-black uppercase tracking-widest text-slate-400 whitespace-nowrap">Current Stock</h2>
          <div className="h-px w-full bg-slate-200 dark:bg-white/10"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {products.map((product) => (
            <div 
              key={product.id} 
              className="group bg-white dark:bg-slate-900 rounded-[3rem] overflow-hidden border border-slate-200 dark:border-white/5 shadow-sm hover:shadow-2xl hover:shadow-indigo-600/10 transition-all duration-500 flex flex-col"
            >
              {/* Product Visual */}
              <div 
                className="h-64 overflow-hidden relative cursor-pointer"
                onClick={() => { setSelectedProduct(product); setActiveImgIdx(0); }}
              >
                <img 
                  src={product.image} 
                  alt={product.name} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors"></div>
                
                {/* Condition Badge */}
                <div className="absolute top-6 left-6 px-4 py-2 bg-white/90 dark:bg-slate-800/90 backdrop-blur-md rounded-2xl text-[10px] font-black uppercase tracking-widest shadow-xl">
                  {product.condition || 'Verified'}
                </div>

                <div className="absolute bottom-6 right-6 px-4 py-2 bg-indigo-600 text-white rounded-2xl text-[9px] font-black uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity translate-y-2 group-hover:translate-y-0 duration-300">
                  View Actual Photos ➔
                </div>
              </div>

              {/* Product Info */}
              <div className="p-10 space-y-6 flex-grow flex flex-col">
                <div className="flex justify-between items-start gap-4">
                  <div>
                    <span className="text-[10px] font-black uppercase tracking-widest text-indigo-600 dark:text-indigo-400">{product.category}</span>
                    <h3 className="text-2xl font-black mt-1 leading-tight">{product.name}</h3>
                  </div>
                  <div className="text-right">
                    <p className="text-3xl font-black text-indigo-600 dark:text-indigo-400">₹{product.price}</p>
                    <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Verified Rate</p>
                  </div>
                </div>

                <p className="text-sm text-slate-500 dark:text-slate-400 font-medium leading-relaxed line-clamp-2">
                  {product.description}
                </p>

                <div className="pt-6 mt-auto border-t border-slate-100 dark:border-white/5 flex gap-4">
                  <button 
                    onClick={() => handleBuyNow(product.id)}
                    disabled={product.stock <= 0}
                    className="flex-1 py-4 bg-indigo-600 hover:bg-indigo-700 text-white rounded-[1.5rem] font-black text-xs uppercase tracking-widest transition shadow-xl shadow-indigo-600/30 disabled:bg-slate-300 disabled:shadow-none active:scale-95"
                  >
                    {product.stock > 0 ? 'Buy Unit' : 'Sold Out'}
                  </button>
                  <button 
                    onClick={() => handleInquiry(product.name)}
                    className="p-4 bg-slate-50 dark:bg-white/5 rounded-[1.5rem] hover:bg-emerald-500 hover:text-white transition-all border border-slate-200 dark:border-white/10"
                    title="Ask on WhatsApp"
                  >
                    💬
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Repair Services Section */}
      <section className="space-y-16 py-12">
        <div className="flex items-center gap-8">
          <div className="h-px w-full bg-slate-200 dark:bg-white/10"></div>
          <h2 className="text-2xl font-black uppercase tracking-widest text-slate-400 whitespace-nowrap">Technical Support</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {repairServices.map((service, i) => (
            <div key={i} className="bg-white dark:bg-slate-900 p-10 rounded-[3rem] border border-slate-200 dark:border-white/5 hover:border-indigo-500/50 transition-all duration-500 group shadow-sm hover:shadow-xl">
              <div className="w-16 h-16 bg-slate-100 dark:bg-white/5 rounded-2xl flex items-center justify-center text-4xl mb-8 group-hover:scale-110 transition-transform">{service.icon}</div>
              <h3 className="text-xl font-black mb-3">{service.title}</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed mb-8 font-medium">{service.desc}</p>
              <button 
                onClick={() => handleInquiry(`Repair Service: ${service.title}`)}
                className="text-[10px] font-black uppercase tracking-widest text-indigo-600 dark:text-indigo-400 flex items-center gap-2 group-hover:gap-4 transition-all"
              >
                Inquire Service ➔
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* CUSTOM CONDITION MODAL GALLERY */}
      {selectedProduct && (
        <div className="fixed inset-0 z-[1000] flex items-center justify-center p-4 md:p-10 bg-slate-950/95 backdrop-blur-md animate-in fade-in duration-300">
           <div className="w-full max-w-6xl bg-white dark:bg-slate-900 rounded-[4rem] overflow-hidden flex flex-col lg:flex-row h-full max-h-[85vh] shadow-3xl">
              {/* Left: Main Image Display */}
              <div className="lg:w-3/5 bg-black relative flex items-center justify-center group">
                 <img 
                    src={selectedProduct.images?.[activeImgIdx] || selectedProduct.image} 
                    alt="Unit Detail" 
                    className="w-full h-full object-contain animate-in fade-in zoom-in duration-500"
                    key={activeImgIdx}
                 />
                 
                 {/* Navigation Arrows */}
                 {(selectedProduct.images?.length || 0) > 1 && (
                   <>
                      <button 
                        onClick={() => setActiveImgIdx(prev => (prev === 0 ? (selectedProduct.images!.length - 1) : prev - 1))}
                        className="absolute left-8 w-14 h-14 bg-white/10 hover:bg-white/20 backdrop-blur-md rounded-full text-white text-2xl flex items-center justify-center transition active:scale-90"
                      >
                        ‹
                      </button>
                      <button 
                        onClick={() => setActiveImgIdx(prev => (prev === (selectedProduct.images!.length - 1) ? 0 : prev + 1))}
                        className="absolute right-8 w-14 h-14 bg-white/10 hover:bg-white/20 backdrop-blur-md rounded-full text-white text-2xl flex items-center justify-center transition active:scale-90"
                      >
                        ›
                      </button>
                   </>
                 )}

                 {/* Indicators */}
                 <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex gap-2">
                    {selectedProduct.images?.map((_, i) => (
                      <div 
                        key={i} 
                        className={`h-1.5 transition-all duration-300 rounded-full ${i === activeImgIdx ? 'w-8 bg-indigo-600' : 'w-2 bg-white/30'}`}
                      ></div>
                    ))}
                 </div>

                 <button 
                    onClick={() => setSelectedProduct(null)}
                    className="absolute top-8 left-8 p-3 bg-white/10 hover:bg-white/20 backdrop-blur-md rounded-2xl text-white text-sm font-black uppercase tracking-widest transition lg:hidden"
                 >
                    Back
                 </button>
              </div>

              {/* Right: Technical Details */}
              <div className="lg:w-2/5 p-12 lg:p-16 flex flex-col bg-white dark:bg-slate-900 overflow-y-auto custom-scrollbar">
                 <div className="flex justify-between items-start mb-10">
                    <div>
                       <span className="px-3 py-1 bg-emerald-500/10 text-emerald-500 rounded-lg text-[9px] font-black uppercase tracking-widest">
                          {selectedProduct.condition || 'Verified State'}
                       </span>
                       <h2 className="text-4xl font-black mt-4 tracking-tighter leading-none">{selectedProduct.name}</h2>
                       <p className="text-slate-400 font-bold text-xs uppercase tracking-widest mt-2">{selectedProduct.category} Catalog</p>
                    </div>
                    <button 
                      onClick={() => setSelectedProduct(null)}
                      className="hidden lg:flex w-12 h-12 items-center justify-center bg-slate-100 dark:bg-white/5 rounded-2xl text-slate-400 hover:text-rose-500 transition"
                    >
                      ✕
                    </button>
                 </div>

                 <div className="space-y-10 flex-grow">
                    <section className="space-y-4">
                       <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest border-b border-slate-100 dark:border-white/5 pb-2">Unit Intelligence</h4>
                       <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed font-medium">
                          {selectedProduct.description}
                       </p>
                    </section>

                    <section className="space-y-4">
                       <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest border-b border-slate-100 dark:border-white/5 pb-2">Verified Specs</h4>
                       <div className="bg-slate-50 dark:bg-white/5 p-6 rounded-3xl space-y-3">
                          {selectedProduct.specs.split(',').map((spec, idx) => (
                             <div key={idx} className="flex items-center gap-3 text-xs font-bold text-slate-700 dark:text-slate-300">
                                <span className="w-1.5 h-1.5 bg-indigo-600 rounded-full"></span>
                                {spec.trim()}
                             </div>
                          ))}
                       </div>
                    </section>

                    {/* Thumbnail Strip */}
                    <div className="flex flex-wrap gap-4 pt-4">
                       {selectedProduct.images?.map((img, i) => (
                         <button 
                           key={i}
                           onClick={() => setActiveImgIdx(i)}
                           className={`w-20 h-20 rounded-2xl overflow-hidden border-2 transition-all ${i === activeImgIdx ? 'border-indigo-600 scale-105 shadow-xl' : 'border-transparent opacity-60'}`}
                         >
                           <img src={img} className="w-full h-full object-cover" alt="Unit Thumb" />
                         </button>
                       ))}
                    </div>
                 </div>

                 <div className="pt-12 mt-12 border-t border-slate-100 dark:border-white/5 space-y-6">
                    <div className="flex justify-between items-center">
                       <div>
                          <p className="text-4xl font-black text-indigo-600 dark:text-indigo-400 tracking-tighter">₹{selectedProduct.price}</p>
                          <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Fixed Terminal Rate</p>
                       </div>
                       <div className="text-right">
                          <p className="text-xs font-black text-slate-900 dark:text-white">{selectedProduct.stock} Units left</p>
                          <p className="text-[9px] font-black text-emerald-500 uppercase tracking-widest">In Stock Ready</p>
                       </div>
                    </div>
                    
                    <button 
                       onClick={() => handleBuyNow(selectedProduct.id)}
                       className="w-full py-5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-[2rem] font-black text-xs uppercase tracking-widest shadow-2xl shadow-indigo-600/30 active:scale-95 transition-all"
                    >
                       Secure Checkout Session
                    </button>
                 </div>
              </div>
           </div>
        </div>
      )}
    </div>
  );
};

export default HardwareStore;
