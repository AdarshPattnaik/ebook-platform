import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { LogOut, BookOpen, Plus, Home, Menu, X, User as UserIcon } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const Header: React.FC = () => {
  const { user, logout } = useAuth();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  // Handle scroll effect for glassmorphism
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location.pathname]);

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled 
          ? 'bg-slate-950/80 backdrop-blur-md border-b border-white/10 shadow-lg' 
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <nav className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 group">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-brand-500 to-purple-600 flex items-center justify-center shadow-lg shadow-brand-500/30 group-hover:shadow-brand-500/50 transition-all duration-300 group-hover:scale-105">
            <BookOpen size={24} className="text-white" />
          </div>
          <span className="font-bold text-2xl tracking-tight text-gradient">
            EbookHub
          </span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-8">
          <Link 
            to="/" 
            className={`flex items-center gap-2 text-sm font-medium transition-colors hover:text-brand-400 ${
              location.pathname === '/' ? 'text-brand-400' : 'text-slate-300'
            }`}
          >
            <Home size={18} />
            Home
          </Link>

          {user ? (
            <>
              <Link 
                to="/my-books" 
                className={`text-sm font-medium transition-colors hover:text-brand-400 ${
                  location.pathname === '/my-books' ? 'text-brand-400' : 'text-slate-300'
                }`}
              >
                My Books
              </Link>
              
              <Link
                to="/upload-book"
                className="btn-primary py-2 px-4 text-sm"
              >
                <Plus size={18} />
                Upload Book
              </Link>
              
              {/* User Profile / Logout Dropdown */}
              <div className="relative group">
                <div className="flex items-center gap-3 cursor-pointer pl-4 border-l border-white/10">
                  <div className="w-9 h-9 rounded-full bg-slate-800 border border-white/10 flex items-center justify-center text-brand-400 font-semibold group-hover:border-brand-500/50 transition-colors">
                    {user.name.charAt(0).toUpperCase()}
                  </div>
                </div>
                
                {/* Dropdown Menu */}
                <div className="absolute right-0 top-full mt-2 w-48 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 transform origin-top-right group-hover:translate-y-0 translate-y-2">
                  <div className="glass rounded-xl p-2 flex flex-col shadow-2xl">
                    <div className="px-4 py-2 border-b border-white/10 mb-2">
                      <p className="text-sm font-medium text-white truncate">{user.name}</p>
                      <p className="text-xs text-slate-400 truncate">{user.email}</p>
                    </div>
                    <button
                      onClick={logout}
                      className="flex items-center gap-2 w-full text-left px-4 py-2 text-sm text-rose-400 hover:bg-rose-500/10 rounded-lg transition-colors"
                    >
                      <LogOut size={16} />
                      Logout
                    </button>
                  </div>
                </div>
              </div>
            </>
          ) : (
            <div className="flex gap-4 items-center">
              <Link
                to="/login"
                className="text-sm font-medium text-slate-300 hover:text-brand-400 transition-colors"
              >
                Login
              </Link>
              <Link
                to="/register"
                className="btn-primary py-2 px-5 text-sm"
              >
                Sign Up
              </Link>
            </div>
          )}
        </div>

        {/* Mobile Menu Button */}
        <button 
          className="md:hidden text-slate-300 hover:text-white transition-colors"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </nav>

      {/* Mobile Navigation */}
      {isMobileMenuOpen && (
        <div className="md:hidden glass border-t border-white/10 absolute top-full left-0 right-0 animate-slide-down">
          <div className="px-4 py-6 flex flex-col gap-4">
            <Link 
              to="/" 
              className={`flex items-center gap-3 p-3 rounded-xl transition-colors ${
                location.pathname === '/' ? 'bg-brand-500/20 text-brand-400' : 'text-slate-300 hover:bg-white/5'
              }`}
            >
              <Home size={20} />
              Home
            </Link>

            {user ? (
              <>
                <Link 
                  to="/my-books" 
                  className={`flex items-center gap-3 p-3 rounded-xl transition-colors ${
                    location.pathname === '/my-books' ? 'bg-brand-500/20 text-brand-400' : 'text-slate-300 hover:bg-white/5'
                  }`}
                >
                  <BookOpen size={20} />
                  My Books
                </Link>
                <Link
                  to="/upload-book"
                  className="btn-primary justify-start"
                >
                  <Plus size={20} />
                  Upload Book
                </Link>
                
                <div className="h-px bg-white/10 my-2"></div>
                
                <div className="flex items-center gap-3 p-3">
                  <div className="w-10 h-10 rounded-full bg-slate-800 border border-white/10 flex items-center justify-center text-brand-400 font-semibold">
                    {user.name.charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <p className="text-sm font-medium text-white">{user.name}</p>
                    <p className="text-xs text-slate-400">{user.email}</p>
                  </div>
                </div>
                
                <button
                  onClick={logout}
                  className="flex items-center gap-3 p-3 text-rose-400 hover:bg-rose-500/10 rounded-xl transition-colors text-left"
                >
                  <LogOut size={20} />
                  Logout
                </button>
              </>
            ) : (
              <div className="flex flex-col gap-3 pt-2">
                <Link
                  to="/login"
                  className="btn-secondary w-full"
                >
                  Login
                </Link>
                <Link
                  to="/register"
                  className="btn-primary w-full"
                >
                  Sign Up
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
