import { motion, AnimatePresence } from 'motion/react';
import { X, Star, Droplet, Shield, Leaf, Heart, ShoppingBag, Check } from 'lucide-react';
import { Product } from '../types';
import React, { useState } from 'react';

interface ProductDetailModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (product: Product, quantity: number) => void;
}

export default function ProductDetailModal({
  product,
  onClose,
  onAddToCart,
}: ProductDetailModalProps) {
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  if (!product) return null;

  const handleAdd = () => {
    onAddToCart(product, quantity);
    setAdded(true);
    setTimeout(() => {
      setAdded(false);
      onClose();
    }, 1200);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto" id="product-detail-modal-root">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.5 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black"
          id="product-detail-backdrop"
        />

        {/* Modal Container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ type: 'spring', damping: 25, stiffness: 350 }}
          className="relative z-50 flex w-full max-w-4xl flex-col overflow-y-auto max-h-[92vh] rounded-2xl bg-white shadow-2xl md:flex-row md:h-[600px] md:overflow-hidden smooth-scroll"
          id={`product-detail-card-${product.id}`}
        >
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-3 right-3 z-20 rounded-full bg-white/90 p-2 text-stone-500 shadow-md hover:bg-white hover:text-stone-900 transition-all active:scale-95"
            aria-label="Close details"
            id="product-detail-close-btn"
          >
            <X className="h-5 w-5" />
          </button>

          {/* Left Column: Image & Badges */}
          <div className="relative h-56 w-full sm:h-64 md:h-full md:w-1/2 bg-stone-50 flex-shrink-0">
            <img
              src={product.image}
              alt={product.name}
              decoding="async"
              className="h-full w-full object-cover"
              referrerPolicy="no-referrer"
            />
            {product.isPopular && (
              <span className="absolute top-4 left-4 rounded-full bg-amber-500/90 px-3.5 py-1 text-[10px] font-bold text-white uppercase tracking-wider backdrop-blur-xs">
                Best Seller
              </span>
            )}
            <div className="absolute bottom-4 left-4 flex gap-2">
              <span className="flex items-center gap-1 rounded-lg bg-white/95 px-2.5 py-1 text-xs font-semibold text-stone-800 shadow-sm backdrop-blur-xs">
                <Leaf className="h-3.5 w-3.5 text-emerald-600" />
                100% Eco
              </span>
              <span className="flex items-center gap-1 rounded-lg bg-white/95 px-2.5 py-1 text-xs font-semibold text-stone-800 shadow-sm backdrop-blur-xs">
                <Shield className="h-3.5 w-3.5 text-emerald-600" />
                Dermatested
              </span>
            </div>
          </div>

          {/* Right Column: Dynamic E-commerce Copy */}
          <div className="flex-1 overflow-y-auto p-6 md:p-8 flex flex-col justify-between">
            <div>
              {/* Category & Rating */}
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-emerald-800">
                  {product.categoryLabel} • {product.volume}
                </span>
                <div className="flex items-center gap-1 text-xs font-semibold text-stone-700 bg-stone-50 px-2 py-1 rounded-lg">
                  <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                  <span>{product.rating}</span>
                  <span className="text-stone-400">({product.reviewCount} reviews)</span>
                </div>
              </div>

              {/* Title & Scent */}
              <h3 className="mt-3 font-sans text-2xl font-bold text-stone-900 leading-tight">
                {product.name}
              </h3>
              
              <div className="mt-4 rounded-xl bg-emerald-50/40 border border-emerald-50 p-3.5">
                <p className="text-xs font-bold text-emerald-900 flex items-center gap-1.5 uppercase tracking-wide">
                  <Droplet className="h-3.5 w-3.5 text-emerald-600" />
                  Scent Profile
                </p>
                <p className="mt-1 text-xs text-stone-600 italic">
                  "{product.scentProfile}"
                </p>
              </div>

              {/* Description */}
              <p className="mt-4 text-xs text-stone-500 leading-relaxed">
                {product.longDescription}
              </p>

              {/* Benefits Checklist */}
              <div className="mt-5">
                <h4 className="text-xs font-bold text-stone-800 uppercase tracking-wider">
                  Key Benefits
                </h4>
                <ul className="mt-2.5 space-y-2">
                  {product.benefits.map((benefit, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-xs text-stone-600">
                      <span className="flex h-4 w-4 items-center justify-center rounded-full bg-emerald-100 text-emerald-800 flex-shrink-0 mt-0.5">
                        <Check className="h-2.5 w-2.5 stroke-[3]" />
                      </span>
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Ingredients Details */}
              <div className="mt-5 border-t border-stone-100 pt-4">
                <h4 className="text-xs font-bold text-stone-800 uppercase tracking-wider">
                  Ingredients List
                </h4>
                <p className="mt-1 text-xs text-stone-500 leading-normal">
                  {product.ingredients.join(', ')}
                </p>
              </div>
            </div>

            {/* Price & Cart Actions */}
            <div className="mt-6 border-t border-stone-100 pt-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div>
                <span className="text-xs text-stone-400 block font-medium">Price Per Bottle</span>
                <span className="text-2xl font-extrabold text-stone-900">${product.price.toFixed(2)}</span>
              </div>

              <div className="flex items-center gap-3">
                {/* Quantity */}
                <div className="flex items-center rounded-xl border border-stone-200 bg-white shadow-xs p-1">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="rounded-lg p-1.5 text-stone-500 hover:bg-stone-50 hover:text-stone-800 transition-colors"
                    id="modal-qty-minus"
                  >
                    <X className="h-3 w-3 rotate-45" />
                  </button>
                  <span className="w-8 text-center text-xs font-bold text-stone-800">
                    {quantity}
                  </span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="rounded-lg p-1.5 text-stone-500 hover:bg-stone-50 hover:text-stone-800 transition-colors"
                    id="modal-qty-plus"
                  >
                    <PlusIcon className="h-3 w-3" />
                  </button>
                </div>

                {/* Add to Cart CTA */}
                <button
                  onClick={handleAdd}
                  disabled={added}
                  className={`flex items-center justify-center gap-2 rounded-xl px-6 py-3 text-xs font-bold text-white transition-all active:scale-[0.98] ${
                    added
                      ? 'bg-emerald-600 shadow-md shadow-emerald-700/15'
                      : 'bg-emerald-800 shadow-md shadow-emerald-900/10 hover:bg-emerald-700'
                  }`}
                  id="modal-add-to-cart"
                >
                  {added ? (
                    <>
                      <Check className="h-4 w-4" />
                      Added!
                    </>
                  ) : (
                    <>
                      <ShoppingBag className="h-4 w-4" />
                      Add to Basket — ${(product.price * quantity).toFixed(2)}
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}

// Inline Plus icon since it isn't always easily named or imported depending on version
function PlusIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="1em"
      height="1em"
      stroke="currentColor"
      strokeWidth="2.5"
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <line x1="12" y1="5" x2="12" y2="19" />
      <line x1="5" y1="12" x2="19" y2="12" />
    </svg>
  );
}
