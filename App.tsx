
import React, { useState, useEffect, createContext } from 'react';
import { HashRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Services from './pages/Services';
import ServiceDetail from './pages/ServiceDetail';
import HardwareStore from './pages/HardwareStore';
import Checkout from './pages/Checkout';
import Invoice from './pages/Invoice';
import Booking from './pages/Booking';
import About from './pages/About';
import Contact from './pages/Contact';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Admin from './pages/Admin';
import EmailSimulator from './components/EmailSimulator';
import { User } from './types';
import { getCurrentUser, setCurrentUser as saveUserToStorage } from './services/db';

interface ThemeContextType {
  isDark: boolean;
  toggleTheme: () => void;
}

interface AuthContextType {
  user: User | null;
  login: (user: User) => void;
  logout: () => void;
}

export const ThemeContext = createContext<ThemeContextType>({
  isDark: false,
  toggleTheme: () => {},
});

export const AuthContext = createContext<AuthContextType>({
  user: null,
  login: () => {},
  logout: () => {},
});

const App: React.FC = () => {
  const [isDark, setIsDark] = useState(() => {
    const saved = localStorage.getItem('vk_theme');
    return saved ? saved === 'dark' : false;
  });

  const [user, setUser] = useState<User | null>(() => getCurrentUser());

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('vk_theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('vk_theme', 'light');
    }
  }, [isDark]);

  const toggleTheme = () => setIsDark(!isDark);

  const login = (userData: User) => {
    saveUserToStorage(userData);
    setUser(userData);
  };

  const logout = () => {
    saveUserToStorage(null);
    setUser(null);
  };

  return (
    <ThemeContext.Provider value={{ isDark, toggleTheme }}>
      <AuthContext.Provider value={{ user, login, logout }}>
        <Router>
          <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-200 transition-colors duration-300">
            <Navbar />
            <main className="flex-grow">
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/services" element={<Services />} />
                <Route path="/service/:id" element={<ServiceDetail />} />
                <Route path="/hardware" element={<HardwareStore />} />
                <Route path="/checkout/:productId" element={<Checkout />} />
                <Route path="/invoice/:type/:id" element={<Invoice />} />
                <Route path="/booking" element={<Booking />} />
                <Route path="/about" element={<About />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/login" element={<Login />} />
                <Route path="/dashboard" element={user ? <Dashboard /> : <Navigate to="/login" />} />
                <Route path="/admin" element={user?.role === 'admin' ? <Admin /> : <Navigate to="/login" />} />
                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </main>
            <Footer />
            <EmailSimulator />
          </div>
        </Router>
      </AuthContext.Provider>
    </ThemeContext.Provider>
  );
};

export default App;
