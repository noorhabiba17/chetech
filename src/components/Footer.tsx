/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Facebook, Instagram, Twitter, Youtube } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-[#111111] text-white pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div>
            <div className="flex flex-col leading-none mb-8">
              <span className="text-3xl font-black italic tracking-tighter text-white">
                MUSCLE<span className="text-[#fdd835]">BLAZE</span>
              </span>
              <span className="text-[8px] font-bold tracking-[0.2em] text-gray-400 mt-1 uppercase">Supplements That Work</span>
            </div>
            <p className="text-xs text-gray-400 leading-relaxed mb-8">
              MuscleBlaze is India's premium sports nutrition brand. We are committed to provide the best quality energy, intensity and performance products.
            </p>
            <div className="flex gap-4">
              {[Facebook, Instagram, Twitter, Youtube].map((Icon, i) => (
                <button key={i} className="w-10 h-10 rounded-full border border-gray-800 flex items-center justify-center hover:bg-[#fdd835] hover:text-[#111111] hover:border-[#fdd835] transition-all">
                  <Icon className="w-4 h-4" />
                </button>
              ))}
            </div>
          </div>

          {[
            { 
              title: 'SHOP', 
              links: [
                { name: 'Proteins', path: '/shop/proteins' },
                { name: 'Gainers', path: '/shop/gainers' },
                { name: 'Workout', path: '/shop/workout' },
                { name: 'Vitamins', path: '/shop/wellness' },
                { name: 'Fat Loss', path: '/shop/fat-loss' }
              ] 
            },
            { 
              title: 'SUPPORT', 
              links: [
                { name: 'Track Order', path: '#' },
                { name: 'Shipping Info', path: '#' },
                { name: 'Returns', path: '#' },
                { name: 'FAQs', path: '#' },
                { name: 'Contact Us', path: '#' },
                { name: 'Privacy Policy', path: '#' }
              ] 
            },
          ].map((col) => (
            <div key={col.title}>
              <h4 className="font-black text-sm tracking-widest mb-8 text-[#fdd835] italic uppercase">{col.title}</h4>
              <ul className="space-y-4">
                {col.links.map((link) => (
                  <li key={link.name}>
                    <Link to={link.path} className="text-xs text-gray-400 hover:text-[#fdd835] transition-colors">{link.name}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div>
            <h4 className="font-black text-sm tracking-widest mb-8 text-[#fdd835] italic uppercase">NEWSLETTER</h4>
            <p className="text-xs text-gray-400 mb-6">Subscribe to get latest updates, special offers and health tips.</p>
            <div className="flex group">
              <input 
                type="email" 
                placeholder="Your Email"
                className="bg-gray-900/50 border border-gray-800 px-4 py-3 text-xs w-full focus:outline-none focus:border-[#fdd835] transition-colors"
              />
              <button className="bg-[#fdd835] text-[#111111] px-4 py-3 font-black text-xs hover:bg-white transition-colors">
                JOIN
              </button>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-900 pt-10 flex flex-col sm:flex-row justify-between items-center gap-6">
          <p className="text-[10px] text-gray-500 font-bold uppercase tracking-widest">
            © 2024 MUSCLEBLAZE. ALL RIGHTS RESERVED.
          </p>
          <div className="flex gap-8">
            <span className="text-[10px] text-gray-500 font-bold tracking-widest">VISA</span>
            <span className="text-[10px] text-gray-500 font-bold tracking-widest">MASTERCARD</span>
            <span className="text-[10px] text-gray-500 font-bold tracking-widest">UPI</span>
            <span className="text-[10px] text-gray-500 font-bold tracking-widest">PAYTM</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
