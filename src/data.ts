import { Product, Ingredient, Testimonial, InstagramPost } from './types';
import { PRODUCT_IMAGES } from './productImages';

export const products: Product[] = [
  {
    id: 'nex-clean-orange',
    name: 'NEX CLEAN TM Orange Handwash',
    category: 'citrus',
    categoryLabel: 'Citrus Hygiene',
    price: 3.99,
    rating: 4.9,
    reviewCount: 184,
    volume: '250 ML',
    scentProfile: 'Zesty sunny orange, fresh citrus blossom, and sweet botanical warmth.',
    description: 'Hygiene care everyday protection liquid handwash enriched with fresh orange essence.',
    longDescription: 'NEX CLEAN Orange Handwash delivers complete hygiene care and everyday germ protection with the invigorating zest of natural sun-ripened oranges. Formulated with trusted quality ingredients by Delight Group of Marketing, its gentle lather leaves hands thoroughly sanitized, hydrated, and pleasantly scented with a sweet citrus fragrance.',
    benefits: [
      'Hygiene care & everyday germ protection',
      'Trusted quality 250 ML pump bottle for convenient home & office use',
      'Enriched with vitamin-packed orange extracts',
      'Dermatologically tested and gentle for frequent daily washing'
    ],
    ingredients: ['Water (Aqua)', 'Sodium Laureth Sulfate', 'Glycerin', 'Orange Peel Extract', 'Cocamidopropyl Betaine', 'Citric Acid', 'Fragrance', 'Sodium Chloride'],
    image: PRODUCT_IMAGES.orange,
    isPopular: true
  },
  {
    id: 'nex-clean-lime',
    name: 'NEX CLEAN TM Lime Handwash',
    category: 'citrus',
    categoryLabel: 'Citrus Hygiene',
    price: 3.99,
    rating: 4.8,
    reviewCount: 142,
    volume: '250 ML',
    scentProfile: 'Crisp zesty lime, crushed citrus leaves, and cooling spearmint.',
    description: 'Complete care everyday protection liquid handwash with zesty lime freshness.',
    longDescription: 'Experience the crisp, purifying wash of NEX CLEAN Lime Handwash. Designed for active households and kitchen counters, this trusted quality formula cuts through grease and tough cooking odors like garlic or onion, leaving your hands deeply refreshed, clean, and soft with every pump.',
    benefits: [
      'Complete care & everyday protection formula',
      'Powerful lime essence to eliminate stubborn hand odors',
      'Rich foaming suds that rinse off cleanly without drying skin',
      'Compact 250 ML pump dispenser'
    ],
    ingredients: ['Water (Aqua)', 'Sodium Laureth Sulfate', 'Lime Fruit Extract', 'Glycerin', 'Cocamidopropyl Betaine', 'Citrus Limon Peel Oil', 'Sodium Chloride'],
    image: PRODUCT_IMAGES.lime,
    isPopular: true
  },
  {
    id: 'nex-clean-rose',
    name: 'NEX CLEAN TM Rose Handwash',
    category: 'floral',
    categoryLabel: 'Floral Care',
    price: 3.99,
    rating: 4.9,
    reviewCount: 210,
    volume: '250 ML',
    scentProfile: 'Delicate pink rose petals, wild flower honey, and soft floral dew.',
    description: 'Gentle rose liquid handwash offering complete hygiene care and luxurious floral fragrance.',
    longDescription: 'Indulge in the soothing floral aroma of NEX CLEAN Rose Handwash. Formulated with trusted quality botanical rose extracts, it offers gentle yet effective cleansing that leaves hands velvety soft and fragranced like fresh rose petals while protecting skin from daily germs.',
    benefits: [
      'Soothing rose petal scent for a spa-like handwash experience',
      'Hygiene care & everyday germ protection',
      'pH-balanced formula suited for all skin types',
      'Deluxe 250 ML pump bottle'
    ],
    ingredients: ['Water (Aqua)', 'Sodium Laureth Sulfate', 'Rose Extract', 'Glycerin', 'Cocamidopropyl Betaine', 'Rosa Damascena Flower Oil', 'Fragrance'],
    image: PRODUCT_IMAGES.rose,
    isPopular: true
  },
  {
    id: 'nex-clean-strawberry',
    name: 'NEX CLEAN TM Strawberry Handwash',
    category: 'fruity',
    categoryLabel: 'Fruity Care',
    price: 3.99,
    rating: 4.9,
    reviewCount: 168,
    volume: '250 ML',
    scentProfile: 'Sweet ripe strawberry, wild berries, and a kiss of vanilla blossom.',
    description: 'Complete care sweet strawberry liquid handwash loved by the whole family.',
    longDescription: 'NEX CLEAN Strawberry Handwash combines sweet, sun-ripened strawberry fragrance with reliable everyday germ protection. Crafted by Delight Group of Marketing, this delightful pink liquid handwash produces rich suds that make hand hygiene enjoyable and effective for kids and adults alike.',
    benefits: [
      'Delightful sweet strawberry fragrance',
      'Complete care everyday hygiene protection',
      'Hydrating glycerin base prevents skin dryness',
      'Convenient 250 ML pump bottle'
    ],
    ingredients: ['Water (Aqua)', 'Sodium Laureth Sulfate', 'Fragaria Vesca (Strawberry) Fruit Extract', 'Glycerin', 'Cocamidopropyl Betaine', 'Citric Acid', 'Fragrance'],
    image: PRODUCT_IMAGES.strawberry,
    isPopular: true
  }
];

export const ingredients: Ingredient[] = [
  {
    id: 'ing-1',
    name: 'Sun-Ripened Orange Extract',
    scientificName: 'Citrus Sinensis',
    benefit: 'Vitamin C & Brightening Hygiene',
    description: 'Cold-extracted from sweet citrus rinds. Rich in natural antioxidants and Vitamin C, it uplifts the spirit while leaving hands fresh and clean.',
    image: PRODUCT_IMAGES.orange,
    icon: 'Sparkles'
  },
  {
    id: 'ing-2',
    name: 'Zesty Lime Hydrosol',
    scientificName: 'Citrus Aurantifolia',
    benefit: 'Odor Neutralizing & Purifying',
    description: 'Purifying lime essence that naturally breaks down oils and stubborn kitchen smells, offering crisp everyday protection.',
    image: PRODUCT_IMAGES.lime,
    icon: 'Shield'
  },
  {
    id: 'ing-3',
    name: 'Wild Rose Petal Essence',
    scientificName: 'Rosa Damascena',
    benefit: 'Skin Soothing & Hydration',
    description: 'Steam-distilled rose flower extract that calms skin, providing soft tactile comfort and delicate fragrance.',
    image: PRODUCT_IMAGES.rose,
    icon: 'Droplet'
  },
  {
    id: 'ing-4',
    name: 'Fresh Strawberry Active',
    scientificName: 'Fragaria Vesca',
    benefit: 'Gentle Cleansing & Moisture',
    description: 'Natural fruit extract loaded with polyphenols that locks in moisture during frequent washings while giving a sweet aroma.',
    image: PRODUCT_IMAGES.strawberry,
    icon: 'Zap'
  }
];

export const testimonials: Testimonial[] = [
  {
    id: 'test-1',
    name: 'Eleanor Vance',
    role: 'Interior Designer & Mother',
    location: 'Portland, OR',
    rating: 5,
    text: 'Switching to NEX CLEAN Orange Handwash has been a wonderful decision for our family! The 250 ML bottle fits perfectly on our bathroom countertop and the orange scent is so fresh and natural.',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=200&auto=format&fit=crop',
    verified: true
  },
  {
    id: 'test-2',
    name: 'Julian Mercer',
    role: 'Restaurateur',
    location: 'Brooklyn, NY',
    rating: 5,
    text: 'We use NEX CLEAN Lime Handwash at all our kitchen washing stations. It instantly cuts garlic and fish odors from hands without drying out skin, even after dozens of washes a day.',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop',
    verified: true
  },
  {
    id: 'test-3',
    name: 'Clara Jenkins',
    role: 'Homemaker',
    location: 'Austin, TX',
    rating: 5,
    text: 'The NEX CLEAN Strawberry and Rose handwashes are my kids’ absolute favorites. Great lather, excellent hygiene protection, and very affordable price for 250 ML. Highly recommend Delight Group products!',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=200&auto=format&fit=crop',
    verified: true
  }
];

export const instagramPosts: InstagramPost[] = [
  {
    id: 'post-1',
    image: PRODUCT_IMAGES.orange,
    likes: 342,
    comments: 18,
    caption: 'Everyday hygiene protection with fresh orange citrus! 🍊✨ #nexclean #delightmarketing #handwash #hygiene'
  },
  {
    id: 'post-2',
    image: PRODUCT_IMAGES.lime,
    likes: 512,
    comments: 24,
    caption: 'Zesty Lime NEX CLEAN 250 ML handwash for instant freshness and complete care! 🍋🧼 #delightgroup #cleanliness'
  },
  {
    id: 'post-3',
    image: PRODUCT_IMAGES.rose,
    likes: 489,
    comments: 15,
    caption: 'Gentle Rose Petal Care 🌹 Complete hygiene protection for soft, lovely hands. #nexclean #rosehandwash'
  },
  {
    id: 'post-4',
    image: PRODUCT_IMAGES.strawberry,
    likes: 620,
    comments: 31,
    caption: 'Sweet Strawberry NEX CLEAN Handwash 🍓 Loved by everyone in the home! #delightgroupofmarketing #hygienecare'
  }
];
