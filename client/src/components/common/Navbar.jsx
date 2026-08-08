import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { GiLotus } from 'react-icons/gi';
import { FaHome, FaUser, FaUserPlus, FaSpa } from 'react-icons/fa';

const Navbar = () => {
  const location = useLocation();
  const [progress, setProgress] = useState(0);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);


  const isAuthPage = location?.pathname === '/login' || location?.pathname === '/signup';
  if (isAuthPage) return null;

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
      setProgress(Math.min(100, progress));
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

 const navItems = [
  { path: '/', label: 'Home', icon: <FaHome /> },
  { path: '/progress', label: 'Progress', icon: <FaSpa /> },
];

  const getLinkColor = (path) => {
    const isActive = location.pathname === path;
    return isActive 
      ? 'bg-bodhi-gold text-bodhi-navy-deep' 
      : 'text-white/70 hover:text-white hover:bg-white/10';
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-bodhi-navy-deep shadow-lg border-b border-bodhi-gold/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          
          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-8 h-8 bg-bodhi-gold rounded-full flex items-center justify-center transition-transform duration-300 group-hover:scale-110">
              <GiLotus className="text-bodhi-navy-deep" size={20} />
            </div>
            <span className="text-xl font-serif font-bold text-white">
              <span className="text-bodhi-gold">Bodhi</span>
              <span>Mind</span>
            </span>
            <span className="hidden md:inline text-xs text-bodhi-gold/60 ml-2">
              {Math.round(progress)}% complete
            </span>
          </Link>

          
          <div className="hidden md:flex items-center gap-1">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 flex items-center gap-2 ${getLinkColor(item.path)}`}
              >
                <span className="text-lg">{item.icon}</span>
                {item.label}
              </Link>
            ))}
            
            
            <div className="w-px h-8 bg-white/10 mx-2" />
            

            <Link
              to="/login"
              className="px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 flex items-center gap-2 text-white/70 hover:text-white hover:bg-white/10"
            >
              <FaUser className="text-sm" />
              Sign In
            </Link>
            <Link
              to="/signup"
              className="px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 flex items-center gap-2 bg-bodhi-gold text-bodhi-navy-deep hover:bg-white hover:scale-105 shadow-lg shadow-bodhi-gold/30"
            >
              <FaUserPlus className="text-sm" />
              Get Started
            </Link>
          </div>

          
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden text-white p-2 rounded-lg transition hover:bg-white/10"
            aria-label="Toggle menu"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {isMobileMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        
        {isMobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-white/10">
            <div className="flex flex-col gap-2">
              {navItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`px-4 py-3 rounded-lg text-sm font-medium transition flex items-center gap-3 ${getLinkColor(item.path)}`}
                >
                  <span className="text-xl">{item.icon}</span>
                  {item.label}
                </Link>
              ))}
              

              <div className="border-t border-white/10 pt-4 mt-2">
                <Link
                  to="/login"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="px-4 py-3 rounded-lg text-sm font-medium transition flex items-center gap-3 text-white/70 hover:text-white hover:bg-white/10"
                >
                  <FaUser className="text-lg" />
                  Sign In
                </Link>
                <Link
                  to="/signup"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="px-4 py-3 rounded-lg text-sm font-medium transition flex items-center gap-3 bg-bodhi-gold text-bodhi-navy-deep hover:bg-white"
                >
                  <FaUserPlus className="text-lg" />
                  Get Started
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>

      
      <div className="h-0.5 bg-white/10">
        <div 
          className="h-full bg-linear-to-r from-bodhi-gold to-bodhi-gold-light transition-all duration-300"
          style={{ width: `${Math.round(progress)}%` }}
        />
      </div>
    </nav>
  );
};

export default Navbar;