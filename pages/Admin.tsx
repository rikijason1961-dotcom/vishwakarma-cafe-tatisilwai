
import React, { useState, useEffect, useContext, useCallback } from 'react';
import { Navigate, Link } from 'react-router-dom';
import { 
  getStoredBookings, 
  updateBookingStatus, 
  getStoredUsers, 
  getStoredServices,
  saveService,
  updateService,
  deleteService,
  getAppSettings,
  saveAppSettings,
  getStoredOrders,
  updateOrderStatus,
  getStoredProducts,
  saveProduct,
  updateProduct,
  deleteProduct,
  onDatabaseUpdate
} from '../services/db';
import { sendBookingNotification } from '../services/notifications';
import { Service, ServiceCategory, AppSettings, Booking, User, Order, Product } from '../types';
import { AuthContext } from '../App';

type AdminTab = 'overview' | 'bookings' | 'sales' | 'services' | 'products' | 'users' | 'settings';

const Admin: React.FC = () => {
  const { user } = useContext(AuthContext);
  const [activeTab, setActiveTab] = useState<AdminTab>('overview');
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [services, setServices] = useState<Service[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [allUsers, setAllUsers] = useState<User[]>([]);
  const [settings, setSettings] = useState<AppSettings>(getAppSettings());

  // Forms Management
  const [isServiceFormOpen, setIsServiceFormOpen] = useState(false);
  const [editingService, setEditingService] = useState<Service | null>(null);
  const [serviceFormData, setServiceFormData] = useState<Partial<Service>>({});

  const [isProductFormOpen, setIsProductFormOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [productFormData, setProductFormData] = useState<Partial<Product>>({});

  const refreshData = useCallback(() => {
    setBookings(getStoredBookings().sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()));
    setOrders(getStoredOrders().sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()));
    setServices(getStoredServices());
    setProducts(getStoredProducts());
    setAllUsers(getStoredUsers());
    setSettings(getAppSettings());
  }, []);

  useEffect(() => {
    refreshData();
    const unsubscribe = onDatabaseUpdate(refreshData);
    return () => unsubscribe();
  }, [refreshData]);

  if (!user || user.role !== 'admin') return <Navigate to="/login" />;

  const handleServiceSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const finalService = {
      ...serviceFormData,
      id: editingService?.id || Math.random().toString(36).substr(2, 9),
      isActive: true,
      process: Array.isArray(serviceFormData.process) ? serviceFormData.process : [],
      documents: Array.isArray(serviceFormData.documents) ? serviceFormData.documents : []
    } as Service;

    if (editingService) updateService(finalService);
    else saveService(finalService);
    
    setIsServiceFormOpen(false);
    refreshData();
  };

  const handleProductSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const finalProduct = { 
      ...productFormData, 
      id: editingProduct?.id || Math.random().toString(36).substr(2, 9),
      image: productFormData.images?.[0] || 'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=400&q=80'
    } as Product;

    if (editingProduct) updateProduct(finalProduct);
    else saveProduct(finalProduct);
    
    setIsProductFormOpen(false);
    refreshData();
  };

  const openServiceForm = (s?: Service) => {
    setEditingService(s || null);
    setServiceFormData(s || {
      name: '',
      category: ServiceCategory.DOCUMENT,
      price: 0,
      unit: 'form',
      description: '',
      longDescription: '',
      icon: '⚡',
      imageUrl: '',
      timeRequired: '1 day',
      process: [],
      documents: []
    });
    setIsServiceFormOpen(true);
  };

  const openProductForm = (p?: Product) => {
    setEditingProduct(p || null);
    setProductFormData(p || {
      name: '',
      category: 'Laptop',
      price: 0,
      description: '',
      specs: '',
      stock: 1,
      condition: 'Excellent',
      images: []
    });
    setIsProductFormOpen(true);
  };

  const getProductImage = (productId: string) => {
    return products.find(p => p.id === productId)?.image || 'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=200&q=80';
  };

  const hardwareRevenue = orders.reduce((acc, curr) => curr.paymentStatus === 'Paid' ? acc + curr.amount : acc, 0);
  const serviceRevenue = bookings.reduce((acc, curr) => curr.status === 'Completed' ? acc + curr.amount : acc, 0);

  return (
    <div className="flex flex-col lg:flex-row min-h-screen bg-slate-50 dark:bg-slate-950">
      {/* COMPACT SIDEBAR */}
      <aside className="lg:w-60 bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-white/5 lg:sticky lg:top-0 lg:h-screen z-50">
        <div className="p-6 h-full flex flex-col">
          <div className="mb-10 px-2">
            <h2 className="text-[10px] font-black text-indigo-600 uppercase tracking-[0.2em] mb-1">Terminal Hub</h2>
            <p className="text-[8px] font-bold text-slate-400 uppercase">Control Center v3.0</p>
          </div>

          <nav className="space-y-1 flex-grow">
            {[
              { id: 'overview', icon: '📊', label: 'Dashboard' },
              { id: 'bookings', icon: '🗓️', label: 'Bookings' },
              { id: 'sales', icon: '📦', label: 'Hardware Sales' },
              { id: 'services', icon: '⚡', label: 'Service Catalog' },
              { id: 'products', icon: '💻', label: 'Inventory' },
              { id: 'users', icon: '👥', label: 'User Base' },
              { id: 'settings', icon: '⚙️', label: 'Hub Settings' },
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id as AdminTab)}
                className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-xl font-black text-[9px] uppercase tracking-widest transition-all ${
                  activeTab === item.id 
                  ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/20' 
                  : 'text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-50 dark:hover:bg-white/5'
                }`}
              >
                <span className="text-sm opacity-80">{item.icon}</span>
                {item.label}
              </button>
            ))}
          </nav>

          <div className="mt-auto p-4 bg-slate-50 dark:bg-white/5 rounded-2xl border border-slate-100 dark:border-white/10">
             <p className="text-[8px] font-black text-slate-400 uppercase tracking-widest">Logged as</p>
             <p className="text-[10px] font-bold text-indigo-600 truncate">{user.name}</p>
          </div>
        </div>
      </aside>

      {/* COMPACT MAIN AREA */}
      <main className="flex-1 p-6 lg:p-8 space-y-8 overflow-y-auto">
        <header className="flex justify-between items-center border-b border-slate-200 dark:border-white/5 pb-6">
          <h1 className="text-lg font-black tracking-tight uppercase text-slate-900 dark:text-white">{activeTab} Console</h1>
          <div className="flex gap-2">
             <button onClick={refreshData} className="p-2.5 bg-slate-200 dark:bg-white/10 rounded-xl hover:bg-slate-300 transition text-sm">🔄</button>
             
             {/* Unified Context-Aware Action Buttons */}
             {(activeTab === 'services' || activeTab === 'bookings') && (
               <button 
                 onClick={() => openServiceForm()} 
                 className="px-4 py-2 bg-indigo-600 text-white rounded-xl text-[9px] font-black uppercase tracking-widest shadow-lg shadow-indigo-600/20 transition-all hover:scale-105"
               >
                 + New Service
               </button>
             )}
             
             {(activeTab === 'products' || activeTab === 'sales') && (
               <button 
                 onClick={() => openProductForm()} 
                 className="px-4 py-2 bg-emerald-600 text-white rounded-xl text-[9px] font-black uppercase tracking-widest shadow-lg shadow-emerald-600/20 transition-all hover:scale-105"
               >
                 + New Hardware Product
               </button>
             )}
          </div>
        </header>

        {activeTab === 'overview' && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
             <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-white/5 shadow-sm space-y-2">
                <p className="text-[8px] font-black uppercase tracking-widest text-slate-400">Total Volume</p>
                <p className="text-2xl font-black text-slate-900 dark:text-white">₹{hardwareRevenue + serviceRevenue}</p>
             </div>
             <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-white/5 shadow-sm space-y-2">
                <p className="text-[8px] font-black uppercase tracking-widest text-slate-400">Total Bookings</p>
                <p className="text-2xl font-black text-indigo-600">{bookings.length}</p>
             </div>
             <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-white/5 shadow-sm space-y-2">
                <p className="text-[8px] font-black uppercase tracking-widest text-slate-400">Inventory Sales</p>
                <p className="text-2xl font-black text-emerald-600">{orders.length}</p>
             </div>
          </div>
        )}

        {/* BOOKINGS TAB */}
        {activeTab === 'bookings' && (
          <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-white/5 overflow-hidden shadow-sm animate-in slide-in-from-bottom-4 duration-500">
             <div className="overflow-x-auto">
                <table className="w-full text-left">
                   <thead>
                      <tr className="bg-slate-50 dark:bg-white/5 text-[9px] font-black uppercase tracking-widest text-slate-400">
                         <th className="px-8 py-5">Identifier</th>
                         <th className="px-8 py-5">Customer / Service</th>
                         <th className="px-8 py-5">Fulfillment</th>
                         <th className="px-8 py-5 text-right">Invoice</th>
                      </tr>
                   </thead>
                   <tbody className="divide-y divide-slate-100 dark:divide-white/5 text-[11px] font-medium">
                      {bookings.length > 0 ? bookings.map(b => (
                        <tr key={b.id} className="hover:bg-slate-50 dark:hover:bg-white/[0.02] transition">
                           <td className="px-8 py-5">
                              <p className="font-black text-indigo-600 tracking-tighter">#{b.id.toUpperCase()}</p>
                              <p className="text-[8px] text-slate-400 font-bold mt-0.5">{b.date}</p>
                           </td>
                           <td className="px-8 py-5">
                              <p className="font-black text-slate-900 dark:text-white leading-tight">{b.serviceName}</p>
                              <p className="text-[8px] text-slate-500 font-bold uppercase tracking-widest">{b.userName || 'Guest'}</p>
                           </td>
                           <td className="px-8 py-5">
                              <select 
                                value={b.status}
                                onChange={(e) => updateBookingStatus(b.id, e.target.value as any)}
                                className="text-[9px] font-black uppercase tracking-widest border border-slate-200 dark:border-white/10 bg-white dark:bg-slate-800 px-3 py-1.5 rounded-lg outline-none"
                              >
                                 <option value="Pending">Pending</option>
                                 <option value="Approved">Approved</option>
                                 <option value="In Progress">Active</option>
                                 <option value="Completed">Success</option>
                                 <option value="Cancelled">Void</option>
                              </select>
                           </td>
                           <td className="px-8 py-5 text-right">
                              <Link to={`/invoice/booking/${b.id}`} className="p-2 bg-slate-100 dark:bg-white/5 rounded-lg hover:bg-indigo-600 hover:text-white transition inline-block">📄</Link>
                           </td>
                        </tr>
                      )) : (
                        <tr><td colSpan={4} className="py-20 text-center text-slate-400 text-[10px] font-black uppercase tracking-widest">Empty Booking Queue</td></tr>
                      )}
                   </tbody>
                </table>
             </div>
          </div>
        )}

        {/* HARDWARE SALES TAB */}
        {activeTab === 'sales' && (
          <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-white/5 overflow-hidden shadow-sm animate-in slide-in-from-bottom-4 duration-500">
             <div className="overflow-x-auto">
                <table className="w-full text-left">
                   <thead>
                      <tr className="bg-slate-50 dark:bg-white/5 text-[9px] font-black uppercase tracking-widest text-slate-400">
                         <th className="px-8 py-5">Order ID</th>
                         <th className="px-8 py-5">Product / User</th>
                         <th className="px-8 py-5">Status</th>
                         <th className="px-8 py-5 text-right">Invoice</th>
                      </tr>
                   </thead>
                   <tbody className="divide-y divide-slate-100 dark:divide-white/5 text-[11px] font-medium">
                      {orders.length > 0 ? orders.map(o => (
                        <tr key={o.id} className="hover:bg-slate-50 dark:hover:bg-white/[0.02] transition">
                           <td className="px-8 py-5">
                              <p className="font-black text-emerald-600 tracking-tighter">#{o.id.toUpperCase()}</p>
                              <p className="text-[8px] text-slate-400 font-bold mt-0.5">{new Date(o.createdAt).toLocaleDateString()}</p>
                           </td>
                           <td className="px-8 py-5">
                              <div className="flex items-center gap-3">
                                <div className="w-8 h-8 bg-slate-50 dark:bg-white/5 rounded-lg overflow-hidden border border-slate-100">
                                  <img src={getProductImage(o.productId)} alt="" className="w-full h-full object-cover" />
                                </div>
                                <div>
                                  <p className="font-black text-slate-900 dark:text-white leading-tight">{o.productName}</p>
                                  <p className="text-[8px] text-slate-500 font-bold uppercase tracking-widest">{o.userName}</p>
                                </div>
                              </div>
                           </td>
                           <td className="px-8 py-5">
                              <span className={`px-2 py-0.5 rounded text-[8px] font-black uppercase tracking-widest ${
                                o.orderStatus === 'Delivered' ? 'bg-emerald-500/10 text-emerald-500' : 'bg-amber-500/10 text-amber-500'
                              }`}>{o.orderStatus}</span>
                           </td>
                           <td className="px-8 py-5 text-right">
                              <Link 
                                to={`/invoice/order/${o.id}`}
                                className="p-2 bg-slate-100 dark:bg-white/5 rounded-lg hover:bg-emerald-600 hover:text-white transition inline-block text-[10px]"
                              >
                                📄
                              </Link>
                           </td>
                        </tr>
                      )) : (
                        <tr><td colSpan={4} className="py-20 text-center text-slate-400 text-[10px] font-black uppercase tracking-widest">No Sales Recorded</td></tr>
                      )}
                   </tbody>
                </table>
             </div>
          </div>
        )}

        {/* SERVICE CATALOG TAB */}
        {activeTab === 'services' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 animate-in fade-in duration-500">
            {services.map(s => (
              <div key={s.id} className="bg-white dark:bg-slate-900 p-5 rounded-3xl border border-slate-200 dark:border-white/5 shadow-sm hover:shadow-lg transition-all relative group">
                <div className="absolute top-3 right-3 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                   <button onClick={() => openServiceForm(s)} className="p-2 bg-white dark:bg-slate-800 shadow-md rounded-lg text-[10px]">✏️</button>
                   <button onClick={() => deleteService(s.id)} className="p-2 bg-white dark:bg-slate-800 shadow-md rounded-lg text-[10px] text-rose-500">🗑️</button>
                </div>
                <div className="text-3xl mb-4">{s.icon}</div>
                <h3 className="text-[12px] font-black text-slate-900 dark:text-white leading-tight mb-1">{s.name}</h3>
                <p className="text-[8px] text-slate-400 font-black uppercase tracking-widest mb-3">{s.category}</p>
                <p className="text-sm font-black text-indigo-600">₹{s.price} <span className="text-[8px] text-slate-300 font-bold">/ {s.unit}</span></p>
              </div>
            ))}
          </div>
        )}

        {/* INVENTORY TAB */}
        {activeTab === 'products' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 animate-in fade-in duration-500">
            {products.map(p => (
              <div key={p.id} className="bg-white dark:bg-slate-900 p-5 rounded-3xl border border-slate-200 dark:border-white/5 shadow-sm hover:shadow-lg transition-all relative group">
                <div className="absolute top-3 right-3 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity z-10">
                   <button onClick={() => openProductForm(p)} className="p-2 bg-white dark:bg-slate-800 shadow-md rounded-lg text-[10px]">✏️</button>
                   <button onClick={() => deleteProduct(p.id)} className="p-2 bg-white dark:bg-slate-800 shadow-md rounded-lg text-[10px] text-rose-500">🗑️</button>
                </div>
                <img src={p.image} className="w-full h-24 object-cover rounded-2xl mb-4" alt={p.name} />
                <h3 className="text-[12px] font-black text-slate-900 dark:text-white leading-tight mb-1">{p.name}</h3>
                <p className="text-[8px] text-slate-400 font-black uppercase tracking-widest mb-3">{p.category} | {p.condition}</p>
                <div className="flex justify-between items-center">
                   <p className="text-sm font-black text-emerald-600">₹{p.price}</p>
                   <span className="text-[8px] font-black px-2 py-0.5 bg-emerald-500/10 text-emerald-500 rounded-md">Qty: {p.stock}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>

      {/* SEPARATE MODAL FOR ONLINE SERVICES */}
      {isServiceFormOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-in fade-in duration-300">
           <div className="w-full max-w-2xl bg-white dark:bg-slate-900 rounded-[2rem] p-8 shadow-2xl max-h-[90vh] overflow-y-auto">
              <div className="flex justify-between items-center mb-8 border-b border-slate-100 dark:border-white/5 pb-4">
                <h2 className="text-sm font-black uppercase tracking-[0.2em] text-indigo-600">Service Asset Detail</h2>
                <button onClick={() => setIsServiceFormOpen(false)} className="text-slate-400 hover:text-rose-500">✕</button>
              </div>
              
              <form onSubmit={handleServiceSubmit} className="space-y-6">
                 <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1">
                       <label className="text-[8px] font-black uppercase text-slate-400 ml-1">Service Name</label>
                       <input required className="w-full px-4 py-3 bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-xl outline-none focus:border-indigo-600 font-bold text-[11px]" value={serviceFormData.name || ''} onChange={(e) => setServiceFormData({...serviceFormData, name: e.target.value})} />
                    </div>
                    <div className="space-y-1">
                       <label className="text-[8px] font-black uppercase text-slate-400 ml-1">Category</label>
                       <select className="w-full px-4 py-3 bg-slate-50 dark:bg-white/5 border border-slate-200 rounded-xl outline-none text-[11px] font-bold" value={serviceFormData.category} onChange={(e) => setServiceFormData({...serviceFormData, category: e.target.value as ServiceCategory})}>
                          {Object.values(ServiceCategory).map(cat => <option key={cat} value={cat}>{cat}</option>)}
                       </select>
                    </div>
                 </div>

                 <div className="grid grid-cols-3 gap-4">
                    <div className="space-y-1">
                       <label className="text-[8px] font-black uppercase text-slate-400 ml-1">Price (₹)</label>
                       <input required type="number" className="w-full px-4 py-3 bg-slate-50 dark:bg-white/5 border border-slate-200 rounded-xl outline-none font-black text-indigo-600 text-[11px]" value={serviceFormData.price || 0} onChange={(e) => setServiceFormData({...serviceFormData, price: Number(e.target.value)})} />
                    </div>
                    <div className="space-y-1">
                       <label className="text-[8px] font-black uppercase text-slate-400 ml-1">Per Unit</label>
                       <input required placeholder="form/page" className="w-full px-4 py-3 bg-slate-50 dark:bg-white/5 border border-slate-200 rounded-xl outline-none text-[11px]" value={serviceFormData.unit || ''} onChange={(e) => setServiceFormData({...serviceFormData, unit: e.target.value})} />
                    </div>
                    <div className="space-y-1">
                       <label className="text-[8px] font-black uppercase text-slate-400 ml-1">Icon Emoji</label>
                       <input required className="w-full px-4 py-3 bg-slate-50 dark:bg-white/5 border border-slate-200 rounded-xl outline-none text-center text-lg" value={serviceFormData.icon || ''} onChange={(e) => setServiceFormData({...serviceFormData, icon: e.target.value})} />
                    </div>
                 </div>

                 <div className="space-y-1">
                    <label className="text-[8px] font-black uppercase text-slate-400 ml-1">Image URL</label>
                    <input className="w-full px-4 py-3 bg-slate-50 dark:bg-white/5 border border-slate-200 rounded-xl outline-none text-[9px] font-mono" value={serviceFormData.imageUrl || ''} onChange={(e) => setServiceFormData({...serviceFormData, imageUrl: e.target.value})} />
                 </div>

                 <div className="space-y-1">
                    <label className="text-[8px] font-black uppercase text-slate-400 ml-1">Short Description</label>
                    <input required className="w-full px-4 py-3 bg-slate-50 dark:bg-white/5 border border-slate-200 rounded-xl outline-none text-[11px]" value={serviceFormData.description || ''} onChange={(e) => setServiceFormData({...serviceFormData, description: e.target.value})} />
                 </div>

                 <div className="space-y-1">
                    <label className="text-[8px] font-black uppercase text-slate-400 ml-1">Full Details</label>
                    <textarea required rows={3} className="w-full px-4 py-3 bg-slate-50 dark:bg-white/5 border border-slate-200 rounded-xl outline-none text-[11px] leading-relaxed" value={serviceFormData.longDescription || ''} onChange={(e) => setServiceFormData({...serviceFormData, longDescription: e.target.value})} />
                 </div>

                 <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1">
                       <label className="text-[8px] font-black uppercase text-slate-400 ml-1">Workflow (One per line)</label>
                       <textarea rows={3} className="w-full px-4 py-3 bg-slate-50 dark:bg-white/5 border border-slate-200 rounded-xl outline-none text-[10px]" value={serviceFormData.process?.join('\n') || ''} onChange={(e) => setServiceFormData({...serviceFormData, process: e.target.value.split('\n').filter(l => l.trim() !== '')})} />
                    </div>
                    <div className="space-y-1">
                       <label className="text-[8px] font-black uppercase text-slate-400 ml-1">Required Docs (One per line)</label>
                       <textarea rows={3} className="w-full px-4 py-3 bg-slate-50 dark:bg-white/5 border border-slate-200 rounded-xl outline-none text-[10px]" value={serviceFormData.documents?.join('\n') || ''} onChange={(e) => setServiceFormData({...serviceFormData, documents: e.target.value.split('\n').filter(l => l.trim() !== '')})} />
                    </div>
                 </div>
                 
                 <button type="submit" className="w-full py-4 bg-indigo-600 text-white rounded-xl font-black uppercase tracking-widest text-[9px] shadow-xl shadow-indigo-600/20 active:scale-95 transition-all">Save Service Configuration</button>
              </form>
           </div>
        </div>
      )}

      {/* SEPARATE MODAL FOR HARDWARE PRODUCTS */}
      {isProductFormOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-in zoom-in duration-300">
           <div className="w-full max-w-xl bg-white dark:bg-slate-900 rounded-[2rem] p-8 shadow-2xl max-h-[90vh] overflow-y-auto">
              <div className="flex justify-between items-center mb-8 border-b border-slate-100 dark:border-white/5 pb-4">
                <h2 className="text-sm font-black uppercase tracking-[0.2em] text-emerald-600">Inventory Management</h2>
                <button onClick={() => setIsProductFormOpen(false)} className="text-slate-400 hover:text-rose-500">✕</button>
              </div>
              
              <form onSubmit={handleProductSubmit} className="space-y-5">
                 <div className="space-y-1">
                    <label className="text-[8px] font-black uppercase text-slate-400 ml-1">Product Designation</label>
                    <input required className="w-full px-4 py-3 bg-slate-50 dark:bg-white/5 border border-slate-200 rounded-xl outline-none font-bold text-[11px]" value={productFormData.name || ''} onChange={(e) => setProductFormData({...productFormData, name: e.target.value})} />
                 </div>

                 <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1">
                        <label className="text-[8px] font-black uppercase text-slate-400 ml-1">Asset Category</label>
                        <select className="w-full px-4 py-3 bg-slate-50 dark:bg-white/5 border border-slate-200 rounded-xl outline-none text-[11px] font-bold" value={productFormData.category} onChange={(e) => setProductFormData({...productFormData, category: e.target.value as any})}>
                           <option value="Laptop">Laptop System</option>
                           <option value="Printer">Printer Unit</option>
                           <option value="Part">Component / Accessory</option>
                        </select>
                    </div>
                    <div className="space-y-1">
                        <label className="text-[8px] font-black uppercase text-slate-400 ml-1">Condition</label>
                        <select className="w-full px-4 py-3 bg-slate-50 dark:bg-white/5 border border-slate-200 rounded-xl outline-none text-[11px] font-bold" value={productFormData.condition} onChange={(e) => setProductFormData({...productFormData, condition: e.target.value as any})}>
                           <option value="Brand New">Brand New</option>
                           <option value="Like New">Refurbished - Like New</option>
                           <option value="Excellent">Refurbished - Excellent</option>
                           <option value="Good">Used - Good</option>
                        </select>
                    </div>
                 </div>
                 
                 <div className="space-y-1">
                    <label className="text-[8px] font-black uppercase text-slate-400 ml-1">Gallery Links (Comma separated)</label>
                    <textarea rows={2} className="w-full px-4 py-3 bg-slate-50 dark:bg-white/5 border border-slate-200 rounded-xl outline-none text-[9px] font-mono" placeholder="https://..." value={productFormData.images?.join(', ') || ''} onChange={(e) => setProductFormData({...productFormData, images: e.target.value.split(',').map(s => s.trim())})} />
                 </div>

                 <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1">
                        <label className="text-[8px] font-black uppercase text-slate-400 ml-1">Market Price (₹)</label>
                        <input required type="number" className="w-full px-4 py-3 bg-slate-50 dark:bg-white/5 border border-slate-200 rounded-xl outline-none font-black text-emerald-600 text-[11px]" value={productFormData.price || 0} onChange={(e) => setProductFormData({...productFormData, price: Number(e.target.value)})} />
                    </div>
                    <div className="space-y-1">
                        <label className="text-[8px] font-black uppercase text-slate-400 ml-1">Stock Count</label>
                        <input required type="number" className="w-full px-4 py-3 bg-slate-50 dark:bg-white/5 border border-slate-200 rounded-xl outline-none font-bold text-[11px]" value={productFormData.stock || 0} onChange={(e) => setProductFormData({...productFormData, stock: Number(e.target.value)})} />
                    </div>
                 </div>

                 <div className="space-y-1">
                    <label className="text-[8px] font-black uppercase text-slate-400 ml-1">Technical Specifications</label>
                    <input required className="w-full px-4 py-3 bg-slate-50 dark:bg-white/5 border border-slate-200 rounded-xl outline-none text-[11px]" placeholder="i5 8th Gen, 8GB RAM..." value={productFormData.specs || ''} onChange={(e) => setProductFormData({...productFormData, specs: e.target.value})} />
                 </div>
                 
                 <button type="submit" className="w-full py-4 bg-emerald-600 text-white rounded-xl font-black uppercase tracking-widest text-[9px] shadow-xl shadow-emerald-600/20 active:scale-95 transition-all">Confirm Inventory Asset</button>
              </form>
           </div>
        </div>
      )}
    </div>
  );
};

export default Admin;
