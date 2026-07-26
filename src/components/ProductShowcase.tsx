import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { products } from '../data';
import { Product } from '../types';
import ProductCard from './ProductCard';
import { Sparkles, Grid, SlidersHorizontal, ArrowUpDown } from 'lucide-react';

interface ProductShowcaseProps {
  onAddToCart: (product: Product, quantity: number) => void;
  onSelectProduct: (product: Product) => void;
}

type CategoryFilter = 'all' | 'citrus' | 'floral' | 'fruity';
type SortOption = 'default' | 'price-low' | 'price-high' | 'popular';

export default function ProductShowcase({ onAddToCart, onSelectProduct }: ProductShowcaseProps) {
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>('all');
  const [sortBy, setSortBy] = useState<SortOption>('default');

  const categories: { label: string; value: CategoryFilter }[] = [
    { label: 'All Handwashes', value: 'all' },
    { label: 'Citrus Hygiene', value: 'citrus' },
    { label: 'Floral Care', value: 'floral' },
    { label: 'Fruity Care', value: 'fruity' },
  ];

  // Filtering Logic
  const filteredProducts = products.filter((product) => {
    if (activeCategory === 'all') return true;
    return product.category === activeCategory;
  });

  // Sorting Logic
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sortBy === 'price-low') return a.price - b.price;
    if (sortBy === 'price-high') return b.price - a.price;
    if (sortBy === 'popular') return b.reviewCount - a.reviewCount;
    return 0; // default (from list order)
  });

  return (
    <section id="products" className="py-24 bg-white relative">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-stone-100 pb-8">
          <div className="space-y-2.5 max-w-xl text-left">
            <span className="text-xs font-bold uppercase tracking-widest text-amber-500 block">
              Our Curated Offerings
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-normal italic text-emerald-800 tracking-tight">
              Explore our range of natural liquids.
            </h2>
            <p className="text-xs text-stone-500 leading-normal font-light">
              Carefully formulated utilizing concentrated plant actives and premium essential oils to deliver professional cleansing power safely.
            </p>
          </div>

          {/* Sorting Dropdown */}
          <div className="flex items-center gap-2 self-start md:self-end bg-stone-50/70 border border-stone-100 p-2 rounded-xl" id="sort-controls-container">
            <SlidersHorizontal className="h-4 w-4 text-stone-400 flex-shrink-0" />
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              className="text-xs font-semibold text-stone-700 bg-transparent border-0 focus:outline-hidden focus:ring-0 cursor-pointer"
              id="sort-select-dropdown"
            >
              <option value="default">Default Sort</option>
              <option value="popular">Most Popular</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
            </select>
          </div>
        </div>

        {/* Filter Navigation Category Tabs */}
        <div className="flex flex-wrap items-center gap-2.5 mt-8" id="category-filter-tabs">
          {categories.map((cat) => (
            <button
              key={cat.value}
              onClick={() => setActiveCategory(cat.value)}
              className={`relative rounded-full px-5 py-2.5 text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                activeCategory === cat.value
                  ? 'text-white'
                  : 'text-stone-500 bg-stone-50 hover:bg-stone-100/80 hover:text-stone-800'
              }`}
              id={`filter-tab-${cat.value}`}
            >
              <span className="relative z-10">{cat.label}</span>
              {activeCategory === cat.value && (
                <motion.span
                  layoutId="activeCategoryBG"
                  className="absolute inset-0 rounded-full bg-emerald-800 shadow-sm"
                  transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                />
              )}
            </button>
          ))}
        </div>

        {/* Grid of Product Cards */}
        <div className="mt-12" id="products-grid-wrapper">
          <AnimatePresence mode="popLayout">
            <motion.div
              layout
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8"
            >
              {sortedProducts.map((prod) => (
                <motion.div
                  key={prod.id}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3 }}
                >
                  <ProductCard
                    product={prod}
                    onAddToCart={onAddToCart}
                    onSelectProduct={onSelectProduct}
                  />
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>

          {/* Zero results placeholder */}
          {sortedProducts.length === 0 && (
            <div className="text-center py-24 bg-stone-50 rounded-2xl border border-stone-100 mt-12">
              <p className="text-sm font-semibold text-stone-600">No products found in this category.</p>
              <button
                onClick={() => setActiveCategory('all')}
                className="mt-4 rounded-full bg-emerald-800 px-6 py-2.5 text-xs font-semibold text-white hover:bg-emerald-700 transition-colors"
                id="reset-filter-btn"
              >
                Show All Products
              </button>
            </div>
          )}
        </div>

        {/* Dynamic Refill Prompt banner */}
        <div className="mt-20 rounded-3xl bg-emerald-100/40 border border-emerald-200/40 p-8 md:p-12 flex flex-col md:flex-row md:items-center justify-between gap-8">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-200/60 px-2.5 py-1 text-[10px] font-bold text-emerald-900 uppercase">
              <Sparkles className="h-3.5 w-3.5 text-amber-500" /> Eco Smart Choice
            </div>
            <h3 className="font-serif text-xl md:text-2xl font-normal italic text-emerald-800">
              Looking for long-term sustainability?
            </h3>
            <p className="text-xs text-stone-500 max-w-xl leading-relaxed font-light">
              Each of our bottles can be completely refilled with our biodegradable paper-carton liquid pouches. Keep the beautiful amber container, reduce plastic consumption by 84%, and save 15% on every refill bundle.
            </p>
          </div>
          <button
            onClick={() => setActiveCategory('all')}
            className="flex items-center justify-center gap-1.5 rounded-full bg-emerald-800 hover:bg-emerald-700 text-white px-7 py-3.5 text-xs font-bold transition-all shadow-sm flex-shrink-0 self-start md:self-center"
            id="explore-refills-btn"
          >
            Explore Refill Bundles
          </button>
        </div>

      </div>
    </section>
  );
}
