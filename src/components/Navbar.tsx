import { useState, useEffect } from 'react';
import { Menu, X, ShoppingBag, Sparkles, Droplet } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { CartItem } from '../types';

interface NavbarProps {
  cartItems: CartItem[];
  onOpenCart: () => void;
  onScrollToSection: (sectionId: string) => void;
}

export default function Navbar({ cartItems, onOpenCart, onScrollToSection }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Track window scroll to toggle background
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const totalItems = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  const navLinks = [
    { label: 'Home', id: 'home' },
    { label: 'Products', id: 'products' },
    { label: 'Why Us', id: 'why-us' },
    { label: 'Ingredients', id: 'ingredients' },
    { label: 'Testimonials', id: 'testimonials' },
    { label: 'Gallery', id: 'gallery' },
    { label: 'Contact', id: 'contact' },
  ];

  const handleLinkClick = (id: string) => {
    setIsMobileMenuOpen(false);
    onScrollToSection(id);
  };

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-350 ease-in-out ${
          isScrolled
            ? 'bg-white/95 backdrop-blur-md shadow-sm border-b border-stone-100 py-3.5'
            : 'bg-transparent py-5'
        }`}
        id="app-navbar"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Brand Logo */}
            <div
              onClick={() => handleLinkClick('home')}
              className="flex items-center gap-2 cursor-pointer group"
              id="navbar-logo-container"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-800 text-white shadow-md transition-transform duration-300 group-hover:scale-105">
                <div className="w-3.5 h-3.5 bg-white rounded-full"></div>
              </div>
              <div>
                <span className="block font-serif text-xl italic tracking-tight text-emerald-800 group-hover:text-emerald-700 transition-colors leading-none">
                  Delight Group
                </span>
                <span className="block text-[8px] font-bold text-amber-500 tracking-[0.2em] uppercase mt-0.5 leading-none">
                  of Marketing
                </span>
              </div>
            </div>

            {/* Desktop Nav Items */}
            <div className="hidden lg:flex items-center gap-8">
              {navLinks.map((link) => (
                <button
                  key={link.id}
                  onClick={() => handleLinkClick(link.id)}
                  className="font-sans text-xs font-semibold text-stone-600 hover:text-emerald-800 tracking-wider uppercase transition-colors duration-200 cursor-pointer"
                  id={`nav-link-${link.id}`}
                >
                  {link.label}
                </button>
              ))}
            </div>

            {/* Icons / Actions */}
            <div className="flex items-center gap-3">
              {/* Basket Toggle */}
              <button
                onClick={onOpenCart}
                className="relative rounded-full border border-stone-200/60 bg-white p-2.5 text-stone-700 shadow-xs hover:border-emerald-600 hover:text-emerald-800 transition-all cursor-pointer"
                aria-label="Toggle cart"
                id="navbar-cart-btn"
              >
                <ShoppingBag className="h-4.5 w-4.5 stroke-[2]" />
                <AnimatePresence>
                  {totalItems > 0 && (
                    <motion.span
                      key="cart-badge"
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      exit={{ scale: 0 }}
                      className="absolute -top-1.5 -right-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-amber-500 text-[10px] font-bold text-white shadow-sm"
                    >
                      {totalItems}
                    </motion.span>
                  )}
                </AnimatePresence>
              </button>

              {/* Shop CTA */}
              <button
                onClick={() => handleLinkClick('products')}
                className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-emerald-800 px-5 py-2.5 text-xs font-bold text-white shadow-md shadow-emerald-900/5 hover:bg-emerald-700 active:scale-95 transition-all cursor-pointer"
                id="navbar-shop-cta"
              >
                <Sparkles className="h-3.5 w-3.5 text-emerald-200" />
                Shop Now
              </button>

              {/* Mobile Menu Toggle */}
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="rounded-full border border-stone-200/60 bg-white p-2.5 text-stone-700 lg:hidden hover:border-emerald-600 hover:text-emerald-800 transition-all cursor-pointer"
                aria-label="Toggle Menu"
                id="navbar-menu-toggle"
              >
                {isMobileMenuOpen ? <X className="h-4.5 w-4.5" /> : <Menu className="h-4.5 w-4.5" />}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.4 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileMenuOpen(false)}
              className="fixed inset-0 z-30 bg-black lg:hidden"
              id="mobile-nav-backdrop"
            />

            {/* Menu */}
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.25 }}
              className="fixed top-[74px] left-0 right-0 z-30 overflow-hidden bg-white shadow-xl border-b border-stone-100 lg:hidden"
              id="mobile-nav-panel"
            >
              <div className="space-y-1.5 px-4 pt-3 pb-6 bg-stone-50/50">
                {navLinks.map((link) => (
                  <button
                    key={link.id}
                    onClick={() => handleLinkClick(link.id)}
                    className="block w-full rounded-xl py-3 px-4 text-left font-sans text-xs font-bold text-stone-700 hover:bg-emerald-50 hover:text-emerald-900 uppercase tracking-wider transition-colors cursor-pointer"
                    id={`mobile-link-${link.id}`}
                  >
                    {link.label}
                  </button>
                ))}
                <div className="pt-4 px-4">
                  <button
                    onClick={() => handleLinkClick('products')}
                    className="flex w-full items-center justify-center gap-1.5 rounded-xl bg-emerald-800 py-3 text-xs font-bold text-white shadow-md shadow-emerald-900/10 hover:bg-emerald-700 transition-all cursor-pointer"
                    id="mobile-shop-now-btn"
                  >
                    <Sparkles className="h-4 w-4 text-emerald-200" />
                    Shop Our Collection
                  </button>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
