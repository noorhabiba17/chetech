/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ShoppingBag, Trash2, ChevronRight, ArrowRight, ShieldCheck } from 'lucide-react';
import { PRODUCTS } from '../constants';

export default function CartPage() {
  const cartItems = PRODUCTS.slice(0, 2); // Mocking cart data
  const subtotal = cartItems.reduce((acc, item) => acc + item.price, 0);

  return (
    <div className="bg-gray-50 min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4">
        <h1 className="text-4xl sm:text-6xl font-black italic tracking-tighter text-[#111111] mb-12 uppercase">
          MY <span className="text-[#fdd835]">CART</span>
        </h1>

        {cartItems.length > 0 ? (
          <div className="flex flex-col lg:flex-row gap-8">
            {/* Items List */}
            <div className="flex-1 space-y-4">
              {cartItems.map((item) => (
                <motion.div 
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  key={item.id} 
                  className="bg-white p-6 rounded-[32px] shadow-sm border border-gray-100 flex gap-6"
                >
                  <div className="w-24 h-24 sm:w-32 sm:h-32 bg-gray-50 rounded-2xl overflow-hidden shrink-0">
                    <img src={item.image} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                  </div>
                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex justify-between items-start gap-4 mb-1">
                        <h3 className="font-black text-lg text-[#111111] leading-tight uppercase italic">{item.name}</h3>
                        <button className="text-gray-300 hover:text-red-500 transition-colors">
                          <Trash2 className="w-5 h-5" />
                        </button>
                      </div>
                      <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-4">Size: 2KG | Flavor: CAFE MOCHA</p>
                    </div>
                    <div className="flex justify-between items-end">
                      <div className="flex items-center bg-gray-50 rounded-full px-3 gap-4 border border-gray-100">
                        <button className="w-8 h-8 flex items-center justify-center font-black">-</button>
                        <span className="font-black text-sm">1</span>
                        <button className="w-8 h-8 flex items-center justify-center font-black">+</button>
                      </div>
                      <div className="text-right">
                        <span className="text-sm text-gray-400 line-through block">₹{item.originalPrice}</span>
                        <span className="text-2xl font-black italic text-[#111111]">₹{item.price}</span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
              
              <Link to="/shop" className="inline-flex items-center gap-2 text-sm font-black italic tracking-widest text-gray-400 hover:text-[#111111] transition-colors mt-4">
                <ArrowRight className="w-4 h-4 rotate-180" /> CONTINUE SHOPPING
              </Link>
            </div>

            {/* Order Summary */}
            <aside className="w-full lg:w-[400px] shrink-0">
              <div className="bg-[#111111] text-white p-8 rounded-[40px] sticky top-28 shadow-2xl">
                <h3 className="text-2xl font-black italic tracking-tighter uppercase mb-8 border-b border-white/10 pb-4">Order Summary</h3>
                
                <div className="space-y-4 mb-8">
                  <div className="flex justify-between text-sm font-bold text-gray-400 uppercase tracking-widest">
                    <span>Subtotal</span>
                    <span className="text-white">₹{subtotal.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-sm font-bold text-gray-400 uppercase tracking-widest">
                    <span>Shipping</span>
                    <span className="text-green-500">FREE</span>
                  </div>
                  <div className="flex justify-between text-sm font-bold text-gray-400 uppercase tracking-widest">
                    <span>Tax (GST)</span>
                    <span className="text-white">Included</span>
                  </div>
                </div>

                <div className="border-t border-white/10 pt-6 mb-10">
                  <div className="flex justify-between items-end">
                    <span className="text-sm font-black uppercase italic text-[#fdd835]">Total Amount</span>
                    <span className="text-4xl font-black italic text-[#fdd835]">₹{subtotal.toLocaleString()}</span>
                  </div>
                </div>

                <button className="w-full bg-[#fdd835] text-[#111111] py-6 rounded-full font-black text-lg tracking-widest hover:bg-white transition-all transform -skew-x-12 mb-6 group uppercase">
                  <span className="inline-block skew-x-12">PROCEED TO CHECKOUT</span>
                </button>

                <div className="flex items-center justify-center gap-2 text-[10px] text-gray-400 font-bold uppercase tracking-widest">
                  <ShieldCheck className="w-4 h-4 text-green-500" /> 100% SECURE & PRE-PAID DISCOUNTS
                </div>
              </div>
            </aside>
          </div>
        ) : (
          <div className="text-center py-32 bg-white rounded-[40px] shadow-sm border border-gray-100">
            <div className="w-32 h-32 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-8">
              <ShoppingBag className="w-12 h-12 text-gray-200" />
            </div>
            <h2 className="text-3xl font-black italic uppercase text-[#111111] mb-4">YOUR CART IS EMPTY</h2>
            <p className="text-gray-500 font-bold mb-10 tracking-widest text-sm">LOOKS LIKE YOU HAVEN'T ADDED ANYTHING YET</p>
            <Link to="/shop" className="bg-[#fdd835] text-[#111111] px-12 py-5 font-black uppercase tracking-widest hover:bg-black hover:text-white transition-all transform -skew-x-12 inline-block">
               <span className="inline-block skew-x-12">SHOP NOW</span>
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
