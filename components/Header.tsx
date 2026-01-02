
import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Heart } from 'lucide-react';
import { NAV_LINKS } from '../constants';
import Button from './UI/Button';

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md shadow-sm">
      <div className="container mx-auto px-4 h-20 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center space-x-2 group">
          <div className="w-10 h-10 bg-fodsl-teal rounded-lg flex items-center justify-center text-white group-hover:bg-fodsl-tealLight transition-colors">
            <Heart className="w-6 h-6 fill-current" />
          </div>
          <div>
            <h1 className="text-xl font-bold font-serif leading-none text-fodsl-teal">FoDSL</h1>
            <p className="text-[10px] uppercase tracking-wider text-slate-500 font-bold">Friends of Diabetes SL</p>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center space-x-8">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`text-sm font-semibold transition-colors hover:text-fodsl-accent ${
                isActive(link.path) ? 'text-fodsl-teal' : 'text-slate-600'
              }`}
            >
              {link.name}
            </Link>
          ))}
          <Link to="/donate">
            <Button variant="accent" size="sm">Donate Now</Button>
          </Link>
        </nav>

        {/* Mobile Toggle */}
        <button 
          className="lg:hidden p-2 text-slate-600 focus:outline-none"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label="Toggle Menu"
        >
          {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="lg:hidden bg-white border-t border-slate-100 py-4 px-4 shadow-xl">
          <div className="flex flex-col space-y-4">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`text-base font-medium py-2 ${
                  isActive(link.path) ? 'text-fodsl-teal border-l-4 border-fodsl-teal pl-3' : 'text-slate-600'
                }`}
                onClick={() => setIsMenuOpen(false)}
              >
                {link.name}
              </Link>
            ))}
            <Link to="/donate" onClick={() => setIsMenuOpen(false)}>
              <Button variant="accent" fullWidth>Donate Now</Button>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
