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
  { name: "Women", slug: "women", image: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=400&h=500&fit=crop" },
  { name: "Men", slug: "men", image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=500&fit=crop" },
  { name: "Kids", slug: "kids", image: "https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?w=400&h=500&fit=crop" },
  { name: "Home", slug: "home", image: "https://images.unsplash.com/photo-1616486338812-3dadae5b4ace?w=400&h=500&fit=crop" },
  { name: "Beauty", slug: "beauty", image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=400&h=500&fit=crop" },
  { name: "Food & Wine", slug: "food", image: "https://images.unsplash.com/photo-1506976785307-8732e854ad03?w=400&h=500&fit=crop" },
];

export const products: Product[] = [
  {
    id: "1",
    name: "Pure Cotton Relaxed Fit T-Shirt",
    price: 15.0,
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=500&fit=crop",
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
    image: "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=400&h=500&fit=crop",
    category: "men",
    badge: "Sale",
    rating: 4.7,
    reviewCount: 89,
  },
  {
    id: "3",
    name: "Floral Print Midi Wrap Dress",
    price: 45.0,
    image: "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=400&h=500&fit=crop",
    category: "women",
    badge: "Trending",
    rating: 4.3,
    reviewCount: 256,
  },
  {
    id: "4",
    name: "Luxury Egyptian Cotton Towel Set",
    price: 35.0,
    image: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=400&h=500&fit=crop",
    category: "home",
    rating: 4.8,
    reviewCount: 412,
  },
  {
    id: "5",
    name: "Slim Fit Stretch Chinos",
    price: 29.5,
    originalPrice: 39.5,
    image: "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=400&h=500&fit=crop",
    category: "men",
    badge: "Sale",
    rating: 4.4,
    reviewCount: 198,
  },
  {
    id: "6",
    name: "Cashmere Blend V-Neck Jumper",
    price: 55.0,
    image: "https://images.unsplash.com/photo-1434389677669-e08b4cead0e2?w=400&h=500&fit=crop",
    category: "women",
    badge: "Premium",
    rating: 4.6,
    reviewCount: 74,
  },
  {
    id: "7",
    name: "Kids Pure Cotton Striped Polo",
    price: 12.0,
    image: "https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?w=400&h=500&fit=crop",
    category: "kids",
    rating: 4.2,
    reviewCount: 56,
  },
  {
    id: "8",
    name: "Rosé Prosecco Collection Gift Box",
    price: 28.0,
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=400&h=500&fit=crop",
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
    image: "https://images.unsplash.com/photo-1638247025967-b4e38f787b76?w=400&h=500&fit=crop",
    category: "men",
    badge: "Sale",
    rating: 4.5,
    reviewCount: 167,
  },
  {
    id: "10",
    name: "Hydrating Face Serum with Hyaluronic Acid",
    price: 22.0,
    image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=400&h=500&fit=crop",
    category: "beauty",
    badge: "Bestseller",
    rating: 4.7,
    reviewCount: 543,
  },
  {
    id: "11",
    name: "Linen Blend Wide Leg Trousers",
    price: 39.5,
    image: "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=400&h=500&fit=crop",
    category: "women",
    rating: 4.4,
    reviewCount: 91,
  },
  {
    id: "12",
    name: "Memory Foam Pillow Pair",
    price: 42.0,
    originalPrice: 55.0,
    image: "https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?w=400&h=500&fit=crop",
    category: "home",
    badge: "Sale",
    rating: 4.6,
    reviewCount: 289,
  },
];
