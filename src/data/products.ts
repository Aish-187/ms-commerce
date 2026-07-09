export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  category: string;
  badge?: string;
  rating: number;
  reviewCount: number;
}

export const categories = [
  { name: "Women", slug: "women", image: "https://placehold.co/400x500/0a2240/ffffff?text=Women" },
  { name: "Men", slug: "men", image: "https://placehold.co/400x500/1a3a5c/ffffff?text=Men" },
  { name: "Kids", slug: "kids", image: "https://placehold.co/400x500/2e4a6c/ffffff?text=Kids" },
  { name: "Home", slug: "home", image: "https://placehold.co/400x500/3e5a7c/ffffff?text=Home" },
  { name: "Beauty", slug: "beauty", image: "https://placehold.co/400x500/4e6a8c/ffffff?text=Beauty" },
  { name: "Food & Wine", slug: "food", image: "https://placehold.co/400x500/5e7a9c/ffffff?text=Food+%26+Wine" },
];

export const products: Product[] = [
  {
    id: "1",
    name: "Pure Cotton Relaxed Fit T-Shirt",
    price: 15.0,
    image: "https://placehold.co/400x500/f5f5f5/333333?text=Cotton+Tee",
    category: "women",
    badge: "New",
    rating: 4.5,
    reviewCount: 128,
  },
  {
    id: "2",
    name: "Tailored Fit Wool Blend Suit Jacket",
    price: 129.0,
    originalPrice: 159.0,
    image: "https://placehold.co/400x500/f5f5f5/333333?text=Suit+Jacket",
    category: "men",
    badge: "Sale",
    rating: 4.7,
    reviewCount: 89,
  },
  {
    id: "3",
    name: "Floral Print Midi Wrap Dress",
    price: 45.0,
    image: "https://placehold.co/400x500/f5f5f5/333333?text=Wrap+Dress",
    category: "women",
    badge: "Trending",
    rating: 4.3,
    reviewCount: 256,
  },
  {
    id: "4",
    name: "Luxury Egyptian Cotton Towel Set",
    price: 35.0,
    image: "https://placehold.co/400x500/f5f5f5/333333?text=Towel+Set",
    category: "home",
    rating: 4.8,
    reviewCount: 412,
  },
  {
    id: "5",
    name: "Slim Fit Stretch Chinos",
    price: 29.5,
    originalPrice: 39.5,
    image: "https://placehold.co/400x500/f5f5f5/333333?text=Chinos",
    category: "men",
    badge: "Sale",
    rating: 4.4,
    reviewCount: 198,
  },
  {
    id: "6",
    name: "Cashmere Blend V-Neck Jumper",
    price: 55.0,
    image: "https://placehold.co/400x500/f5f5f5/333333?text=Cashmere+Jumper",
    category: "women",
    badge: "Premium",
    rating: 4.6,
    reviewCount: 74,
  },
  {
    id: "7",
    name: "Kids Pure Cotton Striped Polo",
    price: 12.0,
    image: "https://placehold.co/400x500/f5f5f5/333333?text=Kids+Polo",
    category: "kids",
    rating: 4.2,
    reviewCount: 56,
  },
  {
    id: "8",
    name: "Rosé Prosecco Collection Gift Box",
    price: 28.0,
    image: "https://placehold.co/400x500/f5f5f5/333333?text=Prosecco+Gift",
    category: "food",
    badge: "Gift",
    rating: 4.9,
    reviewCount: 320,
  },
  {
    id: "9",
    name: "Leather Chelsea Boots",
    price: 89.0,
    originalPrice: 109.0,
    image: "https://placehold.co/400x500/f5f5f5/333333?text=Chelsea+Boots",
    category: "men",
    badge: "Sale",
    rating: 4.5,
    reviewCount: 167,
  },
  {
    id: "10",
    name: "Hydrating Face Serum with Hyaluronic Acid",
    price: 22.0,
    image: "https://placehold.co/400x500/f5f5f5/333333?text=Face+Serum",
    category: "beauty",
    badge: "Bestseller",
    rating: 4.7,
    reviewCount: 543,
  },
  {
    id: "11",
    name: "Linen Blend Wide Leg Trousers",
    price: 39.5,
    image: "https://placehold.co/400x500/f5f5f5/333333?text=Linen+Trousers",
    category: "women",
    rating: 4.4,
    reviewCount: 91,
  },
  {
    id: "12",
    name: "Memory Foam Pillow Pair",
    price: 42.0,
    originalPrice: 55.0,
    image: "https://placehold.co/400x500/f5f5f5/333333?text=Pillow+Pair",
    category: "home",
    badge: "Sale",
    rating: 4.6,
    reviewCount: 289,
  },
];
