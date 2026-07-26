import { motion, AnimatePresence } from 'motion/react';
import { X, Minus, Plus, ShoppingBag, Trash2, ArrowRight } from 'lucide-react';
import { CartItem } from '../types';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onUpdateQuantity: (productId: string, quantity: number) => void;
  onRemoveItem: (productId: string) => void;
  onCheckout: () => void;
}

export default function CartDrawer({
  isOpen,
  onClose,
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  onCheckout,
}: CartDrawerProps) {
  const subtotal = cartItems.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  const freeShippingThreshold = 50;
  const shippingProgress = Math.min((subtotal / freeShippingThreshold) * 100, 100);
  const remainingForFreeShipping = Math.max(freeShippingThreshold - subtotal, 0);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Dark Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.5 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-50 bg-black"
            id="cart-overlay"
          />

          {/* Cart Panel */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'tween', duration: 0.35, ease: 'easeOut' }}
            className="fixed top-0 right-0 z-50 flex h-full w-full flex-col bg-white shadow-2xl sm:max-w-md"
            id="cart-panel"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-stone-100 p-6">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="h-5 w-5 text-emerald-700" />
                <h2 className="font-sans text-xl font-semibold text-stone-900">Your Basket</h2>
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-emerald-50 text-xs font-semibold text-emerald-800">
                  {cartItems.reduce((sum, item) => sum + item.quantity, 0)}
                </span>
              </div>
              <button
                onClick={onClose}
                className="rounded-full p-2 text-stone-400 hover:bg-stone-50 hover:text-stone-700 transition-colors"
                aria-label="Close cart"
                id="cart-close-btn"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Free Shipping Tracker */}
            <div className="bg-emerald-50/50 p-6 border-b border-emerald-100/30">
              {remainingForFreeShipping > 0 ? (
                <p className="text-xs text-emerald-800 font-medium">
                  Add <span className="font-semibold">${remainingForFreeShipping.toFixed(2)}</span> more to unlock <span className="underline decoration-wavy">Free Eco-Shipping</span>!
                </p>
              ) : (
                <p className="text-xs text-emerald-800 font-bold flex items-center gap-1.5">
                  🎉 Congratulations! Your order qualifies for <span className="underline decoration-wavy">Free Eco-Shipping</span>.
                </p>
              )}
              <div className="mt-2.5 h-1.5 w-full rounded-full bg-emerald-100/60 overflow-hidden">
                <div
                  className="h-full rounded-full bg-emerald-600 transition-all duration-500 ease-out"
                  style={{ width: `${shippingProgress}%` }}
                />
              </div>
            </div>

            {/* Items List */}
            <div className="flex-1 overflow-y-auto p-6 space-y-5 smooth-scroll">
              {cartItems.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center py-12">
                  <div className="mb-4 rounded-full bg-stone-50 p-6 text-stone-300">
                    <ShoppingBag className="h-12 w-12 stroke-[1.25]" />
                  </div>
                  <h3 className="text-base font-semibold text-stone-800">Your basket is empty</h3>
                  <p className="mt-1 text-xs text-stone-400 max-w-[240px] mx-auto">
                    Fill it with our premium botanical handwashes and eco-friendly liquid cleaners.
                  </p>
                  <button
                    onClick={onClose}
                    className="mt-6 rounded-full bg-emerald-800 px-6 py-2.5 text-xs font-semibold text-white shadow-md shadow-emerald-800/10 hover:bg-emerald-700 transition-all duration-200"
                    id="cart-shop-now-btn"
                  >
                    Start Shopping
                  </button>
                </div>
              ) : (
                cartItems.map((item) => (
                  <motion.div
                    key={item.product.id}
                    layout
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="flex items-center gap-4 border-b border-stone-50 pb-5 last:border-0 last:pb-0"
                    id={`cart-item-${item.product.id}`}
                  >
                    {/* Product Image */}
                    <div className="h-20 w-20 flex-shrink-0 overflow-hidden rounded-xl bg-stone-50 border border-stone-100/50">
                      <img
                        src={item.product.image}
                        alt={item.product.name}
                        className="h-full w-full object-cover"
                        referrerPolicy="no-referrer"
                      />
                    </div>

                    {/* Product Details */}
                    <div className="flex-1 min-w-0">
                      <span className="inline-block text-[10px] font-bold text-emerald-800 tracking-wider uppercase mb-0.5">
                        {item.product.categoryLabel} ({item.product.volume})
                      </span>
                      <h4 className="truncate text-sm font-semibold text-stone-800 hover:text-emerald-800 transition-colors cursor-pointer">
                        {item.product.name}
                      </h4>
                      <p className="mt-0.5 text-xs font-bold text-stone-900">
                        ${item.product.price.toFixed(2)}
                      </p>

                      {/* Quantity Selector */}
                      <div className="mt-2.5 flex items-center justify-between">
                        <div className="flex items-center rounded-lg border border-stone-200 bg-white shadow-sm p-0.5">
                          <button
                            onClick={() => onUpdateQuantity(item.product.id, item.quantity - 1)}
                            className="rounded-md p-1 text-stone-500 hover:bg-stone-50 hover:text-stone-800 transition-colors"
                            aria-label="Decrease quantity"
                            id={`qty-minus-${item.product.id}`}
                          >
                            <Minus className="h-3 w-3" />
                          </button>
                          <span className="w-8 text-center text-xs font-semibold text-stone-800">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => onUpdateQuantity(item.product.id, item.quantity + 1)}
                            className="rounded-md p-1 text-stone-500 hover:bg-stone-50 hover:text-stone-800 transition-colors"
                            aria-label="Increase quantity"
                            id={`qty-plus-${item.product.id}`}
                          >
                            <Plus className="h-3 w-3" />
                          </button>
                        </div>

                        <button
                          onClick={() => onRemoveItem(item.product.id)}
                          className="flex items-center gap-1 text-[11px] font-medium text-stone-400 hover:text-rose-600 transition-colors"
                          id={`remove-item-${item.product.id}`}
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                          Remove
                        </button>
                      </div>
                    </div>
                  </motion.div>
                ))
              )}
            </div>

            {/* Footer Summary */}
            {cartItems.length > 0 && (
              <div className="border-t border-stone-100 p-6 bg-stone-50/50 space-y-4">
                <div className="space-y-2">
                  <div className="flex justify-between text-xs text-stone-500">
                    <span>Subtotal</span>
                    <span className="font-medium text-stone-800">${subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-xs text-stone-500">
                    <span>Shipping</span>
                    <span>
                      {remainingForFreeShipping === 0 ? (
                        <span className="text-emerald-700 font-semibold uppercase tracking-wider text-[10px]">Free</span>
                      ) : (
                        '$4.99'
                      )}
                    </span>
                  </div>
                  <div className="border-t border-stone-100 my-2 pt-2 flex justify-between text-sm font-bold text-stone-900">
                    <span>Total Estimated</span>
                    <span>
                      ${(subtotal + (remainingForFreeShipping === 0 ? 0 : 4.99)).toFixed(2)}
                    </span>
                  </div>
                </div>

                <button
                  onClick={onCheckout}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-800 py-3.5 text-sm font-semibold text-white shadow-lg shadow-emerald-900/10 hover:bg-emerald-700 active:scale-[0.98] transition-all duration-200"
                  id="checkout-trigger-btn"
                >
                  Proceed to Checkout
                  <ArrowRight className="h-4 w-4" />
                </button>

                <p className="text-center text-[10px] text-stone-400">
                  Tax and final delivery details calculated at check out.
                </p>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
