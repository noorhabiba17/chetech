/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { 
  Star, 
  ShoppingCart, 
  ShieldCheck, 
  Truck, 
  RotateCcw, 
  ChevronRight,
  Heart,
  Share2,
  CheckCircle2
} from 'lucide-react';
import { PRODUCTS } from '../constants';

export default function ProductDetailPage() {
  const { productId } = useParams();
  const product = PRODUCTS.find(p => p.id === Number(productId));

  const [selectedFlavor, setSelectedFlavor] = useState(product?.flavors?.[0] || '');
  const [selectedSize, setSelectedSize] = useState(product?.sizes?.[0] || '');
  const [quantity, setQuantity] = useState(1);

if (!product) {
  return (
   <div className="min-h-screen flex items-center justify-center bg-white">
     <div className="text-center">
          <h1 className="text-4xl font-black italic mb-4">PRODUCT NOT FOUND</h1>
          <Link to="/shop" className="text-[#fdd835] font-bold underline">BACK TO SHOP</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white">
      {/* Breadcrumbs */}
      <div className="bg-gray-50 border-b border-gray-100 py-4">
        <div className="max-w-7xl mx-auto px-4 flex items-center gap-2 text-[10px] font-bold tracking-widest text-gray-500 uppercase">
          <Link to="/" className="hover:text-[#111111]">Home</Link>
          <ChevronRight className="w-3 h-3" />
          <Link to="/shop" className="hover:text-[#111111]">Shop</Link>
          <ChevronRight className="w-3 h-3" />
          <span className="text-[#111111]">{product.name}</span>
        </div>
      </div>

    <div className="max-w-7xl mx-auto px-4 py-8 lg:py-16">
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-20">
          {/* Product Images */}
          <div className="w-full lg:w-1/2">
            <div className="sticky top-28 space-y-6">
              <motion.div 
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="relative aspect-square rounded-[40px] bg-gray-50 overflow-hidden border border-gray-100"
              >
                <img 
                  src={product.image} 
                  alt={product.name} 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <button className="absolute top-6 right-6 p-4 bg-white/80 backdrop-blur-md rounded-full hover:bg-[#fdd835] transition-colors shadow-lg">
                  <Heart className="w-6 h-6" />
                </button>
              </motion.div>
              <div className="grid grid-cols-4 gap-4">
                {[1,2,3,4].map((i) => (
                  <div key={i} className="aspect-square rounded-2xl bg-gray-50 border border-gray-100 cursor-pointer overflow-hidden hover:border-[#fdd835] transition-all">
                     <img src={product.image} className="w-full h-full object-cover opacity-50 hover:opacity-100 transition-opacity" referrerPolicy="no-referrer" />
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Product Info */}
          <div className="flex-1">
            <div className="mb-8">
              <div className="flex items-center justify-between mb-4">
                <span className="bg-[#111111] text-[#fdd835] px-4 py-1 font-black text-[10px] tracking-widest uppercase italic transform -skew-x-12">
                  {product.tag || 'MuscleBlaze'}
                </span>
                <button className="text-gray-400 hover:text-[#111111]">
                   <Share2 className="w-5 h-5" />
                </button>
              </div>
              <h1 className="text-4xl lg:text-5xl font-black italic tracking-tighter leading-none text-[#111111] mb-4 uppercase">
                {product.name}
              </h1>
              <div className="flex items-center gap-4">
                <div className="flex items-center bg-green-50 px-3 py-1 rounded-full">
                  <Star className="w-4 h-4 fill-green-600 text-green-600" />
                  <span className="text-sm font-black text-green-600 ml-1">{product.rating}</span>
                </div>
                <span className="text-sm text-gray-500 font-bold tracking-tight uppercase">{product.reviews} VERIFIED REVIEWS</span>
              </div>
            </div>

            <div className="mb-10 p-8 bg-gray-50 rounded-[32px] border border-gray-100">
               <div className="flex items-baseline gap-4 mb-2">
                <span className="text-5xl font-black italic tracking-tighter text-[#111111]">₹{product.price.toLocaleString()}</span>
                <span className="text-xl text-gray-400 line-through font-bold">₹{product.originalPrice.toLocaleString()}</span>
                <span className="text-lg text-green-600 font-black italic">{Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}% OFF</span>
              </div>
              <p className="text-[10px] font-black text-gray-500 uppercase tracking-[0.2em] mb-6">Inclusive of all taxes</p>
              
              {/* Offers */}
              <div className="space-y-3">
                <div className="flex items-center gap-3 p-3 bg-white rounded-xl border border-dashed border-[#fdd835]">
                  <div className="bg-[#fdd835] p-2 rounded-lg">
                    <Star className="w-4 h-4 text-black" />
                  </div>
                  <span className="text-xs font-bold text-[#111111]">Extra 10% OFF on Prepaid Orders</span>
                </div>
              </div>
            </div>

            {/* Selection */}
            {product.flavors && (
              <div className="mb-8">
                <h4 className="text-sm font-black italic mb-4 uppercase tracking-widest text-[#111111]">Select Flavor</h4>
                <div className="flex flex-wrap gap-3">
                  {product.flavors.map(flavor => (
                    <button 
                      key={flavor}
                      onClick={() => setSelectedFlavor(flavor)}
                      className={`px-6 py-3 rounded-full text-xs font-black uppercase tracking-tight transition-all border-2 ${selectedFlavor === flavor ? 'bg-[#111111] text-[#fdd835] border-[#111111]' : 'bg-white text-gray-500 border-gray-100 hover:border-[#fdd835]'}`}
                    >
                      {flavor}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {product.sizes && (
              <div className="mb-10">
                <h4 className="text-sm font-black italic mb-4 uppercase tracking-widest text-[#111111]">Select Size</h4>
                <div className="flex flex-wrap gap-3">
                  {product.sizes.map(size => (
                    <button 
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`px-6 py-3 rounded-full text-xs font-black uppercase tracking-tight transition-all border-2 ${selectedSize === size ? 'bg-[#111111] text-[#fdd835] border-[#111111]' : 'bg-white text-gray-500 border-gray-100 hover:border-[#fdd835]'}`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div className="flex gap-4 mb-12">
               <div className="flex items-center bg-gray-100 rounded-full px-4 gap-6">
                 <button 
                  onClick={() => setQuantity(q => Math.max(1, q - 1))}
                  className="w-10 h-10 flex items-center justify-center font-black text-xl text-[#111111]"
                 >-</button>
                 <span className="font-black text-lg w-4 text-center">{quantity}</span>
                 <button 
                  onClick={() => setQuantity(q => q + 1)}
                  className="w-10 h-10 flex items-center justify-center font-black text-xl text-[#111111]"
                 >+</button>
               </div>
               <button className="flex-1 bg-[#fdd835] text-[#111111] py-6 rounded-full font-black text-lg tracking-widest flex items-center justify-center gap-3 hover:bg-black hover:text-[#fdd835] transition-all transform hover:scale-[1.02] active:scale-95 uppercase">
                 <ShoppingCart className="w-6 h-6" />
                 ADD TO CART
               </button>
            </div>

            {/* Product Benefits */}
            {product.benefits && (
              <div className="mb-12 border-t border-gray-100 pt-8">
                <h4 className="text-md font-black italic mb-6 uppercase tracking-widest text-[#111111]">Why Choose This?</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {product.benefits.map(benefit => (
                    <div key={benefit} className="flex items-center gap-3 p-4 bg-gray-50 rounded-2xl">
                      <CheckCircle2 className="w-5 h-5 text-green-600 shrink-0" />
                      <span className="text-xs font-bold text-gray-700 tracking-tight">{benefit}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Tabs / Description */}
            <div className="mb-12 border-t border-gray-100 pt-8">
               <div className="flex gap-8 border-b border-gray-100 mb-8">
                  <button className="pb-4 border-b-2 border-[#fdd835] font-black italic text-sm tracking-widest uppercase">Description</button>
                  <button className="pb-4 text-gray-400 font-bold text-sm tracking-widest uppercase hover:text-[#111111] transition-colors">Reviews</button>
                  <button className="pb-4 text-gray-400 font-bold text-sm tracking-widest uppercase hover:text-[#111111] transition-colors">Lab Report</button>
               </div>
               <div className="prose prose-sm max-w-none text-gray-500 font-medium leading-relaxed">
                  <p>{product.description}</p>
                  <p className="mt-4">Usage: Mix one scoop with 200ml of water or milk. Consume post-workout or as directed by your healthcare professional.</p>
               </div>
            </div>

            <div className="grid grid-cols-3 gap-4 border-t border-gray-100 pt-8">
              <div className="text-center">
                <ShieldCheck className="w-6 h-6 mx-auto mb-2 text-mb-yellow" />
                <span className="text-[10px] font-black uppercase tracking-widest text-gray-400 block">AUTHENTIC</span>
              </div>
              <div className="text-center">
                <Truck className="w-6 h-6 mx-auto mb-2 text-mb-yellow" />
                <span className="text-[10px] font-black uppercase tracking-widest text-gray-400 block">EXPRESS</span>
              </div>
              <div className="text-center">
                <RotateCcw className="w-6 h-6 mx-auto mb-2 text-mb-yellow" />
                <span className="text-[10px] font-black uppercase tracking-widest text-gray-400 block">15D RETURNS</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
