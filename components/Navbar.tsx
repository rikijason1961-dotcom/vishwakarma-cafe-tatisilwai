
import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ThemeContext, AuthContext } from '../App';

const Navbar: React.FC = () => {
  const navigate = useNavigate();
  const { user, logout } = useContext(AuthContext);
  const { isDark, toggleTheme } = useContext(ThemeContext);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="sticky top-0 z-50 glass border-b border-black/5 dark:border-white/10 px-4 py-3">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        {/* Replaced logo image with branding text */}
        <Link to="/" className="flex items-center group">
          <span className="font-bold text-xl tracking-tighter">
            Vishwakarma <span className="gradient-text">Computer</span>
          </span>
        </Link>

        <div className="hidden lg:flex items-center space-x-8">
          <Link to="/" className="text-[11px] font-black uppercase tracking-widest hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Home</Link>
          <Link to="/services" className="text-[11px] font-black uppercase tracking-widest hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Services</Link>
          <Link to="/hardware" className="text-[11px] font-black uppercase tracking-widest hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors flex items-center gap-1.5">
            Hardware <span className="text-[8px] bg-indigo-600/10 text-indigo-600 px-1.5 py-0.5 rounded-md font-black">NEW</span>
          </Link>
          <Link to="/about" className="text-[11px] font-black uppercase tracking-widest hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">About</Link>
          <Link to="/contact" className="text-[11px] font-black uppercase tracking-widest hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Contact</Link>
        </div>

        <div className="flex items-center space-x-4">
          <button 
            onClick={toggleTheme}
            className="p-2.5 rounded-2xl glass hover:bg-black/5 dark:hover:bg-white/10 transition-all border border-black/5 dark:border-white/10"
            title={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
          >
            {isDark ? (
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-yellow-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364-6.364l-.707.707M6.343 17.657l-.707.707m12.728 0l-.707-.707M6.343 6.364l-.707-.707M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
            ) : (
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-indigo-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
              </svg>
            )}
          </button>

          {user ? (
            <div className="flex items-center space-x-3">
              <Link 
                to={user.role === 'admin' ? '/admin' : '/dashboard'} 
                className={`text-[9px] font-black uppercase tracking-widest ${user.role === 'admin' ? 'text-amber-500' : 'text-indigo-600 dark:text-indigo-400'}`}
              >
                {user.role === 'admin' ? 'Terminal' : `Hub: ${user.name.split(' ')[0]}`}
              </Link>
              <button 
                onClick={handleLogout}
                className="p-2 hover:text-rose-500 transition-colors"
                title="Logout"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                </svg>
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <Link 
                to="/login" 
                className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-2xl font-black text-[9px] uppercase tracking-[0.15em] transition shadow-lg shadow-indigo-600/20 active:scale-95"
              >
                Login
              </Link>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
