import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mail, Sparkles, Check, Copy } from 'lucide-react';

export default function Newsletter() {
  const [email, setEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setIsSubscribed(true);
  };

  const handleCopyCode = () => {
    navigator.clipboard.writeText('ECOSUD-15');
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <section className="py-20 bg-gradient-to-b from-stone-50/50 to-white relative overflow-hidden">
      {/* Background blobs */}
      <div className="absolute top-1/2 left-1/4 h-80 w-80 rounded-full bg-emerald-50/40 blur-3xl" />

      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="rounded-3xl bg-emerald-950 px-8 py-12 md:py-16 md:px-16 text-white relative overflow-hidden shadow-xl"
          id="newsletter-banner"
        >
          {/* Subtle decoration overlay */}
          <div className="absolute right-0 top-0 h-64 w-64 bg-radial-gradient from-emerald-800/40 to-transparent rounded-full blur-2xl" />

          <div className="max-w-2xl mx-auto text-center space-y-6">
            <AnimatePresence mode="wait">
              {!isSubscribed ? (
                <motion.div
                  key="form-state"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="space-y-5"
                >
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-800/80 px-4 py-1.5 text-[10px] font-bold tracking-widest uppercase border border-white/10">
                    <Sparkles className="h-3.5 w-3.5 text-amber-500" />
                    Special Welcoming Gift
                  </span>
                  <h3 className="font-serif text-2xl sm:text-3xl md:text-4xl font-normal italic leading-tight">
                    Join the pure cleanliness family.
                  </h3>
                  <p className="text-xs sm:text-sm text-emerald-100/80 max-w-lg mx-auto leading-relaxed font-light">
                    Subscribe for mindful living tips, new product launches, and receive a <span className="font-semibold text-emerald-200">15% discount code</span> instantly for your first botanical order.
                  </p>

                  <form onSubmit={handleSubscribe} className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3 max-w-md mx-auto">
                    <div className="relative w-full">
                      <input
                        type="email"
                        required
                        placeholder="yourname@domain.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full rounded-xl border-0 bg-white/10 px-4.5 py-3.5 pl-11 text-sm text-white placeholder-emerald-200/50 focus:bg-white/15 focus:ring-2 focus:ring-emerald-400 focus:outline-hidden transition-all shadow-inner"
                        id="newsletter-email-input"
                      />
                      <Mail className="absolute left-4 top-4.5 h-4 w-4 text-emerald-200/60" />
                    </div>
                    <button
                      type="submit"
                      className="w-full sm:w-auto rounded-xl bg-white px-7 py-3.5 text-xs font-bold text-emerald-950 shadow-md hover:bg-emerald-50 active:scale-95 transition-all flex-shrink-0 cursor-pointer"
                      id="newsletter-submit-btn"
                    >
                      Unlock 15% Off
                    </button>
                  </form>

                  <p className="text-[10px] text-emerald-200/50">
                    We strictly protect your inbox. Zero spam. Safe, organic content only. Unsubscribe anytime.
                  </p>
                </motion.div>
              ) : (
                /* Success State with interactive promo code */
                <motion.div
                  key="success-state"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="space-y-5 py-2"
                >
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-800 text-emerald-200">
                    <Check className="h-6 w-6 stroke-[3]" />
                  </div>
                  <h3 className="font-serif text-2xl sm:text-3xl font-normal italic">
                    Welcome to the Circle!
                  </h3>
                  <p className="text-xs sm:text-sm text-emerald-100/80 max-w-md mx-auto leading-relaxed font-light">
                    We've registered your email <span className="font-bold text-white">{email}</span>. Use the exclusive coupon code below at checkout to redeem your welcoming 15% discount:
                  </p>

                  {/* Coupon card */}
                  <div className="mx-auto max-w-xs rounded-2xl bg-white/10 border border-white/10 p-4 flex items-center justify-between gap-4">
                    <div className="text-left">
                      <span className="block text-[9px] font-bold text-emerald-200 uppercase tracking-widest">Your Code</span>
                      <span className="block text-lg font-mono font-bold text-white select-all">ECOSUD-15</span>
                    </div>
                    <button
                      onClick={handleCopyCode}
                      className="rounded-lg bg-white/90 p-2.5 text-emerald-950 hover:bg-white active:scale-90 transition-all flex items-center gap-1.5 text-xs font-bold"
                      id="copy-coupon-btn"
                    >
                      {copied ? <Check className="h-4 w-4 text-emerald-700" /> : <Copy className="h-4 w-4" />}
                      {copied ? 'Copied' : 'Copy'}
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
