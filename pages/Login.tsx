
import React, { useState, useContext, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { getStoredUsers, saveUser, updateUser } from '../services/db';
import { AuthContext } from '../App';
import { sendPasswordResetEmail } from '../services/notifications';

type AuthMode = 'user' | 'admin' | 'forgot';

const Login: React.FC = () => {
  const [authMode, setAuthMode] = useState<AuthMode>('user');
  const [isLogin, setIsLogin] = useState(true);
  const [resetStep, setResetStep] = useState<'email' | 'code' | 'new-password'>('email');
  const [resetCode, setResetCode] = useState('');
  const [generatedCode, setGeneratedCode] = useState('');
  const [targetUserEmail, setTargetUserEmail] = useState('');
  
  const [error, setError] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { user, login } = useContext(AuthContext);
  const redirect = searchParams.get('redirect');

  useEffect(() => {
    if (user) {
      if (user.role === 'admin') {
        navigate('/admin');
      } else {
        if (redirect && redirect.includes('booking')) {
          navigate('/booking' + (redirect.includes('?') ? redirect.split('?')[1] : ''));
          return;
        }
        if (redirect && redirect.includes('checkout')) {
          navigate('/' + redirect);
          return;
        }
        const isProfileComplete = !!(user.phone && user.address);
        if (isProfileComplete) {
          navigate('/');
        } else {
          navigate('/dashboard');
        }
      }
    }
  }, [user, navigate, redirect]);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    adminId: '',
    adminSecret: ''
  });

  const handleUserSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccessMsg(null);
    const users = getStoredUsers();

    if (isLogin) {
      const userFound = users.find(u => u.email === formData.email && u.password === formData.password && u.role === 'user');
      if (userFound) {
        if (userFound.isBlocked) {
          setError('Account suspended. Contact support.');
          return;
        }
        login(userFound);
      } else {
        setError('Invalid email or password combination.');
      }
    } else {
      if (users.some(u => u.email === formData.email)) {
        setError('Email already registered.');
        return;
      }
      const newUser = {
        id: Math.random().toString(36).substr(2, 9),
        name: formData.name,
        email: formData.email,
        password: formData.password,
        role: 'user' as const
      };
      saveUser(newUser);
      setIsLogin(true);
      setSuccessMsg('Signup successful! Please login.');
    }
  };

  const handleAdminSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (formData.adminId === 'riki.jason1961@gmail.com' && formData.adminSecret === 'Riki@7677903296') {
      const adminUser = {
        id: 'admin-001',
        name: 'Super Admin',
        email: 'riki.jason1961@gmail.com',
        role: 'admin' as const
      };
      login(adminUser);
    } else {
      setError('Unauthorized Terminal Access Attempt.');
    }
  };

  const handleForgotRequest = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setIsLoading(true);
    
    const users = getStoredUsers();
    const foundUser = users.find(u => u.email === formData.email && u.role === 'user');
    
    if (!foundUser) {
      setError('No account found with this email.');
      setIsLoading(false);
      return;
    }

    const code = Math.floor(100000 + Math.random() * 900000).toString();
    setGeneratedCode(code);
    setTargetUserEmail(formData.email);
    
    const sent = await sendPasswordResetEmail(foundUser, code);
    if (sent) {
      setSuccessMsg(`Email dispatched! Check the floating Digital Inbox for your OTP.`);
      setResetStep('code');
    } else {
      setError('Service busy. Failed to generate reset code.');
    }
    setIsLoading(false);
  };

  const handleVerifyCode = (e: React.FormEvent) => {
    e.preventDefault();
    if (resetCode === generatedCode) {
      setResetStep('new-password');
      setError(null);
      setSuccessMsg('Verification successful! Create your new password.');
    } else {
      setError('Invalid 6-digit OTP. Please check your simulated inbox.');
    }
  };

  const handleResetPassword = (e: React.FormEvent) => {
    e.preventDefault();
    const users = getStoredUsers();
    const userIndex = users.findIndex(u => u.email === targetUserEmail);
    
    if (userIndex !== -1) {
      users[userIndex].password = formData.password;
      updateUser(users[userIndex]);
      setSuccessMsg('Success! Your password is now updated. You can login.');
      setAuthMode('user');
      setIsLogin(true);
      setResetStep('email');
      setResetCode('');
    } else {
      setError('Critical Error: Could not update profile.');
    }
  };

  return (
    <div className="min-h-[90vh] flex items-center justify-center px-4 py-12 bg-slate-50 dark:bg-slate-950">
      <div className={`w-full max-w-[1000px] flex flex-col md:flex-row rounded-[3rem] overflow-hidden shadow-2xl transition-all duration-700 border ${
        authMode === 'admin' ? 'border-rose-500/30 bg-slate-950' : 
        authMode === 'forgot' ? 'border-amber-500/30 bg-slate-50 dark:bg-slate-900' : 
        'border-white bg-white dark:bg-slate-900'
      }`}>
        
        {/* Left Side: Branding */}
        <div className={`w-full md:w-1/2 p-12 flex flex-col justify-between relative overflow-hidden transition-colors duration-700 ${
          authMode === 'admin' ? 'bg-rose-600' : 
          authMode === 'forgot' ? 'bg-amber-500' :
          'bg-indigo-600'
        }`}>
          <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
            <div className="absolute top-[-10%] left-[-10%] w-full h-full bg-white rounded-full blur-[100px]"></div>
          </div>
          
          <div className="relative z-10">
            {/* Branding Text replacing the logo image */}
            <div className="flex items-center justify-center w-16 h-16 bg-white rounded-2xl mb-8 shadow-xl">
               <span className={`font-black text-2xl ${authMode === 'admin' ? 'text-rose-600' : authMode === 'forgot' ? 'text-amber-500' : 'text-indigo-600'}`}>VC</span>
            </div>
            <h2 className="text-4xl font-black text-white leading-tight">
              {authMode === 'admin' ? 'Restricted Terminal' : 
               authMode === 'forgot' ? 'Security Recovery' :
               'Welcome to Vishwakarma Computer'}
            </h2>
            <p className="text-white/70 mt-4 font-medium leading-relaxed">
              {authMode === 'admin' 
                ? 'Authorized personnel only. Secure encrypted tunnel active.' 
                : authMode === 'forgot'
                ? 'Real-time OTP verification system initiated. Check your digital inbox on the right.'
                : 'Access your documents, check order status, and book new services in seconds.'}
            </p>
          </div>

          <div className="relative z-10 pt-12">
            <div className="flex bg-white/10 backdrop-blur-md p-1.5 rounded-2xl">
              <button 
                onClick={() => { setAuthMode('user'); setResetStep('email'); }}
                className={`flex-1 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${
                  authMode === 'user' ? 'bg-white text-indigo-600 shadow-xl' : 'text-white/60 hover:text-white'
                }`}
              >
                User Login
              </button>
              <button 
                onClick={() => setAuthMode('admin')}
                className={`flex-1 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${
                  authMode === 'admin' ? 'bg-white text-rose-600 shadow-xl' : 'text-white/60 hover:text-white'
                }`}
              >
                Admin Area
              </button>
            </div>
          </div>
        </div>

        {/* Right Side: Forms */}
        <div className="w-full md:w-1/2 p-12 md:p-16 flex flex-col justify-center">
          {error && (
            <div className="mb-6 p-4 bg-rose-500/10 text-rose-500 rounded-2xl text-[10px] font-black uppercase tracking-widest flex items-center gap-3 animate-in fade-in duration-300">
              <span className="text-lg">⚠️</span> {error}
            </div>
          )}
          {successMsg && (
            <div className="mb-6 p-4 bg-emerald-500/10 text-emerald-500 rounded-2xl text-[10px] font-black uppercase tracking-widest flex items-center gap-3 animate-in fade-in duration-300">
              <span className="text-lg">✅</span> {successMsg}
            </div>
          )}

          {authMode === 'user' ? (
            <div className="space-y-8 animate-in fade-in slide-in-from-right-4 duration-500">
              <div>
                <h3 className="text-3xl font-black text-slate-900 dark:text-white">{isLogin ? 'Authenticate' : 'Register Account'}</h3>
                <p className="text-slate-500 text-sm font-medium mt-1">Enter your details to access the Vishwakarma Hub.</p>
              </div>

              <form onSubmit={handleUserSubmit} className="space-y-5">
                {!isLogin && (
                  <div className="space-y-1">
                    <label className="text-[10px] font-black uppercase text-slate-400 ml-1">Full Name</label>
                    <input required type="text" className="w-full px-5 py-4 bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-2xl focus:border-indigo-600 outline-none font-bold transition-all dark:text-white" value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} />
                  </div>
                )}
                <div className="space-y-1">
                  <label className="text-[10px] font-black uppercase text-slate-400 ml-1">Email Address</label>
                  <input required type="email" className="w-full px-5 py-4 bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-2xl focus:border-indigo-600 outline-none font-bold transition-all dark:text-white" value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})} />
                </div>
                <div className="space-y-1">
                  <div className="flex justify-between items-center mb-1">
                    <label className="text-[10px] font-black uppercase text-slate-400 ml-1">Password</label>
                    {isLogin && (
                      <button type="button" onClick={() => { setAuthMode('forgot'); setError(null); setSuccessMsg(null); }} className="text-[10px] font-black uppercase tracking-widest text-indigo-600 hover:underline">Forgot?</button>
                    )}
                  </div>
                  <input required type="password" placeholder="••••••••" className="w-full px-5 py-4 bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-2xl focus:border-indigo-600 outline-none font-bold transition-all dark:text-white" value={formData.password} onChange={(e) => setFormData({...formData, password: e.target.value})} />
                </div>
                <button type="submit" className="w-full py-5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-2xl font-black uppercase tracking-widest text-xs shadow-2xl shadow-indigo-600/30 transition transform active:scale-95">
                  {isLogin ? 'Establish Connection' : 'Register Hub Profile'}
                </button>
              </form>

              <div className="text-center pt-4 border-t border-black/5 dark:border-white/5">
                <button onClick={() => { setIsLogin(!isLogin); setError(null); setSuccessMsg(null); }} className="text-[10px] font-black uppercase tracking-widest text-slate-400 hover:text-indigo-600 transition">
                  {isLogin ? "No account? Create one" : "Already registered? Login"}
                </button>
              </div>
            </div>
          ) : authMode === 'forgot' ? (
            <div className="space-y-8 animate-in fade-in slide-in-from-right-4 duration-500">
              <div className="flex justify-between items-center">
                <div>
                  <h3 className="text-3xl font-black text-amber-600">Recovery</h3>
                  <p className="text-slate-500 text-sm font-medium mt-1">
                    {resetStep === 'email' ? 'Identification' : 
                     resetStep === 'code' ? 'Verification' :
                     'Finalization'}
                  </p>
                </div>
                <div className="flex gap-1">
                  <div className={`w-8 h-1 rounded-full ${resetStep === 'email' ? 'bg-amber-500' : 'bg-slate-200'}`}></div>
                  <div className={`w-8 h-1 rounded-full ${resetStep === 'code' ? 'bg-amber-500' : 'bg-slate-200'}`}></div>
                  <div className={`w-8 h-1 rounded-full ${resetStep === 'new-password' ? 'bg-amber-500' : 'bg-slate-200'}`}></div>
                </div>
              </div>

              {resetStep === 'email' && (
                <form onSubmit={handleForgotRequest} className="space-y-5">
                   <div className="space-y-1">
                    <label className="text-[10px] font-black uppercase text-slate-400 ml-1">Registered Email</label>
                    <input required type="email" placeholder="user@example.com" className="w-full px-5 py-4 bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-2xl focus:border-amber-500 outline-none font-bold transition-all dark:text-white" value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})} />
                  </div>
                  <button disabled={isLoading} type="submit" className="w-full py-5 bg-amber-600 hover:bg-amber-700 text-white rounded-2xl font-black uppercase tracking-widest text-xs shadow-xl shadow-amber-600/30 transition flex items-center justify-center gap-2">
                    {isLoading ? 'Searching...' : 'Request OTP Code'}
                  </button>
                </form>
              )}

              {resetStep === 'code' && (
                <form onSubmit={handleVerifyCode} className="space-y-5">
                   <div className="space-y-4">
                    <label className="text-[10px] font-black uppercase text-slate-400 text-center block">Enter 6-Digit Code</label>
                    <div className="flex justify-center">
                      <input 
                        required 
                        type="text" 
                        maxLength={6} 
                        placeholder="000000" 
                        className="w-full text-center text-4xl tracking-[0.5em] px-5 py-6 bg-slate-50 dark:bg-white/5 border-2 border-amber-500/50 rounded-3xl focus:border-amber-500 outline-none font-black transition-all dark:text-white shadow-inner" 
                        value={resetCode} 
                        onChange={(e) => setResetCode(e.target.value.replace(/[^0-9]/g, ''))} 
                      />
                    </div>
                  </div>
                  <button type="submit" className="w-full py-5 bg-amber-600 hover:bg-amber-700 text-white rounded-2xl font-black uppercase tracking-widest text-xs shadow-xl shadow-amber-600/30 transition">
                    Verify Identity
                  </button>
                  <button type="button" onClick={() => setResetStep('email')} className="w-full text-[10px] font-black uppercase text-slate-400 hover:text-indigo-600">Didn't get it? Try again</button>
                </form>
              )}

              {resetStep === 'new-password' && (
                <form onSubmit={handleResetPassword} className="space-y-5">
                   <div className="space-y-1">
                    <label className="text-[10px] font-black uppercase text-slate-400 ml-1">New Hub Password</label>
                    <input required type="password" placeholder="••••••••" className="w-full px-5 py-4 bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-2xl focus:border-emerald-500 outline-none font-bold transition-all dark:text-white" value={formData.password} onChange={(e) => setFormData({...formData, password: e.target.value})} />
                  </div>
                  <button type="submit" className="w-full py-5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-2xl font-black uppercase tracking-widest text-xs shadow-xl shadow-emerald-600/30 transition">
                    Update & Finalize
                  </button>
                </form>
              )}

              <div className="text-center pt-4 border-t border-black/5 dark:border-white/5">
                <button onClick={() => { setAuthMode('user'); setResetStep('email'); setError(null); setSuccessMsg(null); }} className="text-[10px] font-black uppercase tracking-widest text-slate-400 hover:text-indigo-600 transition">
                  Return to Hub Login
                </button>
              </div>
            </div>
          ) : (
            <div className="space-y-8 animate-in fade-in slide-in-from-right-4 duration-500">
              <div>
                <h3 className="text-3xl font-black text-rose-500">Terminal Access</h3>
                <p className="text-slate-400 text-sm font-medium mt-1">Authorized personnel only beyond this point.</p>
              </div>

              <form onSubmit={handleAdminSubmit} className="space-y-6">
                <div className="space-y-1">
                  <label className="text-[10px] font-black uppercase text-slate-500 ml-1">Admin ID</label>
                  <input required type="email" className="w-full px-6 py-4 bg-white/5 border border-white/10 rounded-2xl focus:border-rose-500 outline-none font-bold text-white transition-all" value={formData.adminId} onChange={(e) => setFormData({...formData, adminId: e.target.value})} />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-black uppercase text-slate-500 ml-1">Security Token</label>
                  <input required type="password" placeholder="••••••••" className="w-full px-6 py-4 bg-white/5 border border-white/10 rounded-2xl focus:border-rose-500 outline-none font-bold text-white transition-all" value={formData.adminSecret} onChange={(e) => setFormData({...formData, adminSecret: e.target.value})} />
                </div>
                <button type="submit" className="w-full py-5 bg-rose-600 hover:bg-rose-700 text-white rounded-2xl font-black uppercase tracking-widest text-xs shadow-2xl shadow-rose-900/40 transition transform active:scale-95">
                  Establish Admin Session
                </button>
              </form>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Login;
