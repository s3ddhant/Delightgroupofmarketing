import { motion } from 'motion/react';
import { Star, ShoppingBag, Eye, Heart } from 'lucide-react';
import { Product } from '../types';
import React, { useState } from 'react';

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product, quantity: number) => void;
  onSelectProduct: (product: Product) => void;
}

export default function ProductCard({
  product,
  onAddToCart,
  onSelectProduct,
}: ProductCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  const [isLiked, setIsLiked] = useState(false);
  const [added, setAdded] = useState(false);

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.stopPropagation();
    onAddToCart(product, 1);
    setAdded(true);
    setTimeout(() => setAdded(false), 1200);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.4 }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="group relative flex flex-col overflow-hidden rounded-2xl border border-stone-200/50 bg-white p-3.5 transition-all duration-300 hover:border-emerald-700/30 hover:shadow-xl hover:shadow-stone-200/50 cursor-pointer"
      onClick={() => onSelectProduct(product)}
      id={`product-card-${product.id}`}
    >
      {/* Favorite Button */}
      <button
        onClick={(e) => {
          e.stopPropagation();
          setIsLiked(!isLiked);
        }}
        className="absolute top-6 right-6 z-10 flex h-8.5 w-8.5 items-center justify-center rounded-full bg-white/95 text-stone-400 shadow-sm transition-all hover:scale-105 hover:text-rose-500 active:scale-95"
        aria-label="Add to favorites"
        id={`fav-btn-${product.id}`}
      >
        <Heart className={`h-4 w-4 ${isLiked ? 'fill-rose-500 text-rose-500' : ''}`} />
      </button>

      {/* Product Image Stage */}
      <div className="relative aspect-square overflow-hidden rounded-xl bg-stone-50">
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
          referrerPolicy="no-referrer"
        />

        {product.isPopular && (
          <span className="absolute top-2.5 left-2.5 rounded-md bg-amber-500 px-2.5 py-0.5 text-[9px] font-bold text-white uppercase tracking-wider shadow-xs">
            Popular
          </span>
        )}

        {/* Action Buttons Overlay (Desktop only, visible on hover) */}
        <div className="absolute inset-0 bg-stone-900/10 opacity-0 group-hover:opacity-100 transition-opacity duration-350 flex items-center justify-center gap-2.5">
          {/* Quick View Button */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={(e) => {
              e.stopPropagation();
              onSelectProduct(product);
            }}
            className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-stone-800 shadow-lg hover:bg-emerald-800 hover:text-white transition-all cursor-pointer"
            title="Quick View"
            id={`quickview-${product.id}`}
          >
            <Eye className="h-4.5 w-4.5" />
          </motion.button>

          {/* Quick Add Button */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleQuickAdd}
            disabled={added}
            className={`flex h-11 w-11 items-center justify-center rounded-full shadow-lg transition-all cursor-pointer ${
              added
                ? 'bg-emerald-600 text-white'
                : 'bg-white text-stone-800 hover:bg-emerald-800 hover:text-white'
            }`}
            title="Add to Basket"
            id={`quickadd-${product.id}`}
          >
            {added ? (
              <svg viewBox="0 0 24 24" className="h-5 w-5 fill-none stroke-current stroke-[3]">
                <polyline points="20 6 9 17 4 12" />
              </svg>
            ) : (
              <ShoppingBag className="h-4.5 w-4.5" />
            )}
          </motion.button>
        </div>
      </div>

      {/* Product Information */}
      <div className="mt-4 flex-1 flex flex-col justify-between">
        <div className="space-y-1">
          {/* Category Label and Volume */}
          <div className="flex items-center justify-between text-[10px] font-extrabold tracking-widest text-amber-500 uppercase">
            <span>{product.categoryLabel}</span>
            <span className="text-stone-400 font-bold">{product.volume}</span>
          </div>

          {/* Title */}
          <h4 className="font-serif text-sm font-semibold italic text-emerald-800 tracking-tight leading-snug group-hover:text-emerald-700 transition-colors line-clamp-1">
            {product.name}
          </h4>

          {/* Scent tagline */}
          <p className="text-[11px] text-stone-400 italic line-clamp-1">
            "{product.scentProfile}"
          </p>
        </div>

        {/* Rating and Price Row */}
        <div className="mt-3.5 pt-2.5 border-t border-stone-50 flex items-center justify-between">
          <div className="flex items-center gap-1 bg-emerald-50 px-2 py-0.5 rounded-md">
            <Star className="h-3 w-3 fill-amber-500 text-amber-500" />
            <span className="text-[11px] font-bold text-emerald-800">{product.rating}</span>
          </div>
          <span className="font-serif text-base font-bold text-emerald-800">
            ${product.price.toFixed(2)}
          </span>
        </div>
      </div>

      {/* Mobile Add To Cart Button (Always visible on mobile/tablet screens) */}
      <div className="mt-3 block lg:hidden">
        <button
          onClick={handleQuickAdd}
          disabled={added}
          className={`flex w-full items-center justify-center gap-1.5 rounded-xl py-2.5 text-xs font-bold text-white transition-all active:scale-[0.98] ${
            added ? 'bg-emerald-600' : 'bg-emerald-800 hover:bg-emerald-700'
          }`}
          id={`mobile-quickadd-btn-${product.id}`}
        >
          {added ? (
            'Added to Basket!'
          ) : (
            <>
              <ShoppingBag className="h-3.5 w-3.5" />
              Add to Basket
            </>
          )}
        </button>
      </div>
    </motion.div>
  );
}
