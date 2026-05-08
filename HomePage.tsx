/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Zap, ChevronRight, Star, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { CATEGORIES, PRODUCTS } from '../constants';

export default function HomePage() {
  const [heroIndex, setHeroIndex] = useState(0);

  const heroBanners = [
    {
      title: "ZIDDI PARFORMER",
      subtitle: "Performance that matters. Muscle that lasts.",
      image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=1920",
      accent: "BIOZYME"
    },
    {
      title: "GAINS GUARANTEED",
      subtitle: "The ultimate mass gainer for hard gainers.",
      image: "https://images.unsplash.com/photo-1581009146145-b5ef03a7403f?auto=format&fit=crop&q=80&w=1920",
      accent: "FUEL ONE"
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setHeroIndex((prev) => (prev + 1) % heroBanners.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [heroBanners.length]);

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative h-[450px] sm:h-[700px] overflow-hidden bg-[#111111]">
        <AnimatePresence mode="wait">
          <motion.div
            key={heroIndex}
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="absolute inset-0"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-black via-black/40 to-transparent z-10" />
            <img 
              src={heroBanners[heroIndex].image} 
              alt={heroBanners[heroIndex].title}
              className="w-full h-full object-cover opacity-60"
              referrerPolicy="no-referrer"
            />
          </motion.div>
        </AnimatePresence>

        <div className="relative z-20 max-w-7xl mx-auto px-4 h-full flex flex-col justify-center">
          <motion.div
            initial={{ x: -50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="max-w-2xl"
          >
            <span className="bg-[#fdd835] text-[#111111] px-3 py-1 font-black text-sm mb-4 inline-block italic transform -skew-x-12">
              {heroBanners[heroIndex].accent}
            </span>
            <h1 className="text-5xl sm:text-8xl font-black text-white italic leading-[0.9] tracking-tighter mb-4 uppercase">
              {heroBanners[heroIndex].title}
            </h1>
            <p className="text-lg sm:text-xl text-gray-300 font-medium mb-8 max-w-md">
              {heroBanners[heroIndex].subtitle}
            </p>
            <div className="flex flex-wrap gap-4">
              <Link to="/shop" className="bg-[#fdd835] text-[#111111] px-8 py-4 font-black text-lg hover:bg-white transition-colors transform -skew-x-12 group">
                <span className="inline-block skew-x-12 group-hover:scale-105 transition-transform uppercase">SHOP NOW</span>
              </Link>
              <Link to="/our-story" className="border-2 border-white text-white px-8 py-4 font-black text-lg hover:bg-white hover:text-black transition-all transform -skew-x-12 group">
                <span className="inline-block skew-x-12 uppercase">LEARN MORE</span>
              </Link>
            </div>
          </motion.div>
        </div>

        <div className="absolute bottom-10 right-10 z-20 flex gap-2">
          {heroBanners.map((_, i) => (
            <button 
              key={i}
              onClick={() => setHeroIndex(i)}
              className={`h-1.5 transition-all duration-300 ${heroIndex === i ? 'w-12 bg-[#fdd835]' : 'w-6 bg-white/30 hover:bg-white/50'}`}
            />
          ))}
        </div>
      </section>

      {/* Category Grid */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-black italic tracking-tight text-[#111111] uppercase mb-2">SHOP BY CATEGORY</h2>
            <div className="w-20 h-1 bg-[#fdd835] mx-auto" />
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {CATEGORIES.map((cat) => (
              <Link
                to={`/shop/${cat.slug}`}
                key={cat.id}
                className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl transition-all cursor-pointer text-center group border border-gray-100"
              >
                <div className="text-4xl mb-4 transform transition-transform group-hover:scale-125 duration-300">
                  {cat.icon}
                </div>
                <h3 className="text-sm font-bold tracking-tight text-[#111111] uppercase">{cat.name}</h3>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Shop by Goal */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-col sm:flex-row justify-between items-end gap-4 mb-12">
            <div>
              <span className="text-[#fdd835] font-black text-xs tracking-[0.3em] uppercase mb-2 block italic">Choose your target</span>
              <h2 className="text-4xl sm:text-6xl font-black italic tracking-tighter text-[#111111] leading-none uppercase">
                SHOP BY <span className="text-[#fdd835]">GOAL</span>
              </h2>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { title: 'BUILD MUSCLE', desc: 'High quality proteins for mass growth', image: 'https://images.unsplash.com/photo-1574673848896-4cc9fe1177ad?auto=format&fit=crop&q=80&w=600', slug: 'proteins' },
              { title: 'LOSE WEIGHT', desc: 'Burn fat and get shredded results', image: 'https://images.unsplash.com/photo-1518310383802-640c2de311b2?auto=format&fit=crop&q=80&w=600', slug: 'fat-loss' },
              { title: 'GENERAL WELLNESS', desc: 'Vitamins for overall health support', image: 'https://images.unsplash.com/photo-1550572017-ed200f545dec?auto=format&fit=crop&q=80&w=600', slug: 'wellness' }
            ].map((goal, i) => (
              <Link to={`/shop/${goal.slug}`} key={i} className="group relative h-[400px] overflow-hidden rounded-3xl cursor-pointer shadow-lg hover:shadow-2xl transition-all duration-500">
                <img 
                  src={goal.image} 
                  alt={goal.title} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
                <div className="absolute bottom-10 left-10 right-10">
                  <h3 className="text-3xl font-black text-white italic tracking-tighter mb-2 transform group-hover:-translate-y-2 transition-transform">{goal.title}</h3>
                  <p className="text-gray-300 text-sm mb-4 transform group-hover:-translate-y-2 transition-transform delay-75">{goal.desc}</p>
                  <div className="flex items-center gap-2 text-[#fdd835] font-bold text-sm tracking-widest transform translate-y-10 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-500 uppercase">
                    EXPLORE <ArrowRight className="w-4 h-4" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex justify-between items-end mb-12">
            <div>
              <div className="flex items-center gap-2 text-[#fdd835] mb-2 uppercase">
                <Zap className="w-5 h-5 fill-current" />
                <span className="font-black text-sm tracking-[0.3em] italic">Ziddi Recommendations</span>
              </div>
              <h2 className="text-4xl sm:text-6xl font-black italic tracking-tighter text-[#111111] uppercase leading-[0.8]">
                TRENDING <span className="text-[#fdd835]">PRODUCTS</span>
              </h2>
            </div>
            <Link to="/shop" className="text-sm font-bold flex items-center gap-2 hover:text-[#fdd835] transition-colors group">
              VIEW ALL <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {PRODUCTS.slice(0, 4).map((product, idx) => (
              <motion.div 
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                viewport={{ once: true }}
                className="bg-white rounded-3xl overflow-hidden group hover:shadow-2xl transition-all duration-500 border border-gray-100"
              >
                <Link to={`/product/${product.id}`} className="block relative aspect-square overflow-hidden bg-gray-50">
                  {product.tag && (
                    <span className="absolute top-4 left-4 z-10 bg-[#111111] text-[#fdd835] text-[10px] font-black px-3 py-1 rounded-full italic uppercase transform -skew-x-12">
                      {product.tag}
                    </span>
                  )}
                  <img 
                    src={product.image} 
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    referrerPolicy="no-referrer"
                  />
                </Link>
                <div className="p-6">
                  <div className="flex items-center gap-1 mb-2">
                    <div className="flex">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className={`w-3 h-3 ${i < Math.floor(product.rating) ? 'fill-[#fdd835] text-[#fdd835]' : 'text-gray-200'}`} />
                      ))}
                    </div>
                    <span className="text-[10px] text-gray-500 font-bold ml-1">{product.rating} ({product.reviews})</span>
                  </div>
                  <h3 className="font-bold text-[#111111] mb-4 line-clamp-2 h-10 leading-tight">
                    {product.name}
                  </h3>
                  <div className="flex items-baseline gap-2 mb-6">
                    <span className="text-2xl font-black text-[#111111] italic">₹{product.price.toLocaleString()}</span>
                    <span className="text-sm text-gray-400 line-through">₹{product.originalPrice.toLocaleString()}</span>
                    <span className="text-xs text-green-600 font-bold">
                      {Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}% OFF
                    </span>
                  </div>
                  <button className="w-full bg-[#111111] text-white py-4 font-black transition-all hover:bg-[#fdd835] hover:text-[#111111] active:scale-95 uppercase tracking-widest">
                    ADD TO CART
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Brand Ethos */}
      <section className="py-24 bg-[#fdd835]">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-5xl sm:text-7xl font-black italic tracking-tighter text-[#111111] uppercase mb-4">THE MUSCLEBLAZE WAY</h2>
            <p className="text-lg text-[#111111]/70 font-bold tracking-widest uppercase">Purity. Performance. Result.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
             {[
               { icon: '🛡️', title: 'Authenticity', desc: 'Scan the scratch code and verify your products directly on our website.' },
               { icon: '🔬', title: 'Lab Tested', desc: 'Each batch is tested for protein content and purity in 3rd party labs.' },
               { icon: '🚀', title: 'Innovative', desc: 'Exclusive Enhanced Absorption Formula (EAF) for maximum results.' },
               { icon: '🏆', title: 'Award Winning', desc: 'Recognized globally for quality standards and athletic performance focus.' }
             ].map((item, i) => (
               <div key={i} className="text-center group">
                 <div className="text-6xl mb-6 transform group-hover:scale-125 transition-transform duration-300">{item.icon}</div>
                 <h4 className="text-2xl font-black italic tracking-tighter text-[#111111] uppercase mb-3">{item.title}</h4>
                 <p className="text-sm text-[#111111]/80 leading-relaxed font-medium">{item.desc}</p>
               </div>
             ))}
          </div>
        </div>
      </section>
    </div>
  );
}
