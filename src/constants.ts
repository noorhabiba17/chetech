/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Product, Category } from './types';

export const CATEGORIES: Category[] = [
  { id: 1, name: 'Proteins', icon: '⚡', slug: 'proteins' },
  { id: 2, name: 'Gainers', icon: '💪', slug: 'gainers' },
  { id: 3, name: 'Pre/Post Workout', icon: '🏃', slug: 'workout' },
  { id: 4, name: 'Vitamins', icon: '💊', slug: 'wellness' },
  { id: 5, name: 'Fat Loss', icon: '🔥', slug: 'fat-loss' },
  { id: 6, name: 'Accessories', icon: '🎒', slug: 'accessories' },
];

export const PRODUCTS: Product[] = [
  {
    id: 101,
    name: 'BioZyme Whey Protein - 2kg',
    price: 6499,
    originalPrice: 7999,
    rating: 4.8,
    reviews: 1240,
    image: 'https://images.unsplash.com/photo-1594498257602-0175c0f44ec9?auto=format&fit=crop&q=80&w=800',
    tag: 'Best Seller',
    category: 'proteins',
    description: 'MuscleBlaze Biozyme Whey Protein is the highest-rated whey protein in India. Its Enhanced Absorption Formula (EAF®) ensures 50% higher protein absorption & 60% higher BCAA absorption compared to other whey proteins.',
    benefits: ['50% Higher Protein Absorption', 'Clinically Tested', 'World-Class Lab Testing'],
    flavors: ['Rich Milk Chocolate', 'Cafe Mocha', 'Gourmet Vanilla'],
    sizes: ['1kg', '2kg', '4kg']
  },
  {
    id: 102,
    name: 'Creatine Monohydrate - 250g',
    price: 1299,
    originalPrice: 1799,
    rating: 4.7,
    reviews: 850,
    image: 'https://images.unsplash.com/photo-1593095948071-474c5cc2989d?auto=format&fit=crop&q=80&w=400',
    tag: 'Trending',
    category: 'workout'
  },
  {
    id: 103,
    name: 'Fuel One Mass Gainer - 5kg',
    price: 4299,
    originalPrice: 5499,
    rating: 4.5,
    reviews: 620,
    image: 'https://images.unsplash.com/photo-1579722822860-eb2083b63e51?auto=format&fit=crop&q=80&w=400',
    tag: 'Special Offer',
    category: 'gainers'
  },
  {
    id: 104,
    name: 'Pre-Workout WrathX - 300g',
    price: 1999,
    originalPrice: 2499,
    rating: 4.9,
    reviews: 430,
    image: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&q=80&w=400',
    tag: 'High Demand',
    category: 'workout'
  },
  {
    id: 105,
    name: 'High Protein Peanut Butter - 1kg',
    price: 499,
    originalPrice: 650,
    rating: 4.6,
    reviews: 2100,
    image: 'https://images.unsplash.com/photo-1590301157890-4810ed352733?auto=format&fit=crop&q=80&w=400',
    tag: 'Healthy Snack',
    category: 'fat-loss'
  },
  {
    id: 106,
    name: 'MB-Vite Multivitamins - 60 tabs',
    price: 799,
    originalPrice: 999,
    rating: 4.8,
    reviews: 3200,
    image: 'https://images.unsplash.com/photo-1584017911766-d451b3d0e843?auto=format&fit=crop&q=80&w=400',
    tag: 'Daily Essential',
    category: 'wellness'
  }
];
