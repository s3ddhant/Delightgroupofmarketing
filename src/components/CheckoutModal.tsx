import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, CheckCircle, CreditCard, ShieldCheck, Truck, Sparkles, ArrowRight } from 'lucide-react';
import { CartItem } from '../types';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onClearCart: () => void;
}

export default function CheckoutModal({
  isOpen,
  onClose,
  cartItems,
  onClearCart,
}: CheckoutModalProps) {
  const [step, setStep] = useState<'form' | 'success'>('form');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [zip, setZip] = useState('');
  const [cardNumber, setCardNumber] = useState('');
  const [expiry, setExpiry] = useState('');
  const [cvv, setCvv] = useState('');
  const [carbonOffset, setCarbonOffset] = useState(true);

  if (!isOpen) return null;

  const subtotal = cartItems.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  const shipping = subtotal >= 50 ? 0 : 4.99;
  const total = subtotal + shipping;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !address || !cardNumber) {
      alert('Please fill out the required shipping and billing details.');
      return;
    }
    setStep('success');
  };

  const handleFinish = () => {
    onClearCart();
    setStep('form');
    onClose();
  };

  const orderNumber = `PS-${Math.floor(100000 + Math.random() * 900000)}`;
  const deliveryDate = new Date();
  deliveryDate.setDate(deliveryDate.getDate() + 3);
  const formattedDate = deliveryDate.toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto" id="checkout-modal-root">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.5 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black"
          id="checkout-backdrop"
        />

        {/* Modal Panel */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 30 }}
          transition={{ type: 'spring', damping: 28, stiffness: 300 }}
          className="relative z-50 w-full max-w-2xl max-h-[92vh] overflow-y-auto rounded-2xl bg-white shadow-2xl smooth-scroll"
          id="checkout-panel"
        >
          {/* Header */}
          <div className="flex items-center justify-between border-b border-stone-100 px-6 py-4 bg-stone-50/50">
            <div className="flex items-center gap-2">
              <ShieldCheck className="h-5 w-5 text-emerald-700" />
              <h3 className="font-sans text-base font-semibold text-stone-900">
                {step === 'form' ? 'Secure Checkout' : 'Order Confirmed'}
              </h3>
            </div>
            {step === 'form' && (
              <button
                onClick={onClose}
                className="rounded-full p-1 text-stone-400 hover:bg-stone-100 hover:text-stone-700 transition-colors"
                id="checkout-close-btn"
              >
                <X className="h-5 w-5" />
              </button>
            )}
          </div>

          {step === 'form' ? (
            <form onSubmit={handleSubmit} className="p-6 md:p-8 space-y-6">
              {/* Layout split in columns */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Shipping Form */}
                <div className="space-y-4">
                  <h4 className="text-xs font-bold text-stone-800 uppercase tracking-wider flex items-center gap-1.5">
                    <Truck className="h-4 w-4 text-emerald-700" />
                    Shipping Details
                  </h4>
                  <div>
                    <label className="block text-[11px] font-semibold text-stone-600 mb-1">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Jane Doe"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full rounded-lg border border-stone-200 px-3 py-2 text-xs text-stone-800 focus:border-emerald-600 focus:outline-hidden transition-all shadow-xs"
                      id="shipping-name"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-semibold text-stone-600 mb-1">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="jane@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full rounded-lg border border-stone-200 px-3 py-2 text-xs text-stone-800 focus:border-emerald-600 focus:outline-hidden transition-all shadow-xs"
                      id="shipping-email"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-semibold text-stone-600 mb-1">
                      Street Address *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="123 Olive Blossom Way"
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      className="w-full rounded-lg border border-stone-200 px-3 py-2 text-xs text-stone-800 focus:border-emerald-600 focus:outline-hidden transition-all shadow-xs"
                      id="shipping-address"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[11px] font-semibold text-stone-600 mb-1">
                        City *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="Portland"
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        className="w-full rounded-lg border border-stone-200 px-3 py-2 text-xs text-stone-800 focus:border-emerald-600 focus:outline-hidden transition-all shadow-xs"
                        id="shipping-city"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-semibold text-stone-600 mb-1">
                        Zip Code *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="97201"
                        value={zip}
                        onChange={(e) => setZip(e.target.value)}
                        className="w-full rounded-lg border border-stone-200 px-3 py-2 text-xs text-stone-800 focus:border-emerald-600 focus:outline-hidden transition-all shadow-xs"
                        id="shipping-zip"
                      />
                    </div>
                  </div>
                </div>

                {/* Billing Details */}
                <div className="space-y-4">
                  <h4 className="text-xs font-bold text-stone-800 uppercase tracking-wider flex items-center gap-1.5">
                    <CreditCard className="h-4 w-4 text-emerald-700" />
                    Payment Details
                  </h4>
                  <div>
                    <label className="block text-[11px] font-semibold text-stone-600 mb-1">
                      Card Number *
                    </label>
                    <div className="relative">
                      <input
                        type="text"
                        required
                        placeholder="4111 2222 3333 4444"
                        value={cardNumber}
                        onChange={(e) => setCardNumber(e.target.value)}
                        className="w-full rounded-lg border border-stone-200 pl-9 pr-3 py-2 text-xs text-stone-800 focus:border-emerald-600 focus:outline-hidden transition-all shadow-xs"
                        id="billing-card"
                      />
                      <CreditCard className="absolute left-3 top-2.5 h-4 w-4 text-stone-400" />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[11px] font-semibold text-stone-600 mb-1">
                        Expiration *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="MM/YY"
                        maxLength={5}
                        value={expiry}
                        onChange={(e) => setExpiry(e.target.value)}
                        className="w-full rounded-lg border border-stone-200 px-3 py-2 text-xs text-stone-800 focus:border-emerald-600 focus:outline-hidden transition-all shadow-xs"
                        id="billing-expiry"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-semibold text-stone-600 mb-1">
                        CVV *
                      </label>
                      <input
                        type="password"
                        required
                        maxLength={3}
                        placeholder="123"
                        value={cvv}
                        onChange={(e) => setCvv(e.target.value)}
                        className="w-full rounded-lg border border-stone-200 px-3 py-2 text-xs text-stone-800 focus:border-emerald-600 focus:outline-hidden transition-all shadow-xs"
                        id="billing-cvv"
                      />
                    </div>
                  </div>

                  {/* Eco Option Checkbox */}
                  <div className="mt-4 rounded-xl bg-emerald-50/50 border border-emerald-100/30 p-3 flex items-start gap-3">
                    <input
                      type="checkbox"
                      id="carbon-offset-input"
                      checked={carbonOffset}
                      onChange={(e) => setCarbonOffset(e.target.checked)}
                      className="mt-0.5 rounded text-emerald-700 focus:ring-emerald-600 h-3.5 w-3.5"
                    />
                    <div>
                      <label htmlFor="carbon-offset-input" className="block text-[11px] font-bold text-emerald-900 cursor-pointer">
                        Free Carbon-Neutral Shipping
                      </label>
                      <p className="text-[10px] text-emerald-700 leading-normal mt-0.5">
                        We offset 100% of greenhouse gases associated with this shipping package via certified sustainable reforestation programs.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Order Total summary & Submit */}
              <div className="border-t border-stone-100 pt-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 bg-stone-50/30 -mx-6 -mb-6 p-6 md:-mx-8 md:-mb-8 md:p-8 mt-4 rounded-b-2xl">
                <div>
                  <span className="text-xs text-stone-400 block font-medium">Grand Total</span>
                  <span className="text-xl font-black text-stone-900">${total.toFixed(2)}</span>
                </div>

                <button
                  type="submit"
                  className="flex items-center justify-center gap-2 rounded-xl bg-emerald-800 px-8 py-3.5 text-xs font-bold text-white shadow-lg shadow-emerald-900/10 hover:bg-emerald-700 active:scale-95 transition-all"
                  id="checkout-submit-btn"
                >
                  Pay Secures with Stripe
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </form>
          ) : (
            /* Success State */
            <div className="p-8 text-center space-y-6">
              <motion.div
                initial={{ scale: 0.5, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ type: 'spring', damping: 15 }}
                className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-700"
              >
                <CheckCircle className="h-10 w-10 stroke-[2.5]" />
              </motion.div>

              <div className="space-y-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-[10px] font-bold text-emerald-800 uppercase tracking-wider">
                  <Sparkles className="h-3.5 w-3.5 text-emerald-600" />
                  Order Placed Successfully
                </span>
                <h3 className="font-sans text-2xl font-bold text-stone-900">
                  Thank You, {name}!
                </h3>
                <p className="text-xs text-stone-500 max-w-md mx-auto leading-relaxed">
                  We have sent a digital receipt and tracking coordinates to <span className="font-semibold text-stone-700">{email}</span>. Your organic products are being hand-packed inside our plastic-free biodegradable shipping boxes.
                </p>
              </div>

              {/* Order Specs */}
              <div className="mx-auto max-w-sm rounded-2xl border border-stone-100 bg-stone-50/50 p-4 space-y-2.5 text-left text-xs">
                <div className="flex justify-between">
                  <span className="text-stone-400 font-medium">Order Number</span>
                  <span className="font-mono font-bold text-stone-800">{orderNumber}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-stone-400 font-medium">Estimated Arrival</span>
                  <span className="font-semibold text-emerald-800">{formattedDate}</span>
                </div>
                <div className="flex justify-between border-t border-stone-100 pt-2 text-sm font-bold text-stone-950">
                  <span>Total Debited</span>
                  <span>${total.toFixed(2)}</span>
                </div>
              </div>

              <div className="pt-2">
                <button
                  onClick={handleFinish}
                  className="rounded-xl bg-stone-900 px-8 py-3 text-xs font-bold text-white hover:bg-stone-800 transition-all shadow-md shadow-stone-900/15"
                  id="checkout-success-continue-btn"
                >
                  Continue Browsing
                </button>
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
