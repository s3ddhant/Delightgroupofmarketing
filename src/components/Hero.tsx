import { motion } from 'motion/react';
import { Sparkles, ArrowRight, Leaf, ShieldAlert } from 'lucide-react';
import { PRODUCT_IMAGES } from '../productImages';

interface HeroProps {
  onScrollToSection: (sectionId: string) => void;
}

export default function Hero({ onScrollToSection }: HeroProps) {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-b from-emerald-50/40 via-stone-50/30 to-white pt-24 pb-12 lg:pt-32"
    >
      {/* Background Decorative Blobs */}
      <div className="absolute top-1/4 -left-36 h-[350px] w-[350px] rounded-full bg-emerald-100/40 blur-3xl" />
      <div className="absolute bottom-1/4 -right-36 h-[400px] w-[400px] rounded-full bg-teal-100/35 blur-3xl" />
      <div className="absolute top-1/3 right-1/4 h-[250px] w-[250px] rounded-full bg-amber-100/20 blur-3xl" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Text Content */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            {/* Promo Tag */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100/50 px-4 py-1.5 text-[10px] font-bold text-amber-500 uppercase tracking-widest border border-emerald-200/40"
            >
              <Sparkles className="h-3.5 w-3.5 text-amber-500 animate-pulse" />
              Mindfully Crafted • 100% Plant-Derived
            </motion.div>

            {/* Main Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="font-serif text-4xl sm:text-5xl lg:text-6xl italic leading-[1.15] text-emerald-800"
              id="hero-headline"
            >
              Purity for your <span className="not-italic font-sans font-extrabold tracking-tight text-emerald-950">skin</span>,<br />
              care for our planet.
            </motion.h1>

            {/* Subheading */}
            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="font-sans text-stone-500 text-sm sm:text-base max-w-2xl mx-auto lg:mx-0 leading-relaxed font-light"
              id="hero-subheadline"
            >
              Elevate your daily ritual. Premium botanical liquid soaps, moisturizing handwashes, and green surface cleaners infused with organic essential oils. Tough on dirt, gentle on skin, 100% biodegradable.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2"
            >
              <button
                onClick={() => onScrollToSection('products')}
                className="flex w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-emerald-800 px-8 py-4 text-xs font-bold text-white shadow-xl shadow-emerald-900/10 hover:bg-emerald-700 active:scale-95 transition-all cursor-pointer"
                id="hero-primary-cta"
              >
                Shop Collection
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                onClick={() => onScrollToSection('ingredients')}
                className="flex w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-white border border-stone-200 px-8 py-4 text-xs font-bold text-stone-700 shadow-sm hover:border-emerald-600 hover:text-emerald-800 transition-all cursor-pointer"
                id="hero-secondary-cta"
              >
                Explore Natural Story
              </button>
            </motion.div>

            {/* Quick trust metrics */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.55 }}
              className="pt-6 grid grid-cols-3 gap-4 border-t border-stone-100 max-w-md mx-auto lg:mx-0"
            >
              <div className="text-center lg:text-left space-y-0.5">
                <span className="block font-serif text-2xl italic font-semibold text-emerald-800 leading-none">99.8%</span>
                <span className="block text-[10px] font-bold text-amber-500 uppercase tracking-widest">Natural Base</span>
              </div>
              <div className="text-center lg:text-left space-y-0.5">
                <span className="block font-serif text-2xl italic font-semibold text-emerald-800 leading-none">100%</span>
                <span className="block text-[10px] font-bold text-amber-500 uppercase tracking-widest">Cruelty Free</span>
              </div>
              <div className="text-center lg:text-left space-y-0.5">
                <span className="block font-serif text-2xl italic font-semibold text-emerald-800 leading-none">0%</span>
                <span className="block text-[10px] font-bold text-amber-500 uppercase tracking-widest">Synthetics</span>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Interactive Bottle Showcase */}
          <div className="lg:col-span-5 flex justify-center relative">
            <div className="absolute inset-0 bg-radial-gradient from-emerald-100/20 to-transparent rounded-full blur-2xl" />

            <motion.div
              initial={{ opacity: 0, scale: 0.9, rotate: 1 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{ duration: 0.7, ease: 'easeOut' }}
              className="relative w-full max-w-[340px] sm:max-w-[360px]"
            >
              {/* Floating Leaf 1 */}
              <motion.div
                animate={{
                  y: [0, -12, 0],
                  rotate: [0, 8, 0],
                }}
                transition={{
                  duration: 6,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
                className="absolute -top-6 -left-8 z-20 h-16 w-16 opacity-80 pointer-events-none hidden sm:block"
              >
                <div className="h-full w-full rounded-full bg-emerald-50 p-3 shadow-md flex items-center justify-center border border-emerald-100/30">
                  <Leaf className="h-7 w-7 text-emerald-700" />
                </div>
              </motion.div>

              {/* Floating Badge 2 */}
              <motion.div
                animate={{
                  y: [0, 10, 0],
                  rotate: [0, -4, 0],
                }}
                transition={{
                  duration: 5.5,
                  repeat: Infinity,
                  ease: 'easeInOut',
                  delay: 0.5,
                }}
                className="absolute bottom-10 -right-8 z-20 pointer-events-none hidden sm:block"
              >
                <div className="rounded-2xl bg-white border border-stone-100 p-3.5 shadow-xl flex items-center gap-2.5">
                  <div className="h-8 w-8 rounded-lg bg-emerald-50 flex items-center justify-center text-emerald-700">
                    <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current">
                      <path d="M12,2C6.48,2,2,6.48,2,12s4.48,10,10,10,10-4.48,10-10S17.52,2,12,2Zm1,17h-2v-2h2v2Zm2.07-7.75l-.9.92C13.45,12.9,13,13.5,13,15h-2v-.5c0-1.1,.45-2.1,1.17-2.83l1.24-1.26c.37-.36,.59-.86,.59-1.41,0-1.1-.9-2-2-2s-2,.9-2,2H7c0-2.76,2.24-5,5-5s5,2.24,5,5c0,1.04-.42,1.99-1.07,2.75Z" />
                    </svg>
                  </div>
                  <div>
                    <span className="block text-[9px] font-bold text-stone-400 uppercase tracking-widest">Scent Release</span>
                    <span className="block text-xs font-bold text-stone-800">Fresh Citrus Orange</span>
                  </div>
                </div>
              </motion.div>

              {/* Bottle Shadow and Platform */}
              <div className="absolute bottom-[-10px] left-1/2 -translate-x-1/2 w-4/5 h-6 bg-stone-900/10 rounded-full blur-md" />

              {/* Main Premium Image Card */}
              <motion.div
                animate={{
                  y: [0, -10, 0],
                }}
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
                className="overflow-hidden rounded-3xl border border-stone-200/50 bg-white p-4 shadow-2xl relative"
                id="hero-bottle-card"
              >
                <div className="overflow-hidden rounded-2xl bg-stone-50 aspect-3/4 relative">
                  <img
                    src={PRODUCT_IMAGES.orange}
                    alt="NEX CLEAN Orange Handwash 250 ML"
                    decoding="async"
                    className="h-full w-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-stone-950/20 to-transparent" />
                </div>

                <div className="pt-4 flex items-center justify-between">
                  <div>
                    <span className="text-[10px] font-bold text-amber-500 tracking-widest uppercase block">Citrus Hygiene • 250 ML</span>
                    <span className="text-sm font-semibold text-emerald-800 block font-serif italic">NEX CLEAN TM Orange Handwash</span>
                  </div>
                  <span className="text-base font-bold text-emerald-800 font-serif">$3.99</span>
                </div>
              </motion.div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
