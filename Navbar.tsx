/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  Search, 
  ShoppingCart, 
  User, 
  Menu, 
  X, 
  Tag
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navigate = useNavigate();

  return (
    <>
      {/* Top Announcement Bar */}
      <div className="bg-[#111111] text-white text-[10px] sm:text-xs py-2 px-4 flex justify-between items-center font-medium tracking-wider">
        <div className="flex items-center gap-2">
          <Tag className="w-3 h-3 text-[#fdd835]" />
          <span>USE CODE: MBZIDDI FOR 10% OFF</span>
        </div>
        <div className="hidden sm:flex items-center gap-6">
          <Link to="/our-story" className="hover:text-[#fdd835] transition-colors">OUR STORY</Link>
          <a href="#" className="hover:text-[#fdd835] transition-colors">TRACK ORDER</a>
          <a href="#" className="hover:text-[#fdd835] transition-colors">HELP</a>
        </div>
      </div>

      {/* Navigation */}
      <header className="sticky top-0 z-50 bg-white border-b border-gray-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 h-16 sm:h-20 flex items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setIsMenuOpen(true)}
              className="lg:hidden p-2 hover:bg-gray-100 rounded-full transition-colors"
            >
              <Menu className="w-6 h-6" />
            </button>
            <Link to="/" className="flex flex-col leading-none">
              <span className="text-2xl sm:text-3xl font-black italic tracking-tighter text-[#111111]">
                MUSCLE<span className="text-[#fdd835] bg-[#111111] px-1 ml-0.5">BLAZE</span>
              </span>
              <span className="text-[8px] font-bold tracking-[0.2em] text-[#333333] mt-0.5 uppercase">Supplement That Works</span>
            </Link>
          </div>

          <div className="hidden lg:flex flex-1 max-w-xl">
            <div className="relative w-full group">
              <input 
                type="text" 
                placeholder="Search for Protein, Creatine, Vitamins..."
                className="w-full bg-gray-50 border-none rounded-lg py-2.5 pl-10 pr-4 text-sm focus:ring-2 focus:ring-[#fdd835] placeholder:text-gray-400"
              />
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 group-focus-within:text-[#111111]" />
            </div>
          </div>

          <div className="flex items-center gap-1 sm:gap-4">
            <Link to="/login" className="hidden sm:flex items-center gap-2 px-3 py-2 hover:bg-gray-50 rounded-lg transition-colors text-sm font-semibold group">
              <User className="w-5 h-5 group-hover:text-[#fdd835]" />
              <span className="hidden xl:inline group-hover:text-[#111111]">Account</span>
            </Link>
            <Link to="/cart" className="p-2 sm:p-3 bg-[#fdd835] text-[#111111] rounded-lg hover:bg-black hover:text-[#fdd835] transition-all flex items-center gap-2 group">
              <ShoppingCart className="w-5 h-5 shrink-0" />
              <span className="font-bold text-sm hidden sm:inline">CART</span>
              <span className="bg-[#111111] text-[#fdd835] text-[10px] w-5 h-5 rounded-full flex items-center justify-center font-bold group-hover:bg-[#fdd835] group-hover:text-[#111111]">0</span>
            </Link>
          </div>
        </div>

        {/* Desktop Main Menu */}
        <nav className="hidden lg:flex border-t border-gray-50 bg-white">
          <div className="max-w-7xl mx-auto px-4 flex items-center gap-8 py-3">
            {[
              { name: 'ALL PRODUCTS', path: '/shop' },
              { name: 'PROTEINS', path: '/shop/proteins' },
              { name: 'GAINERS', path: '/shop/gainers' },
              { name: 'WORKOUT', path: '/shop/workout' },
              { name: 'WELLNESS', path: '/shop/wellness' },
              { name: 'OUR STORY', path: '/our-story' }
            ].map((item) => (
              <Link 
                key={item.name} 
                to={item.path} 
                className="text-xs font-bold tracking-widest text-[#333333] hover:text-[#111111] hover:scale-105 transition-all relative after:absolute after:bottom-[-4px] after:left-0 after:w-0 after:h-0.5 after:bg-[#fdd835] hover:after:w-full after:transition-all"
              >
                {item.name}
              </Link>
            ))}
          </div>
        </nav>
      </header>

      {/* Side Menu Mobile */}
      <AnimatePresence>
        {isMenuOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMenuOpen(false)}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[60]"
            />
            <motion.div 
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed inset-y-0 left-0 w-[280px] bg-white z-[70] p-6 shadow-2xl"
            >
              <div className="flex justify-between items-center mb-10">
                <div className="flex flex-col leading-none">
                  <span className="text-xl font-black italic tracking-tighter text-[#111111]">
                    MUSCLE<span className="text-[#fdd835]">BLAZE</span>
                  </span>
                </div>
                <button onClick={() => setIsMenuOpen(false)}>
                  <X className="w-6 h-6" />
                </button>
              </div>
              <nav className="space-y-6">
                {[
                  { name: 'HOME', path: '/' },
                  { name: 'PROTEINS', path: '/shop/proteins' },
                  { name: 'GAINERS', path: '/shop/gainers' },
                  { name: 'WORKOUT', path: '/shop/workout' },
                  { name: 'WELLNESS', path: '/shop/wellness' },
                  { name: 'OUR STORY', path: '/our-story' }
                ].map((item) => (
                  <Link 
                    key={item.name} 
                    to={item.path}
                    onClick={() => setIsMenuOpen(false)}
                    className="block text-lg font-black italic tracking-tight hover:text-[#fdd835] transition-colors"
                  >
                    {item.name}
                  </Link>
                ))}
              </nav>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
