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
  { name: "Women", slug: "women", image: "/images/cat-women.svg" },
  { name: "Men", slug: "men", image: "/images/cat-men.svg" },
  { name: "Kids", slug: "kids", image: "/images/cat-kids.svg" },
  { name: "Home", slug: "home", image: "/images/cat-home.svg" },
  { name: "Beauty", slug: "beauty", image: "/images/cat-beauty.svg" },
  { name: "Food & Wine", slug: "food", image: "/images/cat-foodwine.svg" },
];

export const products: Product[] = [
  {
    id: "1",
    name: "Pure Cotton Relaxed Fit T-Shirt",
    price: 15.0,
    image: "/images/product-1.svg",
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
    image: "/images/product-2.svg",
    category: "men",
    badge: "Sale",
    rating: 4.7,
    reviewCount: 89,
  },
  {
    id: "3",
    name: "Floral Print Midi Wrap Dress",
    price: 45.0,
    image: "/images/product-3.svg",
    category: "women",
    badge: "Trending",
    rating: 4.3,
    reviewCount: 256,
  },
  {
    id: "4",
    name: "Luxury Egyptian Cotton Towel Set",
    price: 35.0,
    image: "/images/product-4.svg",
    category: "home",
    rating: 4.8,
    reviewCount: 412,
  },
  {
    id: "5",
    name: "Slim Fit Stretch Chinos",
    price: 29.5,
    originalPrice: 39.5,
    image: "/images/product-5.svg",
    category: "men",
    badge: "Sale",
    rating: 4.4,
    reviewCount: 198,
  },
  {
    id: "6",
    name: "Cashmere Blend V-Neck Jumper",
    price: 55.0,
    image: "/images/product-6.svg",
    category: "women",
    badge: "Premium",
    rating: 4.6,
    reviewCount: 74,
  },
  {
    id: "7",
    name: "Kids Pure Cotton Striped Polo",
    price: 12.0,
    image: "/images/product-7.svg",
    category: "kids",
    rating: 4.2,
    reviewCount: 56,
  },
  {
    id: "8",
    name: "Rosé Prosecco Collection Gift Box",
    price: 28.0,
    image: "/images/product-8.svg",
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
    image: "/images/product-9.svg",
    category: "men",
    badge: "Sale",
    rating: 4.5,
    reviewCount: 167,
  },
  {
    id: "10",
    name: "Hydrating Face Serum with Hyaluronic Acid",
    price: 22.0,
    image: "/images/product-10.svg",
    category: "beauty",
    badge: "Bestseller",
    rating: 4.7,
    reviewCount: 543,
  },
  {
    id: "11",
    name: "Linen Blend Wide Leg Trousers",
    price: 39.5,
    image: "/images/product-11.svg",
    category: "women",
    rating: 4.4,
    reviewCount: 91,
  },
  {
    id: "12",
    name: "Memory Foam Pillow Pair",
    price: 42.0,
    originalPrice: 55.0,
    image: "/images/product-12.svg",
    category: "home",
    badge: "Sale",
    rating: 4.6,
    reviewCount: 289,
  },
];
