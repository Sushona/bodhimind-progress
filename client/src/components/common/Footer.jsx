/**
 * Footer Component - Enhanced visibility with better contrast
 * @module components/common/Footer
 */

import React from 'react';
import { GiLotus } from 'react-icons/gi';
import { FaHeart, FaFacebook, FaTwitter, FaInstagram, FaYoutube } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="bg-bodhi-navy-deep border-t border-bodhi-gold/20">
      <div className="max-w-7xl mx-auto px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-bodhi-gold rounded-full flex items-center justify-center">
                <GiLotus className="text-bodhi-navy-deep text-xl" />
              </div>
              <span className="text-xl font-serif font-bold">
                <span className="text-bodhi-gold">Bodhi</span>
                <span className="text-white">Mind</span>
              </span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Transforming a 30-minute visit into a meaningful spiritual journey through 
              GPS-guided exploration and sacred connections.
            </p>
            <div className="flex items-center gap-4 mt-4">
              <a href="#" className="text-gray-400 hover:text-bodhi-gold transition text-lg">
                <FaFacebook />
              </a>
              <a href="#" className="text-gray-400 hover:text-bodhi-gold transition text-lg">
                <FaTwitter />
              </a>
              <a href="#" className="text-gray-400 hover:text-bodhi-gold transition text-lg">
                <FaInstagram />
              </a>
              <a href="#" className="text-gray-400 hover:text-bodhi-gold transition text-lg">
                <FaYoutube />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-serif text-lg mb-4">The Path</h4>
            <ul className="space-y-2.5">
              <li>
                <a href="/journey" className="text-gray-400 hover:text-bodhi-gold transition text-sm flex items-center gap-2">
                  <span className="w-1 h-1 bg-bodhi-gold/30 rounded-full" />
                  Begin Journey
                </a>
              </li>
              <li>
                <a href="/guide" className="text-gray-400 hover:text-bodhi-gold transition text-sm flex items-center gap-2">
                  <span className="w-1 h-1 bg-bodhi-gold/30 rounded-full" />
                  GPS Guide
                </a>
              </li>
              <li>
                <a href="/passport" className="text-gray-400 hover:text-bodhi-gold transition text-sm flex items-center gap-2">
                  <span className="w-1 h-1 bg-bodhi-gold/30 rounded-full" />
                  Passport
                </a>
              </li>
              <li>
                <a href="/explore" className="text-gray-400 hover:text-bodhi-gold transition text-sm flex items-center gap-2">
                  <span className="w-1 h-1 bg-bodhi-gold/30 rounded-full" />
                  Explore
                </a>
              </li>
              <li>
                <a href="/reflect" className="text-gray-400 hover:text-bodhi-gold transition text-sm flex items-center gap-2">
                  <span className="w-1 h-1 bg-bodhi-gold/30 rounded-full" />
                  Reflect
                </a>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="text-white font-serif text-lg mb-4">Support</h4>
            <ul className="space-y-2.5">
              <li>
                <a href="#" className="text-gray-400 hover:text-bodhi-gold transition text-sm flex items-center gap-2">
                  <span className="w-1 h-1 bg-bodhi-gold/30 rounded-full" />
                  Help Center
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-bodhi-gold transition text-sm flex items-center gap-2">
                  <span className="w-1 h-1 bg-bodhi-gold/30 rounded-full" />
                  Safety Tips
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-bodhi-gold transition text-sm flex items-center gap-2">
                  <span className="w-1 h-1 bg-bodhi-gold/30 rounded-full" />
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-bodhi-gold transition text-sm flex items-center gap-2">
                  <span className="w-1 h-1 bg-bodhi-gold/30 rounded-full" />
                  Terms of Service
                </a>
              </li>
            </ul>
          </div>

          {/* Connect */}
          <div>
            <h4 className="text-white font-serif text-lg mb-4">Connect</h4>
            <p className="text-gray-400 text-sm leading-relaxed mb-4">
              Support local guides, homestays, and businesses while exploring Lumbini.
            </p>
            <div className="bg-white/5 rounded-lg p-4 border border-white/10">
              <div className="flex items-center gap-2 text-sm text-gray-400">
                <FaHeart className="text-bodhi-gold animate-pulse" />
                <span>Made with love for Lumbini</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-400 mt-2">
                <span className="text-bodhi-gold">🙏</span>
                <span>LumbiniX Hackathon 2026</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-10 pt-6 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-gray-500">
            © {new Date().getFullYear()} Bodhi Mind — Where Every Step Tells a Story
          </p>
          <div className="flex items-center gap-4 text-xs text-gray-500">
            <span>✨ All rights reserved</span>
            <span className="w-px h-4 bg-gray-700" />
            <span>Made with ❤️ in Nepal</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;