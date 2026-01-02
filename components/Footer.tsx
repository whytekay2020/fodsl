
import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Facebook, Twitter, Instagram, Heart } from 'lucide-react';
import { NAV_LINKS } from '../constants';
import Button from './UI/Button';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 text-slate-300 pt-16 pb-8">
      <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
        {/* Brand */}
        <div className="space-y-6">
          <Link to="/" className="flex items-center space-x-2">
            <Heart className="w-8 h-8 text-fodsl-accent fill-current" />
            <span className="text-2xl font-serif font-bold text-white">FoDSL</span>
          </Link>
          <p className="text-sm leading-relaxed">
            Friends of Diabetes Sierra Leone (FoDSL) is a dedicated charity working to improve health outcomes through awareness, testing, and community support since 2013.
          </p>
          <div className="flex space-x-4">
            <a href="https://www.facebook.com/friendsofdiabetessl" target="_blank" rel="noopener noreferrer" className="hover:text-fodsl-accent transition-colors" aria-label="Facebook"><Facebook size={20} /></a>
            <a href="#" className="hover:text-fodsl-accent transition-colors" aria-label="Twitter"><Twitter size={20} /></a>
            <a href="https://www.instagram.com/friendsofdiabetessl" target="_blank" rel="noopener noreferrer" className="hover:text-fodsl-accent transition-colors" aria-label="Instagram"><Instagram size={20} /></a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-white font-bold mb-6 text-lg">Explore</h3>
          <ul className="space-y-4">
            {NAV_LINKS.map((link) => (
              <li key={link.path}>
                <Link to={link.path} className="hover:text-fodsl-accent transition-colors text-sm">
                  {link.name}
                </Link>
              </li>
            ))}
            <li><Link to="/donate" className="hover:text-fodsl-accent transition-colors text-sm">Support Our Work</Link></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h3 className="text-white font-bold mb-6 text-lg">Contact Info</h3>
          <ul className="space-y-4 text-sm">
            <li className="flex items-start space-x-3">
              <MapPin className="w-5 h-5 text-fodsl-accent shrink-0 mt-0.5" />
              <span>17 SOS Drive, Malama, Freetown, Sierra Leone</span>
            </li>
            <li className="flex items-start space-x-3">
              <Phone className="w-5 h-5 text-fodsl-accent shrink-0 mt-0.5" />
              <div className="flex flex-col">
                <a href="tel:+23278731505" className="hover:text-fodsl-accent transition-colors">+232-78-731-505</a>
                <a href="tel:+442076355082" className="hover:text-fodsl-accent transition-colors">+44 (0) 207 635 5082</a>
              </div>
            </li>
            <li className="flex items-center space-x-3">
              <Mail className="w-5 h-5 text-fodsl-accent shrink-0" />
              <a href="mailto:info@fodsl.org" className="hover:text-fodsl-accent transition-colors">info@fodsl.org</a>
            </li>
          </ul>
        </div>

        {/* Newsletter / Charity Numbers */}
        <div>
          <h3 className="text-white font-bold mb-6 text-lg">Registration</h3>
          <div className="space-y-4 text-xs leading-relaxed text-slate-400">
            <div className="p-4 bg-slate-800/50 rounded-xl border border-slate-800">
              <p className="mb-2 text-slate-300 font-semibold">UK Charity No. 1169887</p>
              <p className="text-slate-300 font-semibold">Sierra Leone Charity No. 059</p>
            </div>
            <p>Your support helps us maintain mobile clinics and provide life-saving education across Sierra Leone.</p>
            <Link to="/donate">
              <Button variant="accent" size="sm" fullWidth className="mt-2">Donate Today</Button>
            </Link>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 mt-16 pt-8 border-t border-slate-800 text-center text-xs">
        <p className="text-slate-400">© 2024 Friends of Diabetes Sierra Leone. All rights reserved.</p>
        <div className="mt-4 flex justify-center space-x-6">
          <a href="#" className="hover:underline hover:text-fodsl-accent">Privacy Policy</a>
          <a href="#" className="hover:underline hover:text-fodsl-accent">Terms of Service</a>
          <a href="#" className="hover:underline hover:text-fodsl-accent">Accessibility Statement</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
