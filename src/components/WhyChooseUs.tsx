import { motion } from 'motion/react';
import { Leaf, ShieldCheck, HeartHandshake, Sparkles } from 'lucide-react';

export default function WhyChooseUs() {
  const features = [
    {
      icon: Leaf,
      title: '100% Plant-Derived',
      description: 'Crafted entirely from botanical extracts, nourishing cold-pressed oils, and fresh flower distillates. Strictly zero chemical fillers, sulfates, or parabens.',
      color: 'text-emerald-800 bg-emerald-100/40 border-emerald-200/55',
    },
    {
      icon: ShieldCheck,
      title: 'Dermatologist Approved',
      description: 'pH-balanced and clinically tested to protect sensitive skin. Gentle, non-irritating formulas that guard your skin\'s natural epidermal lipids.',
      color: 'text-emerald-800 bg-emerald-100/40 border-emerald-200/55',
    },
    {
      icon: HeartHandshake,
      title: 'Eco-Friendly Pack & Refills',
      description: 'Bottled exclusively in 100% post-consumer recycled (PCR) plastics and recyclable glass. Save waste and cost with our easy-to-use paper refill pouches.',
      color: 'text-amber-500 bg-emerald-100/40 border-emerald-200/55',
    },
    {
      icon: Sparkles,
      title: 'Therapeutic Aromatherapy',
      description: 'Scented naturally using pure steam-distilled organic essential oils. Enjoy genuine therapeutic aromas that linger pleasantly and refresh the mind.',
      color: 'text-amber-500 bg-emerald-100/40 border-emerald-200/55',
    },
  ];

  return (
    <section id="why-us" className="py-20 bg-stone-50/50 relative overflow-hidden">
      {/* Decorative background element */}
      <div className="absolute right-0 top-0 h-96 w-96 rounded-full bg-emerald-50/20 blur-3xl" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <span className="text-xs font-bold uppercase tracking-widest text-amber-500 block">
            The Delight Standard
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-normal italic text-emerald-800 tracking-tight">
            Designed for wellness, engineered for the planet.
          </h2>
          <div className="h-[1px] w-20 bg-emerald-800/40 mx-auto mt-4" />
          <p className="text-xs text-stone-500 leading-relaxed font-light">
            We believe that home hygiene should never come at the expense of your health or the ecosystem. Every formula we create respects both.
          </p>
        </div>

        {/* USP Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-16">
          {features.map((feat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -6, boxShadow: '0 20px 25px -5px rgb(0 0 0 / 0.05), 0 8px 10px -6px rgb(0 0 0 / 0.05)' }}
              className="rounded-2xl border border-stone-100 bg-white p-6.5 transition-all duration-300 shadow-sm"
              id={`why-us-card-${index}`}
            >
              {/* Icon container */}
              <div className={`h-12 w-12 rounded-xl flex items-center justify-center border ${feat.color} mb-5`}>
                <feat.icon className="h-6 w-6 stroke-[1.75]" />
              </div>

              {/* Title & description */}
              <h3 className="font-sans text-base font-bold text-stone-900 tracking-tight">
                {feat.title}
              </h3>
              <p className="mt-2.5 text-xs text-stone-500 leading-relaxed font-light">
                {feat.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Dynamic Highlight Block */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-16 rounded-3xl bg-emerald-950 p-8 md:p-12 text-white relative overflow-hidden shadow-xl"
          id="why-us-highlight-banner"
        >
          {/* Subtle leaves in background */}
          <div className="absolute right-0 bottom-0 opacity-10 translate-x-12 translate-y-12">
            <svg viewBox="0 0 200 200" className="h-64 w-64 fill-white">
              <path d="M120.7,35C93.4,35,71.2,57.2,71.2,84.5c0,13.2,5.2,25.2,13.7,34.2C69.3,124.9,51,141.2,51,161.5c0,11.3,9.2,20.5,20.5,20.5c20.3,0,36.6-18.3,42.8-33.9c9,8.5,21,13.7,34.2,13.7c27.3,0,49.5-22.2,49.5-49.5C198,63,161.5,35,120.7,35z M120.7,133.5c-15.2,0-27.5-12.3-27.5-27.5c0-15.2,12.3-27.5,27.5-27.5c15.2,0,27.5,12.3,27.5,27.5C148.2,121.2,135.9,133.5,120.7,133.5z" />
            </svg>
          </div>

          <div className="max-w-2xl space-y-4 relative z-10">
            <span className="inline-block rounded-full bg-emerald-800/60 px-4 py-1.5 text-[10px] font-bold tracking-widest uppercase border border-white/10">
              Our Ecological Oath
            </span>
            <h3 className="font-serif text-2xl sm:text-3xl font-normal italic">
              A cleaner home shouldn't mean a dirtier planet.
            </h3>
            <p className="text-xs sm:text-sm text-emerald-100/85 leading-relaxed font-light">
              By using plant-derived active agents instead of petroleum-based synthetics, we ensure that our liquid soaps decompose naturally within 28 days of greywater drainage, protecting critical aquatic life and preserving our precious waterways.
            </p>
            <div className="pt-2">
              <div className="flex items-center gap-3">
                <span className="h-2 w-2 rounded-full bg-amber-500 animate-ping" />
                <span className="text-[11px] font-bold uppercase tracking-wider text-amber-400">
                  Refills reduce plastic waste by 84%
                </span>
              </div>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
