export interface Product {
  id: string;
  name: string;
  category: 'handwash' | 'citrus' | 'floral' | 'fruity' | string;
  categoryLabel: string;
  price: number;
  rating: number;
  reviewCount: number;
  volume: string;
  scentProfile: string;
  description: string;
  longDescription: string;
  benefits: string[];
  ingredients: string[];
  image: string;
  isPopular?: boolean;
}

export interface Ingredient {
  id: string;
  name: string;
  scientificName: string;
  benefit: string;
  description: string;
  image: string;
  icon: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  location: string;
  rating: number;
  text: string;
  avatar: string;
  verified: boolean;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface InstagramPost {
  id: string;
  image: string;
  likes: number;
  comments: number;
  caption: string;
}
