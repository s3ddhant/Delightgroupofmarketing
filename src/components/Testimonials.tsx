import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { testimonials } from '../data';
import { Star, ChevronLeft, ChevronRight, Quote, ShieldCheck } from 'lucide-react';

export default function Testimonials() {
  const [activeIdx, setActiveIdx] = useState(0);

  const handlePrev = () => {
    setActiveIdx((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIdx((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));
  };

  const current = testimonials[activeIdx];

  return (
    <section id="testimonials" className="py-24 bg-stone-50/70 relative overflow-hidden">
      {/* Background Decorative Element */}
      <div className="absolute right-[-10%] bottom-[-10%] h-[400px] w-[400px] rounded-full bg-emerald-100/15 blur-3xl" />
      <div className="absolute left-[-10%] top-[-10%] h-[350px] w-[350px] rounded-full bg-teal-100/15 blur-3xl" />

      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto space-y-3 mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-amber-500 block">
            Customer Testimonials
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-normal italic text-emerald-800 tracking-tight">
            Loved by clean-living households.
          </h2>
          <div className="h-[1px] w-20 bg-emerald-800/40 mx-auto mt-4" />
        </div>

        {/* Carousel Container */}
        <div className="relative" id="testimonials-carousel-container">
          {/* Quote Icon Background decoration */}
          <div className="absolute top-[-40px] left-[-20px] text-stone-200/50 pointer-events-none">
            <Quote className="h-24 w-24 stroke-[1]" />
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.35, ease: 'easeOut' }}
              className="rounded-3xl border border-stone-100/80 bg-white p-8 md:p-12 shadow-xl relative"
              id={`testimonial-card-${current.id}`}
            >
              {/* Star rating */}
              <div className="flex items-center gap-1">
                {Array.from({ length: current.rating }).map((_, i) => (
                  <Star key={i} className="h-5.5 w-5.5 fill-amber-400 text-amber-400" />
                ))}
              </div>

              {/* Review Text */}
              <blockquote className="mt-6 text-sm sm:text-base md:text-lg text-stone-700 font-sans leading-relaxed font-light italic">
                "{current.text}"
              </blockquote>

              {/* Reviewer Meta */}
              <div className="mt-8 pt-6 border-t border-stone-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  {/* Profile Picture */}
                  <div className="h-14 w-14 overflow-hidden rounded-full border border-stone-100">
                    <img
                      src={current.avatar}
                      alt={current.name}
                      className="h-full w-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  {/* Name and Location */}
                  <div>
                    <span className="block font-sans text-base font-bold text-stone-900 leading-tight">
                      {current.name}
                    </span>
                    <span className="block text-xs font-semibold text-stone-400">
                      {current.role} • {current.location}
                    </span>
                  </div>
                </div>

                {/* Verified Buyer Badge */}
                {current.verified && (
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3.5 py-1.5 text-[10px] font-extrabold text-emerald-800 uppercase tracking-widest self-start sm:self-center">
                    <ShieldCheck className="h-4 w-4 text-emerald-600" />
                    Verified Buyer
                  </span>
                )}
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation Controls */}
          <div className="flex items-center justify-between mt-8 max-w-xs mx-auto sm:max-w-none sm:absolute sm:inset-y-0 sm:-left-6 sm:-right-6 sm:mt-0 pointer-events-none">
            {/* Prev */}
            <button
              onClick={handlePrev}
              className="flex h-11 w-11 items-center justify-center rounded-full bg-white border border-stone-200/60 shadow-lg text-stone-600 hover:text-emerald-800 hover:border-emerald-700 transition-all active:scale-90 pointer-events-auto cursor-pointer"
              aria-label="Previous testimonial"
              id="testimonial-prev-btn"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            {/* Next */}
            <button
              onClick={handleNext}
              className="flex h-11 w-11 items-center justify-center rounded-full bg-white border border-stone-200/60 shadow-lg text-stone-600 hover:text-emerald-800 hover:border-emerald-700 transition-all active:scale-90 pointer-events-auto cursor-pointer"
              aria-label="Next testimonial"
              id="testimonial-next-btn"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Carousel Dots Indicators */}
        <div className="flex items-center justify-center gap-2 mt-8">
          {testimonials.map((_, i) => (
            <button
              key={i}
              onClick={() => setActiveIdx(i)}
              className={`h-2.5 rounded-full transition-all duration-350 cursor-pointer ${
                i === activeIdx ? 'w-8 bg-emerald-800' : 'w-2.5 bg-stone-200 hover:bg-stone-300'
              }`}
              aria-label={`Go to slide ${i + 1}`}
              id={`testimonial-dot-${i}`}
            />
          ))}
        </div>

      </div>
    </section>
  );
}
