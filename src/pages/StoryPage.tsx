/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { ShieldCheck, Zap, Award, Target } from 'lucide-react';

export default function StoryPage() {
  return (
    <div className="bg-white">
      {/* Hero */}
      <section className="relative h-[400px] overflow-hidden flex items-center justify-center">
        <div className="absolute inset-0 bg-black">
          <img 
            src="https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&q=80&w=1920" 
            className="w-full h-full object-cover opacity-60"
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="relative z-10 text-center px-4">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-6xl sm:text-9xl font-black italic tracking-tighter text-white uppercase"
          >
            OUR <span className="text-[#fdd835]">STORY</span>
          </motion.h1>
        </div>
      </section>

      {/* Philosophy */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
             <div className="space-y-8">
               <h2 className="text-4xl sm:text-6xl font-black italic tracking-tighter text-[#111111] leading-none uppercase">
                 FUELING THE <br />
                 <span className="text-[#fdd835] bg-black px-4 inline-block -skew-x-12">ZIDDI</span> SPIRIT
               </h2>
               <p className="text-xl text-gray-600 font-medium leading-relaxed italic">
                 "Zid" is not just a word in India; it's a way of life for those who don't know how to quit.
               </p>
               <p className="text-lg text-gray-500 leading-relaxed">
                 Founded in 2012, MuscleBlaze has become India's leading sports nutrition brand. Our journey started with a simple observation: the fitness enthusiasts of India were either settling for substandard local products or paying exorbitant prices for imported supplements with questionable authenticity.
               </p>
               <p className="text-lg text-gray-500 leading-relaxed">
                 We decided to change that. We brought in world-class manufacturing, rigorous lab testing, and the revolutionary Biozyme technology to ensure every 'Ziddi' performer gets what they deserve: absolute purity and results that show.
               </p>
             </div>
             <div className="relative">
                <div className="absolute inset-0 bg-[#fdd835] rounded-[60px] rotate-3 transform translate-x-4 translate-y-4" />
                <img 
                  src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=800" 
                  className="relative z-10 rounded-[60px] w-full shadow-2xl"
                  referrerPolicy="no-referrer"
                />
             </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
           <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
             {[
               { icon: ShieldCheck, title: 'AUTHENTICITY', desc: 'Direct from manufacturer to consumer. No middleman, no fake products.' },
               { icon: Zap, title: 'INNOVATION', desc: 'Enhanced Absorption Formula (EAF) clinically tested for better absorption.' },
               { icon: Award, title: 'CERTIFIED', desc: 'Labdoor certified and tested in world-class 3rd party laboratories.' },
               { icon: Target, title: 'MISSION', desc: 'To provide high-performance sports nutrition affordable for every Indian.' }
             ].map((val, i) => (
               <div key={i} className="bg-white p-10 rounded-[40px] shadow-sm hover:shadow-xl transition-all group">
                 <div className="bg-[#fdd835] w-16 h-16 rounded-2xl flex items-center justify-center mb-8 transform group-hover:rotate-12 transition-transform">
                   <val.icon className="w-8 h-8 text-black" />
                 </div>
                 <h4 className="text-2xl font-black italic tracking-tighter text-[#111111] mb-4 uppercase">{val.title}</h4>
                 <p className="text-gray-500 font-medium leading-relaxed text-sm">{val.desc}</p>
               </div>
             ))}
           </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-24 text-white bg-black overflow-hidden relative">
        <div className="max-w-7xl mx-auto px-4">
           <h2 className="text-4xl font-black italic text-center mb-20 uppercase tracking-tighter">OUR MILESTONES</h2>
           <div className="space-y-20 relative">
             <div className="absolute left-1/2 top-0 bottom-0 w-px bg-white/20 hidden lg:block" />
             
             {[
               { year: '2012', title: 'The Genesis', desc: 'MuscleBlaze was born in the heart of India with a vision to revolutionize sports nutrition.' },
               { year: '2015', title: 'Ziddi Campaign', desc: 'The iconic Ziddi campaign launched, resonating with millions of fitness enthusiasts.' },
               { year: '2019', title: 'Biozyme Launch', desc: 'Revolutionized the market with India’s first clinically tested Biozyme Whey.' },
               { year: '2023', title: 'Global Recognition', desc: 'Certified by Labdoor USA and multiple international performance awards.' }
             ].map((m, i) => (
               <div key={i} className={`flex flex-col lg:flex-row items-center gap-10 ${i % 2 === 0 ? '' : 'lg:flex-row-reverse'}`}>
                 <div className="flex-1 lg:text-right">
                   <div className={`${i % 2 === 0 ? 'lg:pr-10' : 'lg:pl-10 text-left'}`}>
                     <span className="text-[#fdd835] text-5xl font-black italic">{m.year}</span>
                     <h3 className="text-2xl font-bold uppercase mt-2 mb-4">{m.title}</h3>
                     <p className="text-gray-400 font-medium">{m.desc}</p>
                   </div>
                 </div>
                 <div className="w-6 h-6 rounded-full bg-[#fdd835] relative z-10 hidden lg:block" />
                 <div className="flex-1" />
               </div>
             ))}
           </div>
        </div>
      </section>
    </div>
  );
}
