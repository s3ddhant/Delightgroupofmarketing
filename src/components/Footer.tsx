import { Droplet, Instagram, Facebook, Twitter, Mail, Phone, MapPin, Heart } from 'lucide-react';

interface FooterProps {
  onScrollToSection: (sectionId: string) => void;
}

export default function Footer({ onScrollToSection }: FooterProps) {
  const currentYear = new Date().getFullYear();

  const handleLinkClick = (id: string) => {
    onScrollToSection(id);
  };

  return (
    <footer id="contact" className="bg-stone-900 text-stone-300 pt-20 pb-10 border-t border-stone-800">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Main Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-8 pb-16 border-b border-stone-800">
          
          {/* Column 1: Brand details */}
          <div className="md:col-span-5 space-y-5">
            <div
              onClick={() => handleLinkClick('home')}
              className="flex items-center gap-2 cursor-pointer group inline-flex"
              id="footer-logo-container"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-600 text-white shadow-md">
                <div className="w-3.5 h-3.5 bg-white rounded-full"></div>
              </div>
              <div>
                <span className="block font-serif text-xl italic tracking-tight text-white leading-none">
                  Delight Group
                </span>
                <span className="block text-[8px] font-bold text-amber-500 tracking-[0.2em] uppercase mt-0.5 leading-none">
                  of Marketing
                </span>
              </div>
            </div>

            <p className="text-xs text-stone-400 leading-relaxed font-light max-w-sm">
              We cultivate pure, premium liquid soaps and handwashes designed to nourish your skin while respecting our ecosystems. Crafted proudly in clean, PCR packaging.
            </p>

            {/* Social media links */}
            <div className="flex items-center gap-3">
              <a
                href="#"
                className="flex h-9 w-9 items-center justify-center rounded-lg bg-stone-850 hover:bg-emerald-600 hover:text-white transition-all border border-stone-800"
                aria-label="Instagram Profile"
                id="footer-social-instagram"
              >
                <Instagram className="h-4.5 w-4.5" />
              </a>
              <a
                href="#"
                className="flex h-9 w-9 items-center justify-center rounded-lg bg-stone-850 hover:bg-emerald-600 hover:text-white transition-all border border-stone-800"
                aria-label="Facebook Page"
                id="footer-social-facebook"
              >
                <Facebook className="h-4.5 w-4.5" />
              </a>
              <a
                href="#"
                className="flex h-9 w-9 items-center justify-center rounded-lg bg-stone-850 hover:bg-emerald-600 hover:text-white transition-all border border-stone-800"
                aria-label="Twitter Account"
                id="footer-social-twitter"
              >
                <Twitter className="h-4.5 w-4.5" />
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="text-xs font-bold text-white uppercase tracking-widest">
              Brand Navigator
            </h4>
            <ul className="space-y-2.5 text-xs text-stone-400">
              <li>
                <button onClick={() => handleLinkClick('home')} className="hover:text-emerald-400 transition-colors cursor-pointer">
                  Back to Top
                </button>
              </li>
              <li>
                <button onClick={() => handleLinkClick('products')} className="hover:text-emerald-400 transition-colors cursor-pointer">
                  Liquid Shop
                </button>
              </li>
              <li>
                <button onClick={() => handleLinkClick('why-us')} className="hover:text-emerald-400 transition-colors cursor-pointer">
                  The Pure Oath
                </button>
              </li>
              <li>
                <button onClick={() => handleLinkClick('ingredients')} className="hover:text-emerald-400 transition-colors cursor-pointer">
                  Ingredient Archive
                </button>
              </li>
              <li>
                <button onClick={() => handleLinkClick('testimonials')} className="hover:text-emerald-400 transition-colors cursor-pointer">
                  Customer Reviews
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Contact details */}
          <div className="md:col-span-4 space-y-4">
            <h4 className="text-xs font-bold text-white uppercase tracking-widest">
              Pure HQ & Support
            </h4>
            <ul className="space-y-3.5 text-xs text-stone-400">
              <li className="flex items-start gap-3">
                <MapPin className="h-4 w-4 text-emerald-500 flex-shrink-0 mt-0.5" />
                <span className="font-light leading-normal">
                  N3L 55 old cidco shivaji chowk,<br />
                  Nashik 422009
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-4 w-4 text-emerald-500 flex-shrink-0" />
                <a href="tel:7387461696" className="font-light hover:text-emerald-400 transition-colors">
                  +91 7387461696
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-4 w-4 text-emerald-500 flex-shrink-0" />
                <a href="mailto:delightgroupmkt@gmail.com" className="font-light hover:text-emerald-400 transition-colors">
                  delightgroupmkt@gmail.com
                </a>
              </li>
            </ul>
          </div>

        </div>

        {/* Lower Banner */}
        <div className="pt-10 flex flex-col md:flex-row md:items-center justify-between gap-6 text-stone-500 text-[11px] font-medium">
          <p>© {currentYear} Delight Group of Marketing. All Rights Reserved.</p>
          <div className="flex items-center gap-1">
            <span>Crafted with</span>
            <Heart className="h-3 w-3 fill-rose-600 text-rose-600" />
            <span>for a healthier, toxic-free lifestyle.</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
