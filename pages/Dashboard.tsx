
import React, { useContext, useState, useEffect } from 'react';
import { Navigate, Link } from 'react-router-dom';
import { getStoredBookings, getStoredOrders, getStoredProducts, updateUser } from '../services/db';
import { AuthContext } from '../App';
import { Booking, Order, Product } from '../types';

type DashboardTab = 'bookings' | 'orders' | 'profile';

const Dashboard: React.FC = () => {
  const { user, login } = useContext(AuthContext);
  const [activeTab, setActiveTab] = useState<DashboardTab>('bookings');
  const [profileData, setProfileData] = useState({
    name: user?.name || '',
    phone: user?.phone || '',
    address: user?.address || ''
  });
  const [isSaving, setIsSaving] = useState(false);
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    if (user) {
      setBookings(getStoredBookings()
        .filter(b => b.userId === user.id)
        .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()));
      
      setOrders(getStoredOrders()
        .filter(o => o.userId === user.id)
        .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()));

      setProducts(getStoredProducts());

      setProfileData({
        name: user.name,
        phone: user.phone || '',
        address: user.address || ''
      });
    }
  }, [user]);

  if (!user) return <Navigate to="/login" />;

  const getProductImage = (productId: string) => {
    return products.find(p => p.id === productId)?.image || 'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=200&q=80';
  };

  const stats = {
    bookings: bookings.length,
    orders: orders.length,
    isComplete: !!(user.phone && user.address)
  };

  const handleProfileUpdate = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    const updatedUser = { ...user, ...profileData };
    updateUser(updatedUser);
    login(updatedUser);
    setTimeout(() => {
      setIsSaving(false);
    }, 800);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-12 space-y-12 animate-in fade-in duration-700">
      {/* Welcome Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div>
          <h1 className="text-4xl font-black tracking-tight">User <span className="gradient-text">Command Center</span></h1>
          <p className="text-slate-500 font-medium mt-1 italic">Welcome back, {user.name.split(' ')[0]}! Control your digital hub from here.</p>
        </div>
        <div className="flex gap-4">
          <Link to="/services" className="px-6 py-3 glass hover:bg-black/5 dark:hover:bg-white/10 rounded-2xl font-black uppercase tracking-widest text-[10px] transition border border-black/5">
            Book Service
          </Link>
          <Link to="/hardware" className="px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-2xl font-black uppercase tracking-widest text-[10px] transition shadow-xl shadow-indigo-600/30">
            Hardware Store
          </Link>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="glass p-8 rounded-[2.5rem] border border-black/5 dark:border-white/10 shadow-xl space-y-2">
          <p className="text-slate-500 text-[10px] font-black uppercase tracking-widest">Active Bookings</p>
          <div className="flex items-center justify-between">
            <p className="text-5xl font-black">{stats.bookings}</p>
            <span className="text-3xl grayscale opacity-30">🗓️</span>
          </div>
        </div>
        <div className="glass p-8 rounded-[2.5rem] border border-black/5 dark:border-white/10 shadow-xl space-y-2">
          <p className="text-slate-500 text-[10px] font-black uppercase tracking-widest">Store Orders</p>
          <div className="flex items-center justify-between">
            <p className="text-5xl font-black text-indigo-600">{stats.orders}</p>
            <span className="text-3xl grayscale opacity-30">📦</span>
          </div>
        </div>
        <div className={`glass p-8 rounded-[2.5rem] border-2 shadow-xl space-y-2 transition-all ${stats.isComplete ? 'border-emerald-500/20' : 'border-amber-500/30 bg-amber-500/5 animate-pulse'}`}>
          <p className="text-slate-500 text-[10px] font-black uppercase tracking-widest">Profile Status</p>
          <div className="flex items-center justify-between">
            <p className={`text-xl font-black ${stats.isComplete ? 'text-emerald-500' : 'text-amber-500'}`}>
              {stats.isComplete ? 'VERIFIED' : 'ACTION REQUIRED'}
            </p>
            <span className="text-3xl">{stats.isComplete ? '✅' : '⚠️'}</span>
          </div>
          {!stats.isComplete && <p className="text-[9px] font-bold text-amber-600 uppercase tracking-tight">Complete profile to access home page</p>}
        </div>
      </div>

      {/* Main Content Area */}
      <div className="bg-white dark:bg-slate-900 rounded-[3rem] overflow-hidden border border-black/5 dark:border-white/10 shadow-2xl min-h-[500px] flex flex-col">
        {/* Tabs */}
        <div className="flex flex-wrap border-b border-black/5 dark:border-white/5 bg-slate-50/50 dark:bg-white/5">
          {[
            { id: 'bookings', label: 'Service History', icon: '🗓️' },
            { id: 'orders', label: 'My Store Orders', icon: '🛒' },
            { id: 'profile', label: 'Profile Settings', icon: '⚙️' },
          ].map((tab) => (
            <button 
              key={tab.id}
              onClick={() => setActiveTab(tab.id as DashboardTab)}
              className={`flex-1 min-w-[150px] px-8 py-6 text-xs font-black uppercase tracking-widest transition-all flex items-center justify-center gap-3 ${
                activeTab === tab.id 
                ? 'bg-indigo-600 text-white shadow-inner' 
                : 'text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-black/5'
              }`}
            >
              <span>{tab.icon}</span>
              {tab.label}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <div className="p-8 md:p-12 flex-grow">
          {activeTab === 'bookings' && (
            <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
              {bookings.length > 0 ? (
                <div className="overflow-x-auto">
                  <table className="w-full text-left">
                    <thead>
                      <tr className="text-slate-400 text-[10px] font-black uppercase tracking-widest border-b border-black/5">
                        <th className="px-6 py-4">Service Details</th>
                        <th className="px-6 py-4">Schedule</th>
                        <th className="px-6 py-4">Financials</th>
                        <th className="px-6 py-4 text-right">Invoice</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-black/5 dark:divide-white/5">
                      {bookings.map(booking => (
                        <tr key={booking.id} className="hover:bg-black/[0.02] dark:hover:bg-white/[0.02] transition">
                          <td className="px-6 py-6">
                            <p className="font-bold text-lg">{booking.serviceName}</p>
                            <p className="text-[10px] text-slate-500 font-mono">REF: #{booking.id.toUpperCase()}</p>
                          </td>
                          <td className="px-6 py-6">
                            <p className="text-sm font-bold">{booking.date}</p>
                            <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">{booking.time}</p>
                          </td>
                          <td className="px-6 py-6 font-black text-indigo-600">₹{booking.amount}</td>
                          <td className="px-6 py-6 text-right">
                             <Link 
                               to={`/invoice/booking/${booking.id}`}
                               className="px-4 py-2 glass border border-black/5 rounded-xl text-[9px] font-black uppercase tracking-widest hover:bg-black/5 transition"
                             >
                               Get Invoice
                             </Link>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <div className="py-20 text-center space-y-6">
                  <div className="text-6xl grayscale opacity-20">📭</div>
                  <div className="space-y-2">
                    <p className="text-xl font-bold">No Bookings Yet</p>
                    <p className="text-slate-500 text-sm">You haven't booked any online services yet.</p>
                  </div>
                  <Link to="/services" className="inline-block px-8 py-4 bg-indigo-600 text-white rounded-2xl font-black uppercase tracking-widest text-[10px]">Start Booking</Link>
                </div>
              )}
            </div>
          )}

          {activeTab === 'orders' && (
            <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
              {orders.length > 0 ? (
                <div className="overflow-x-auto">
                  <table className="w-full text-left">
                    <thead>
                      <tr className="text-slate-400 text-[10px] font-black uppercase tracking-widest border-b border-black/5">
                        <th className="px-6 py-4">Item & Order ID</th>
                        <th className="px-6 py-4">Purchased On</th>
                        <th className="px-6 py-4">Status</th>
                        <th className="px-6 py-4 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-black/5 dark:divide-white/5">
                      {orders.map(order => (
                        <tr key={order.id} className="hover:bg-black/[0.02] dark:hover:bg-white/[0.02] transition">
                          <td className="px-6 py-6">
                            <div className="flex items-center gap-4">
                              <div className="w-12 h-12 bg-slate-100 dark:bg-white/5 rounded-xl overflow-hidden border border-black/5">
                                <img src={getProductImage(order.productId)} alt="" className="w-full h-full object-cover" />
                              </div>
                              <div>
                                <p className="font-bold text-lg leading-tight">{order.productName}</p>
                                <p className="text-[10px] text-indigo-500 font-mono">{order.id}</p>
                              </div>
                            </div>
                          </td>
                          <td className="px-6 py-6 text-sm font-bold text-slate-500">
                            {new Date(order.createdAt).toLocaleDateString()}
                          </td>
                          <td className="px-6 py-6">
                            <span className={`px-4 py-1.5 rounded-full text-[9px] font-black uppercase tracking-widest ${
                              order.orderStatus === 'Delivered' ? 'bg-emerald-500 text-white' :
                              order.orderStatus === 'Cancelled' ? 'bg-rose-500 text-white' :
                              'bg-slate-800 text-white'
                            }`}>
                              {order.orderStatus}
                            </span>
                          </td>
                          <td className="px-6 py-6 text-right">
                             <Link 
                               to={`/invoice/order/${order.id}`}
                               className="px-4 py-2 glass border border-black/5 rounded-xl text-[9px] font-black uppercase tracking-widest hover:bg-black/5 transition"
                             >
                               Get Invoice
                             </Link>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <div className="py-20 text-center space-y-6">
                  <div className="text-6xl grayscale opacity-20">🛒</div>
                  <div className="space-y-2">
                    <p className="text-xl font-bold">Your Cart is Empty</p>
                    <p className="text-slate-500 text-sm">Find the best Laptops and Printers in our store.</p>
                  </div>
                  <Link to="/hardware" className="inline-block px-8 py-4 bg-indigo-600 text-white rounded-2xl font-black uppercase tracking-widest text-[10px]">Explore Store</Link>
                </div>
              )}
            </div>
          )}

          {activeTab === 'profile' && (
            <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 space-y-12">
              <div className="p-8 bg-indigo-600/5 rounded-3xl border border-indigo-600/10 flex items-start gap-4">
                <span className="text-2xl">💡</span>
                <div>
                  <h4 className="font-bold text-indigo-600">Pro Tip</h4>
                  <p className="text-sm text-slate-600 dark:text-slate-400 font-medium leading-relaxed">
                    Keep your contact information updated. We use this data to generate your **official invoices** and pre-fill your **WhatsApp inquiries** for lightning-fast support.
                  </p>
                </div>
              </div>

              <form onSubmit={handleProfileUpdate} className="max-w-3xl grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">Official Name</label>
                  <input 
                    required
                    type="text" 
                    className="w-full px-6 py-4 bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-2xl focus:border-indigo-600 focus:ring-4 focus:ring-indigo-600/5 outline-none font-bold transition-all dark:text-white"
                    value={profileData.name}
                    onChange={(e) => setProfileData({...profileData, name: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">Contact Number</label>
                  <input 
                    required
                    type="tel" 
                    placeholder="E.g. 7491021576"
                    className="w-full px-6 py-4 bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-2xl focus:border-indigo-600 focus:ring-4 focus:ring-indigo-600/5 outline-none font-bold transition-all dark:text-white"
                    value={profileData.phone}
                    onChange={(e) => setProfileData({...profileData, phone: e.target.value})}
                  />
                </div>
                <div className="col-span-full space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">Complete Delivery Address</label>
                  <textarea 
                    required
                    rows={4}
                    placeholder="House No, Landmark, Area, Tatisilwai, Ranchi, Jharkhand..."
                    className="w-full px-6 py-4 bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-2xl focus:border-indigo-600 focus:ring-4 focus:ring-indigo-600/5 outline-none font-bold transition-all dark:text-white"
                    value={profileData.address}
                    onChange={(e) => setProfileData({...profileData, address: e.target.value})}
                  ></textarea>
                </div>
                <div className="col-span-full flex items-center justify-between pt-4">
                   <div className="flex items-center gap-2">
                      <div className={`w-3 h-3 rounded-full ${stats.isComplete ? 'bg-emerald-500' : 'bg-amber-500'}`}></div>
                      <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">Profile {stats.isComplete ? 'Ready' : 'Incomplete'}</span>
                   </div>
                   <button 
                    type="submit" 
                    disabled={isSaving}
                    className="px-12 py-5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-[2rem] font-black uppercase tracking-widest text-xs transition shadow-2xl shadow-indigo-600/30 disabled:opacity-50 flex items-center gap-3"
                  >
                    {isSaving ? (
                      <>
                        <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                        Updating...
                      </>
                    ) : 'Save Changes'}
                  </button>
                </div>
              </form>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
