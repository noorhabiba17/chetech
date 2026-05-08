/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useParams, Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { Star, Filter, SlidersHorizontal, ChevronRight } from 'lucide-react';
import { PRODUCTS, CATEGORIES } from '../constants';

export default function ProductListingPage() {
  const { categorySlug } = useParams();
  
  const filteredProducts = categorySlug 
    ? PRODUCTS.filter(p => p.category === categorySlug)
    : PRODUCTS;

  const currentCategory = CATEGORIES.find(c => c.slug === categorySlug);

  return (
    <div className="bg-white min-h-screen">
      {/* Breadcrumbs */}
      <div className="bg-gray-50 border-b border-gray-100 py-4">
        <div className="max-w-7xl mx-auto px-4 flex items-center gap-2 text-[10px] font-bold tracking-widest text-gray-500 uppercase">
          <Link to="/" className="hover:text-[#111111]">Home</Link>
          <ChevronRight className="w-3 h-3" />
          <Link to="/shop" className="hover:text-[#111111]">Shop</Link>
          {categorySlug && (
            <>
              <ChevronRight className="w-3 h-3" />
              <span className="text-[#111111]">{currentCategory?.name}</span>
            </>
          )}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="flex flex-col lg:flex-row gap-12">
          {/* Sidebar Filters */}
          <aside className="w-full lg:w-64 shrink-0">
            <div className="sticky top-28 space-y-10">
              <div className="flex items-center justify-between lg:hidden mb-6 p-4 bg-gray-50 rounded-xl">
                 <span className="font-black italic text-lg uppercase">Filters</span>
                 <Filter className="w-5 h-5" />
              </div>

              <div className="hidden lg:block">
                <h3 className="text-xl font-black italic tracking-tighter uppercase mb-6 flex items-center gap-2">
                  <SlidersHorizontal className="w-4 h-4 text-[#fdd835]" />
                  Categories
                </h3>
                <ul className="space-y-3">
                  <li>
                    <Link 
                      to="/shop" 
                      className={`text-sm font-bold tracking-tight uppercase hover:text-[#fdd835] transition-colors ${!categorySlug ? 'text-[#fdd835]' : 'text-gray-500'}`}
                    >
                      All Products
                    </Link>
                  </li>
                  {CATEGORIES.map(cat => (
                    <li key={cat.id}>
                      <Link 
                        to={`/shop/${cat.slug}`} 
                        className={`text-sm font-bold tracking-tight uppercase hover:text-[#fdd835] transition-colors ${categorySlug === cat.slug ? 'text-[#fdd835]' : 'text-gray-500'}`}
                      >
                        {cat.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="hidden lg:block">
                <h3 className="text-xl font-black italic tracking-tighter uppercase mb-6">Price Range</h3>
                <div className="space-y-3">
                  {['Under ₹1000', '₹1000 - ₹3000', '₹3000 - ₹5000', 'Over ₹5000'].map(range => (
                    <label key={range} className="flex items-center gap-3 cursor-pointer group">
                      <div className="w-4 h-4 border-2 border-gray-200 rounded group-hover:border-[#fdd835] transition-colors" />
                      <span className="text-sm font-bold text-gray-500 group-hover:text-[#111111] uppercase">{range}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>
          </aside>

          {/* Product Grid */}
          <main className="flex-1">
            <div className="flex justify-between items-center mb-10">
              <h1 className="text-4xl font-black italic tracking-tighter uppercase">
                {currentCategory ? currentCategory.name : 'All Products'}
                <span className="text-sm text-gray-400 not-italic ml-4 tracking-normal">({filteredProducts.length} items)</span>
              </h1>
              <div className="flex items-center gap-4">
                <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest hidden sm:block">Sort By:</span>
                <select className="bg-gray-50 border-none rounded-lg text-xs font-bold px-4 py-2 uppercase tracking-widest focus:ring-2 focus:ring-[#fdd835]">
                  <option>Best Sellers</option>
                  <option>Price: Low to High</option>
                  <option>Price: High to Low</option>
                  <option>Newest First</option>
                </select>
              </div>
            </div>

            {filteredProducts.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredProducts.map((product, idx) => (
                  <motion.div 
                    layout
                    key={product.id}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: idx * 0.05 }}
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
                      <h3 className="font-bold text-[#111111] mb-4 line-clamp-2 h-10 leading-tight uppercase tracking-tight">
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
            ) : (
              <div className="text-center py-24 bg-gray-50 rounded-3xl">
                <div className="text-6xl mb-4">🔍</div>
                <h3 className="text-2xl font-black italic uppercase text-[#111111] mb-2">No Products Found</h3>
                <p className="text-gray-500 font-medium">Try another category or clear your filters.</p>
                <Link to="/shop" className="mt-6 inline-block bg-[#fdd835] text-[#111111] px-8 py-3 font-black uppercase tracking-widest hover:bg-black hover:text-white transition-all transform -skew-x-12">
                   <span className="inline-block skew-x-12">Show All Products</span>
                </Link>
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
}
