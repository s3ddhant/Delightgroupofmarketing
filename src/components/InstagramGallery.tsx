import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { instagramPosts } from '../data';
import { InstagramPost } from '../types';
import { Heart, MessageCircle, X, ShoppingBag, Eye } from 'lucide-react';

interface InstagramGalleryProps {
  onScrollToSection: (sectionId: string) => void;
}

export default function InstagramGallery({ onScrollToSection }: InstagramGalleryProps) {
  const [selectedPost, setSelectedPost] = useState<InstagramPost | null>(null);

  return (
    <section id="gallery" className="py-24 bg-white relative">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto space-y-3 mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-amber-500 block">
            Social Showcase
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-normal italic text-emerald-800 tracking-tight">
            Our story in your hands.
          </h2>
          <div className="h-[1px] w-20 bg-emerald-800/40 mx-auto mt-4" />
          <p className="text-xs text-stone-500 leading-normal font-light">
            Tag us <span className="font-semibold text-emerald-800">@DelightMarketing</span> on Instagram to be featured in our lifestyle archive. Join our green cleanliness family!
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6" id="lifestyle-gallery-grid">
          {instagramPosts.map((post) => (
            <motion.div
              key={post.id}
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.4 }}
              onClick={() => setSelectedPost(post)}
              className="group relative aspect-square overflow-hidden rounded-2xl bg-stone-50 border border-stone-100 shadow-xs cursor-pointer"
              id={`gallery-post-${post.id}`}
            >
              {/* Main Image */}
              <img
                src={post.image}
                alt={post.caption}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                referrerPolicy="no-referrer"
              />

              {/* Hover Glass Overlay */}
              <div className="absolute inset-0 bg-stone-950/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-between p-5 text-white">
                <div className="flex items-center justify-end">
                  <div className="rounded-full bg-white/10 backdrop-blur-md p-1.5 border border-white/10">
                    <Eye className="h-4.5 w-4.5" />
                  </div>
                </div>

                <div className="space-y-2">
                  {/* Hearts / Comments */}
                  <div className="flex items-center gap-4 text-xs font-bold">
                    <span className="flex items-center gap-1">
                      <Heart className="h-4.5 w-4.5 fill-white" />
                      {post.likes}
                    </span>
                    <span className="flex items-center gap-1">
                      <MessageCircle className="h-4.5 w-4.5 fill-white" />
                      {post.comments}
                    </span>
                  </div>
                  {/* Caption line */}
                  <p className="text-[11px] font-medium leading-relaxed truncate opacity-90">
                    {post.caption}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox / Instagram Modal */}
      <AnimatePresence>
        {selectedPost && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto" id="gallery-lightbox">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.6 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedPost(null)}
              className="fixed inset-0 bg-black"
              id="lightbox-backdrop"
            />

            {/* Modal Body */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ type: 'spring', damping: 25 }}
              className="relative z-50 flex w-full max-w-3xl flex-col overflow-hidden rounded-3xl bg-white shadow-2xl md:flex-row md:h-[480px]"
              id="lightbox-panel"
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedPost(null)}
                className="absolute top-4 right-4 z-10 rounded-full bg-white/85 p-1.5 text-stone-500 shadow-md hover:bg-white hover:text-stone-900 transition-all cursor-pointer"
                aria-label="Close photo"
                id="lightbox-close-btn"
              >
                <X className="h-5 w-5" />
              </button>

              {/* Photo Side */}
              <div className="h-64 w-full md:h-full md:w-1/2 bg-stone-50 flex-shrink-0">
                <img
                  src={selectedPost.image}
                  alt={selectedPost.caption}
                  className="h-full w-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* Text Side */}
              <div className="flex-1 p-6 md:p-8 flex flex-col justify-between">
                <div>
                  {/* Account Head */}
                  <div className="flex items-center gap-3 border-b border-stone-50 pb-4">
                    <div className="flex h-9 w-9 items-center justify-center rounded-full bg-emerald-800 text-[11px] font-black text-white">
                      DM
                    </div>
                    <div>
                      <span className="block text-xs font-bold text-stone-900">delightgroupmarketing</span>
                      <span className="block text-[9px] font-semibold text-stone-400">Sponsored Creator Post</span>
                    </div>
                  </div>

                  {/* Caption */}
                  <p className="mt-5 text-xs text-stone-600 leading-relaxed font-light font-sans">
                    {selectedPost.caption}
                  </p>

                  {/* Likes Detail */}
                  <div className="mt-5 flex items-center gap-3 text-xs text-stone-500">
                    <div className="flex items-center gap-1 text-rose-600 font-bold">
                      <Heart className="h-4 w-4 fill-rose-600" />
                      <span>{selectedPost.likes} Likes</span>
                    </div>
                    <span>•</span>
                    <span className="font-medium">{selectedPost.comments} Comments</span>
                  </div>
                </div>

                {/* Direct Action Shop Look */}
                <button
                  onClick={() => {
                    setSelectedPost(null);
                    onScrollToSection('products');
                  }}
                  className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-800 py-3 text-xs font-bold text-white shadow-md shadow-emerald-900/10 hover:bg-emerald-700 transition-colors cursor-pointer"
                  id="lightbox-shop-look-btn"
                >
                  <ShoppingBag className="h-4 w-4" />
                  Shop this Look
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
