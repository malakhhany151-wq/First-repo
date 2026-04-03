// ========================
// Product Data
// ========================
const PRODUCTS = [
  {
    id: 1,
    name: "Classic White Tee",
    price: 24.99,
    category: "men",
    description: "A timeless classic white t-shirt made from 100% organic cotton. Perfect for everyday wear with a comfortable relaxed fit.",
    colors: ["#ffffff", "#000000", "#1e3a5f"],
    sizes: ["S", "M", "L", "XL"],
    badge: "Best Seller",
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=500&fit=crop"
  },
  {
    id: 2,
    name: "Denim Jacket",
    price: 79.99,
    category: "men",
    description: "Vintage-inspired denim jacket with modern tailoring. Features button closure and two chest pockets.",
    colors: ["#1e3a5f", "#000000"],
    sizes: ["S", "M", "L", "XL"],
    badge: "New",
    image: "https://images.unsplash.com/photo-1576995853123-5a10305d93c0?w=400&h=500&fit=crop"
  },
  {
    id: 3,
    name: "Floral Summer Dress",
    price: 49.99,
    category: "women",
    description: "Light and breezy floral dress perfect for warm days. Features a flattering A-line silhouette and adjustable straps.",
    colors: ["#f472b6", "#a78bfa", "#fbbf24"],
    sizes: ["XS", "S", "M", "L"],
    badge: "Trending",
    image: "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=400&h=500&fit=crop"
  },
  {
    id: 4,
    name: "Casual Chinos",
    price: 44.99,
    category: "men",
    description: "Slim-fit chinos crafted from stretch cotton twill. Versatile enough for both casual and semi-formal occasions.",
    colors: ["#d4a574", "#0f172a", "#475569"],
    sizes: ["S", "M", "L", "XL", "XXL"],
    badge: null,
    image: "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=400&h=500&fit=crop"
  },
  {
    id: 5,
    name: "Elegant Blouse",
    price: 39.99,
    category: "women",
    description: "Sophisticated blouse with delicate detailing. Made from silky-smooth fabric for an elevated everyday look.",
    colors: ["#ffffff", "#fecdd3", "#1e3a5f"],
    sizes: ["XS", "S", "M", "L"],
    badge: null,
    image: "https://images.unsplash.com/photo-1551489186-cf8726f514f8?w=400&h=500&fit=crop"
  },
  {
    id: 6,
    name: "Kids Rainbow Hoodie",
    price: 29.99,
    category: "kids",
    description: "Fun and colorful hoodie that kids will love. Made from soft fleece with a kangaroo pocket.",
    colors: ["#3b82f6", "#ef4444", "#22c55e"],
    sizes: ["XS", "S", "M"],
    badge: "Popular",
    image: "https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?w=400&h=500&fit=crop"
  },
  {
    id: 7,
    name: "Knit Sweater",
    price: 54.99,
    category: "women",
    description: "Cozy knit sweater in a relaxed oversized fit. Perfect for layering during cooler months.",
    colors: ["#fef3c7", "#dbeafe", "#fecdd3"],
    sizes: ["S", "M", "L"],
    badge: null,
    image: "https://images.unsplash.com/photo-1576871337632-b9aef4c17ab9?w=400&h=500&fit=crop"
  },
  {
    id: 8,
    name: "Kids Denim Overalls",
    price: 34.99,
    category: "kids",
    description: "Adorable denim overalls with adjustable straps and fun patches. Durable enough for all-day play.",
    colors: ["#1e3a5f", "#93c5fd"],
    sizes: ["XS", "S", "M"],
    badge: "New",
    image: "https://images.unsplash.com/photo-1543854589-fdd4d2e38f21?w=400&h=500&fit=crop"
  },
  {
    id: 9,
    name: "Athletic Joggers",
    price: 39.99,
    category: "men",
    description: "Performance joggers with tapered fit and elastic cuffs. Features zippered pockets and moisture-wicking fabric.",
    colors: ["#0f172a", "#475569", "#1e3a5f"],
    sizes: ["S", "M", "L", "XL"],
    badge: null,
    image: "https://images.unsplash.com/photo-1552902865-b72c031ac5ea?w=400&h=500&fit=crop"
  },
  {
    id: 10,
    name: "Kids Graphic Tee",
    price: 19.99,
    category: "kids",
    description: "Fun graphic t-shirt with playful prints. Made from soft, breathable cotton that is gentle on skin.",
    colors: ["#ffffff", "#fbbf24", "#86efac"],
    sizes: ["XS", "S", "M"],
    badge: null,
    image: "https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?w=400&h=500&fit=crop"
  },
  {
    id: 11,
    name: "Maxi Skirt",
    price: 42.99,
    category: "women",
    description: "Flowing maxi skirt with a flattering high waist. Features a beautiful drape and side pockets.",
    colors: ["#0f172a", "#1e3a5f", "#a78bfa"],
    sizes: ["XS", "S", "M", "L"],
    badge: "Trending",
    image: "https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?w=400&h=500&fit=crop"
  },
  {
    id: 12,
    name: "Bomber Jacket",
    price: 69.99,
    category: "men",
    description: "Modern bomber jacket with ribbed cuffs and hem. Lightweight yet warm, perfect for transitional weather.",
    colors: ["#0f172a", "#1e3a5f", "#475569"],
    sizes: ["M", "L", "XL"],
    badge: null,
    image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400&h=500&fit=crop"
  }
];

// ========================
// Charity Organizations
// ========================
const CHARITIES = [
  { name: "Red Cross", description: "Providing humanitarian aid worldwide" },
  { name: "UNICEF", description: "Supporting children globally" },
  { name: "Goodwill", description: "Empowering communities through work" },
  { name: "Salvation Army", description: "Serving those in need" },
  { name: "Local Shelter", description: "Supporting your local community" }
];
