import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import WhyChooseUs from './components/WhyChooseUs';
import ProductShowcase from './components/ProductShowcase';
import IngredientsSection from './components/IngredientsSection';
import Testimonials from './components/Testimonials';
import InstagramGallery from './components/InstagramGallery';
import Newsletter from './components/Newsletter';
import Footer from './components/Footer';
import CartDrawer from './components/CartDrawer';
import ProductDetailModal from './components/ProductDetailModal';
import CheckoutModal from './components/CheckoutModal';
import { CartItem, Product } from './types';
import { ShoppingBag, ArrowUp, Sparkles, CheckCircle2 } from 'lucide-react';

export default function App() {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Load cart from localStorage on mount
  useEffect(() => {
    const savedCart = localStorage.getItem('delight_cart');
    if (savedCart) {
      try {
        setCartItems(JSON.parse(savedCart));
      } catch (e) {
        console.error('Failed to parse cart items', e);
      }
    }
  }, []);

  // Sync cart with localStorage on changes
  const saveCart = (items: CartItem[]) => {
    setCartItems(items);
    localStorage.setItem('delight_cart', JSON.stringify(items));
  };

  // Check scroll position to display "Scroll to Top" button
  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 400);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Add items to the shopping cart
  const handleAddToCart = (product: Product, quantity: number) => {
    const existingIdx = cartItems.findIndex((item) => item.product.id === product.id);
    let updatedCart = [...cartItems];

    if (existingIdx > -1) {
      updatedCart[existingIdx].quantity += quantity;
    } else {
      updatedCart.push({ product, quantity });
    }

    saveCart(updatedCart);
    triggerToast(`Added ${quantity}x ${product.name} to basket!`);
  };

  // Update item quantity inside cart
  const handleUpdateQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      handleRemoveItem(productId);
      return;
    }
    const updatedCart = cartItems.map((item) =>
      item.product.id === productId ? { ...item, quantity } : item
    );
    saveCart(updatedCart);
  };

  // Remove individual item from cart
  const handleRemoveItem = (productId: string) => {
    const productToRemove = cartItems.find((item) => item.product.id === productId);
    const updatedCart = cartItems.filter((item) => item.product.id !== productId);
    saveCart(updatedCart);
    if (productToRemove) {
      triggerToast(`Removed ${productToRemove.product.name} from basket.`);
    }
  };

  // Empty cart state on checkout completion
  const handleClearCart = () => {
    saveCart([]);
    localStorage.removeItem('delight_cart');
  };

  // Interactive micro-toast notification
  const triggerToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 2500);
  };

  // Smooth scroll helper
  const handleScrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      // Offset for sticky navigation bar (approx 74px)
      const offset = 74;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    }
  };

  const handleCheckoutInit = () => {
    setIsCartOpen(false);
    setIsCheckoutOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#F3F6F5] text-[#2C4A47] antialiased font-sans" id="app-root-container">
      {/* Navigation Header */}
      <Navbar
        cartItems={cartItems}
        onOpenCart={() => setIsCartOpen(true)}
        onScrollToSection={handleScrollToSection}
      />

      {/* Hero Section */}
      <Hero onScrollToSection={handleScrollToSection} />

      {/* Why Choose Us Section */}
      <WhyChooseUs />

      {/* Product Showcase Catalog */}
      <ProductShowcase
        onAddToCart={handleAddToCart}
        onSelectProduct={setSelectedProduct}
      />

      {/* Ingredient Spotlight Story */}
      <IngredientsSection />

      {/* Testimonial Reviews Grid */}
      <Testimonials />

      {/* Social / Instagram Lifestyle Gallery */}
      <InstagramGallery onScrollToSection={handleScrollToSection} />

      {/* Newsletter Signup Banner */}
      <Newsletter />

      {/* Brand Footer */}
      <Footer onScrollToSection={handleScrollToSection} />

      {/* Sliding Basket Drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onCheckout={handleCheckoutInit}
      />

      {/* Expanded Product Details Popup Panel */}
      <ProductDetailModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAddToCart={handleAddToCart}
      />

      {/* Secure Payment Checkout Screen */}
      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        cartItems={cartItems}
        onClearCart={handleClearCart}
      />

      {/* Micro-Toast Success Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 left-6 z-50 flex items-center gap-2.5 rounded-2xl bg-stone-900 px-5 py-4 text-xs font-semibold text-white shadow-xl max-w-sm border border-stone-800" id="toast-notification">
          <CheckCircle2 className="h-4.5 w-4.5 text-emerald-400 flex-shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Scroll-To-Top Hovering Action Trigger */}
      {showScrollTop && (
        <button
          onClick={() => handleScrollToSection('home')}
          className="fixed bottom-6 right-6 z-30 flex h-11 w-11 items-center justify-center rounded-full bg-emerald-800 text-white shadow-xl hover:bg-emerald-700 active:scale-95 transition-all cursor-pointer border border-emerald-900/10"
          aria-label="Scroll to top"
          id="scroll-to-top-btn"
        >
          <ArrowUp className="h-5 w-5 stroke-[2.5]" />
        </button>
      )}
    </div>
  );
}
