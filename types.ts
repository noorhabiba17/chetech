/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Product {
  id: number;
  name: string;
  price: number;
  originalPrice: number;
  rating: number;
  reviews: number;
  image: string;
  tag?: string;
  category: string;
  description?: string;
  benefits?: string[];
  flavors?: string[];
  sizes?: string[];
}

export interface Category {
  id: number;
  name: string;
  icon: string;
  slug: string;
}
