import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ingredients } from '../data';
import { Sparkles, Droplet, Shield, Zap, CheckCircle2 } from 'lucide-react';

export default function IngredientsSection() {
  const [selectedIdx, setSelectedIdx] = useState(0);

  const selectedIng = ingredients[selectedIdx];

  // Helper map for icons
  const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
    Sparkles: Sparkles,
    Droplet: Droplet,
    Shield: Shield,
    Zap: Zap,
  };

  const ActiveIcon = iconMap[selectedIng.icon] || Sparkles;

  return (
    <section id="ingredients" className="py-24 bg-gradient-to-b from-white to-stone-50/50 relative overflow-hidden">
      {/* Decorative leaf/water background */}
      <div className="absolute left-[-100px] bottom-1/4 h-80 w-80 rounded-full bg-emerald-50/30 blur-3xl" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <span className="text-xs font-bold uppercase tracking-widest text-amber-500 block">
            The Botanical Archive
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-normal italic text-emerald-800 tracking-tight">
            Derived from the earth, backed by botanists.
          </h2>
          <div className="h-[1px] w-20 bg-emerald-800/40 mx-auto mt-4" />
          <p className="text-xs text-stone-500 leading-relaxed font-light">
            We source our active agents exclusively from eco-certified farms. No harsh synthetics, just clean molecular botanicals that protect your health and waterways.
          </p>
        </div>

        {/* Interactive Layout Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center mt-16" id="ingredients-interactive-section">
          
          {/* Left Column: Ingredient List Buttons */}
          <div className="lg:col-span-5 space-y-4 order-2 lg:order-1">
            <h3 className="text-xs font-bold text-stone-400 uppercase tracking-widest mb-6 block">
              Active Eco-Ingredients
            </h3>
            
            <div className="space-y-3">
              {ingredients.map((ing, idx) => {
                const ItemIcon = iconMap[ing.icon] || Sparkles;
                const isSelected = idx === selectedIdx;

                return (
                  <button
                    key={ing.id}
                    onClick={() => setSelectedIdx(idx)}
                    className={`w-full flex items-center justify-between text-left rounded-2xl border px-6 py-4.5 transition-all duration-300 cursor-pointer ${
                      isSelected
                        ? 'border-emerald-800 bg-emerald-50/40 shadow-xs'
                        : 'border-stone-100 bg-white hover:border-stone-300'
                    }`}
                    id={`ing-btn-${ing.id}`}
                  >
                    <div className="flex items-center gap-4">
                      <div className={`h-10 w-10 rounded-xl flex items-center justify-center transition-all ${
                        isSelected ? 'bg-emerald-800 text-white' : 'bg-stone-50 text-stone-500'
                      }`}>
                        <ItemIcon className="h-5 w-5" />
                      </div>
                      <div>
                        <span className="block text-sm font-extrabold text-stone-900">{ing.name}</span>
                        <span className="block text-[10px] font-medium text-stone-400 uppercase tracking-wider">{ing.scientificName}</span>
                      </div>
                    </div>

                    <div className={`h-5 w-5 rounded-full flex items-center justify-center border transition-all ${
                      isSelected ? 'border-emerald-800 bg-emerald-800 text-white' : 'border-stone-200 text-transparent'
                    }`}>
                      <CheckCircle2 className="h-3.5 w-3.5" />
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Column: Detailed Card (Image & Bio) */}
          <div className="lg:col-span-7 order-1 lg:order-2 h-full">
            <AnimatePresence mode="wait">
              <motion.div
                key={selectedIng.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.35, ease: 'easeOut' }}
                className="overflow-hidden rounded-3xl border border-stone-100 bg-white shadow-xl flex flex-col sm:flex-row h-full lg:min-h-[420px]"
                id={`ingredient-showcase-${selectedIng.id}`}
              >
                {/* Visual */}
                <div className="relative w-full sm:w-2/5 h-56 sm:h-auto bg-stone-50 flex-shrink-0">
                  <img
                    src={selectedIng.image}
                    alt={selectedIng.name}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t sm:bg-gradient-to-r from-white via-transparent to-transparent sm:via-transparent" />
                </div>

                {/* Information Card Content */}
                <div className="flex-1 p-6 md:p-8 flex flex-col justify-between space-y-6">
                  <div className="space-y-4">
                    {/* Tag */}
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 border border-emerald-100 px-3 py-1 text-[10px] font-bold text-emerald-800 uppercase tracking-wider">
                      <ActiveIcon className="h-3.5 w-3.5" />
                      {selectedIng.benefit}
                    </span>

                    {/* Titles */}
                    <div className="space-y-1">
                      <h4 className="font-serif text-2xl font-normal italic text-emerald-800 tracking-tight">
                        {selectedIng.name}
                      </h4>
                      <p className="font-mono text-xs font-semibold text-amber-500 italic">
                        {selectedIng.scientificName}
                      </p>
                    </div>

                    {/* Bio */}
                    <p className="text-xs text-stone-500 leading-relaxed font-light">
                      {selectedIng.description}
                    </p>
                  </div>

                  {/* Micro Trust Checklist */}
                  <div className="border-t border-stone-50 pt-5 grid grid-cols-2 gap-4 text-left">
                    <div className="space-y-0.5">
                      <span className="block text-[10px] font-extrabold text-stone-400 uppercase tracking-widest">Purity Grade</span>
                      <span className="block text-xs font-bold text-stone-800">100% Therapeutic</span>
                    </div>
                    <div className="space-y-0.5">
                      <span className="block text-[10px] font-extrabold text-stone-400 uppercase tracking-widest">Cultivation</span>
                      <span className="block text-xs font-bold text-stone-800">Sustainable / Organic</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

        </div>

      </div>
    </section>
  );
}
