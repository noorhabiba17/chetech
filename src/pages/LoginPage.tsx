/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { Eye, EyeOff, Mail, Lock, LogIn } from 'lucide-react';

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [isLogin, setIsLogin] = useState(true);

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center py-12 px-4">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-md w-full bg-white rounded-[40px] shadow-2xl overflow-hidden border border-gray-100"
      >
        <div className="bg-[#111111] p-10 text-center">
          <Link to="/" className="inline-block flex flex-col leading-none">
            <span className="text-3xl font-black italic tracking-tighter text-white">
              MUSCLE<span className="text-[#fdd835]">BLAZE</span>
            </span>
            <span className="text-[8px] font-bold tracking-[0.2em] text-gray-400 mt-1 uppercase">Supplements That Work</span>
          </Link>
        </div>

        <div className="p-10">
          <div className="flex gap-8 mb-10 border-b border-gray-100 pb-4">
            <button 
              onClick={() => setIsLogin(true)}
              className={`text-sm font-black uppercase tracking-widest transition-all ${isLogin ? 'text-[#111111] border-b-2 border-[#fdd835] pb-4' : 'text-gray-400'}`}
            >
              LOGIN
            </button>
            <button 
              onClick={() => setIsLogin(false)}
              className={`text-sm font-black uppercase tracking-widest transition-all ${!isLogin ? 'text-[#111111] border-b-2 border-[#fdd835] pb-4' : 'text-gray-400'}`}
            >
              SIGN UP
            </button>
          </div>

          <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
            {!isLogin && (
              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 ml-4">Full Name</label>
                <div className="relative">
                   <input 
                    type="text" 
                    placeholder="John Doe"
                    className="w-full bg-gray-50 border-none rounded-2xl py-4 px-6 focus:ring-2 focus:ring-[#fdd835] text-sm font-bold"
                  />
                </div>
              </div>
            )}

            <div className="space-y-2">
              <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 ml-4">Email Address</label>
              <div className="relative">
                 <input 
                  type="email" 
                  placeholder="name@example.com"
                  className="w-full bg-gray-50 border-none rounded-2xl py-4 px-6 focus:ring-2 focus:ring-[#fdd835] text-sm font-bold"
                />
                <Mail className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-300" />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 ml-4">Password</label>
              <div className="relative">
                <input 
                  type={showPassword ? "text" : "password"} 
                  placeholder="••••••••"
                  className="w-full bg-gray-50 border-none rounded-2xl py-4 px-6 focus:ring-2 focus:ring-[#fdd835] text-sm font-bold"
                />
                <button 
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-300 hover:text-[#111111]"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {isLogin && (
              <div className="flex justify-end">
                <button className="text-[10px] font-black text-[#fdd835] uppercase tracking-widest hover:text-black">Forgot Password?</button>
              </div>
            )}

            <button className="w-full bg-[#111111] text-white py-5 rounded-2xl font-black italic tracking-widest text-lg hover:bg-[#fdd835] hover:text-[#111111] transition-all transform active:scale-95 shadow-xl flex items-center justify-center gap-3">
              <LogIn className="w-5 h-5" />
              {isLogin ? 'LOGIN NOW' : 'CREATE ACCOUNT'}
            </button>
          </form>

          <div className="mt-10 flex items-center gap-4 text-gray-300">
             <div className="h-px flex-1 bg-gray-100" />
             <span className="text-[10px] font-black uppercase tracking-widest">Or Continue With</span>
             <div className="h-px flex-1 bg-gray-100" />
          </div>

          <div className="mt-8 grid grid-cols-2 gap-4">
            <button className="flex items-center justify-center gap-3 py-4 border-2 border-gray-100 rounded-2xl hover:border-[#fdd835] transition-all group">
               <span className="font-black text-xs uppercase tracking-widest text-gray-500 group-hover:text-black">Google</span>
            </button>
            <button className="flex items-center justify-center gap-3 py-4 border-2 border-gray-100 rounded-2xl hover:border-[#fdd835] transition-all group">
               <span className="font-black text-xs uppercase tracking-widest text-gray-500 group-hover:text-black">Facebook</span>
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
