// Mock product data. Shape mirrors the eventual Supabase `products` table.
// Replace `getProducts()` with a Supabase query when the backend is connected.

export type Category =
  | "jackets"
  | "belts"
  | "purses"
  | "ladies-bags"
  | "wallets"
  | "handbags"
  | "accessories";

export interface Product {
  id: string;
  slug: string;
  name: string;
  category: Category;
  price: number;
  discountPrice?: number;
  rating: number;
  reviewCount: number;
  stock: number;
  images: string[];
  description: string;
  materials: string[];
  care: string[];
  colors: string[];
  sizes?: string[];
  gender: "men" | "women" | "unisex";
  featured?: boolean;
  bestSeller?: boolean;
  newArrival?: boolean;
  sku: string;
  tags: string[];
  createdAt: string;
}

export const CATEGORIES: { id: Category; label: string; image: string }[] = [
  { id: "jackets", label: "Jackets", image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=800&q=80" },
  { id: "belts", label: "Belts", image: "https://images.unsplash.com/photo-1624222247344-550fb60583dc?w=800&q=80" },
  { id: "purses", label: "Purses", image: "https://images.unsplash.com/photo-1601924994987-69e26d50dc26?w=800&q=80" },
  { id: "ladies-bags", label: "Ladies Bags", image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=800&q=80" },
  { id: "wallets", label: "Wallets", image: "https://images.unsplash.com/photo-1627123424574-724758594e93?w=800&q=80" },
  { id: "handbags", label: "Handbags", image: "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=800&q=80" },
];

const img = (id: string, q = 80) => `https://images.unsplash.com/${id}?w=900&q=${q}`;

export const PRODUCTS: Product[] = [
  {
    id: "p1", slug: "noir-aviator-jacket", name: "Noir Aviator Jacket", category: "jackets",
    price: 849, discountPrice: 749, rating: 4.8, reviewCount: 142, stock: 12,
    images: [img("photo-1551028719-00167b16eac5"), img("photo-1520975916090-3105956dac38"), img("photo-1591047139829-d91aecb6caea")],
    description: "Hand-finished full-grain leather aviator with shearling collar. Built to outlast trends.",
    materials: ["Full-grain Italian leather", "Shearling collar", "Satin lining"],
    care: ["Wipe with damp cloth", "Condition every 6 months", "Store on padded hanger"],
    colors: ["Black", "Cognac"], sizes: ["S", "M", "L", "XL"], gender: "men",
    featured: true, bestSeller: true, sku: "JK-AV-001", tags: ["leather", "outerwear"],
    createdAt: "2025-04-12",
  },
  {
    id: "p2", slug: "monaco-tote", name: "Monaco Tote", category: "ladies-bags",
    price: 489, rating: 4.9, reviewCount: 211, stock: 8,
    images: [img("photo-1584917865442-de89df76afd3"), img("photo-1590874103328-eac38a683ce7")],
    description: "Architectural tote in vegetable-tanned leather with brass hardware.",
    materials: ["Vegetable-tanned leather", "Solid brass hardware"],
    care: ["Avoid prolonged sun exposure", "Use dust bag when not in use"],
    colors: ["Tan", "Black", "Bordeaux"], gender: "women",
    featured: true, bestSeller: true, newArrival: true, sku: "BG-MO-002", tags: ["tote", "premium"],
    createdAt: "2025-05-01",
  },
  {
    id: "p3", slug: "heritage-bifold-wallet", name: "Heritage Bifold Wallet", category: "wallets",
    price: 159, discountPrice: 129, rating: 4.7, reviewCount: 387, stock: 54,
    images: [img("photo-1627123424574-724758594e93"), img("photo-1606760227091-3dd870d97f1d")],
    description: "Slim bifold with 8 card slots and RFID-shielded lining.",
    materials: ["Full-grain leather", "RFID lining"],
    care: ["Condition occasionally", "Avoid water immersion"],
    colors: ["Black", "Brown", "Tan"], gender: "unisex",
    bestSeller: true, sku: "WL-HR-003", tags: ["wallet", "rfid"],
    createdAt: "2025-03-08",
  },
  {
    id: "p4", slug: "milano-belt", name: "Milano Reversible Belt", category: "belts",
    price: 139, rating: 4.6, reviewCount: 98, stock: 32,
    images: [img("photo-1624222247344-550fb60583dc")],
    description: "Reversible black-to-cognac belt with polished gold buckle.",
    materials: ["Italian calfskin", "Gold-tone buckle"],
    care: ["Wipe clean", "Avoid bending sharply"],
    colors: ["Black/Cognac"], sizes: ["30", "32", "34", "36", "38"], gender: "men",
    newArrival: true, sku: "BL-MI-004", tags: ["belt", "reversible"],
    createdAt: "2025-05-10",
  },
  {
    id: "p5", slug: "rivoli-clutch", name: "Rivoli Evening Clutch", category: "purses",
    price: 329, rating: 4.8, reviewCount: 64, stock: 6,
    images: [img("photo-1601924994987-69e26d50dc26")],
    description: "Sculpted clutch with detachable chain — black tie or boardroom.",
    materials: ["Patent leather", "Brass chain"],
    care: ["Polish with soft cloth"], colors: ["Black", "Champagne"],
    gender: "women", featured: true, newArrival: true, sku: "PR-RV-005", tags: ["clutch"],
    createdAt: "2025-05-14",
  },
  {
    id: "p6", slug: "atelier-weekender", name: "Atelier Weekender", category: "handbags",
    price: 1199, discountPrice: 999, rating: 4.9, reviewCount: 47, stock: 4,
    images: [img("photo-1548036328-c9fa89d128fa"), img("photo-1590874103328-eac38a683ce7")],
    description: "Two-day travel companion in saddle leather, hand-stitched.",
    materials: ["Saddle leather", "Cotton twill lining"],
    care: ["Condition twice yearly"], colors: ["Cognac", "Espresso"],
    gender: "unisex", featured: true, bestSeller: true, sku: "HB-AT-006", tags: ["travel", "weekender"],
    createdAt: "2025-02-20",
  },
  {
    id: "p7", slug: "signet-cardholder", name: "Signet Cardholder", category: "wallets",
    price: 89, rating: 4.5, reviewCount: 220, stock: 80,
    images: [img("photo-1606760227091-3dd870d97f1d")],
    description: "Minimalist 4-slot cardholder embossed with gold foil monogram.",
    materials: ["Full-grain leather", "Gold foil"], care: ["Keep dry"],
    colors: ["Black", "Navy", "Burgundy"], gender: "unisex",
    newArrival: true, sku: "WL-SG-007", tags: ["cardholder"],
    createdAt: "2025-05-15",
  },
  {
    id: "p8", slug: "leather-keyring", name: "Brass Loop Keyring", category: "accessories",
    price: 49, rating: 4.6, reviewCount: 156, stock: 120,
    images: [img("photo-1611923134239-b9be5816e23d")],
    description: "Hand-cut leather loop with solid brass ring. The detail that finishes the look.",
    materials: ["Full-grain leather", "Solid brass"], care: ["Wipe clean"],
    colors: ["Tan", "Black"], gender: "unisex",
    sku: "AC-KR-008", tags: ["keyring"], createdAt: "2025-04-22",
  },
  {
    id: "p9", slug: "biker-noir-jacket", name: "Biker Noir Jacket", category: "jackets",
    price: 999, rating: 4.7, reviewCount: 88, stock: 9,
    images: [img("photo-1520975916090-3105956dac38")],
    description: "Asymmetric zip, quilted shoulders. Old-school rebellion, modern fit.",
    materials: ["Lambskin leather"], care: ["Professional clean only"],
    colors: ["Black"], sizes: ["S", "M", "L", "XL"], gender: "women",
    bestSeller: true, sku: "JK-BK-009", tags: ["biker"], createdAt: "2025-01-30",
  },
  {
    id: "p10", slug: "saffiano-crossbody", name: "Saffiano Crossbody", category: "ladies-bags",
    price: 379, discountPrice: 319, rating: 4.8, reviewCount: 173, stock: 14,
    images: [img("photo-1590874103328-eac38a683ce7")],
    description: "Textured Saffiano crossbody with adjustable strap and gold-plated clasp.",
    materials: ["Saffiano leather", "Gold-plated hardware"], care: ["Avoid moisture"],
    colors: ["Black", "Camel", "Rose"], gender: "women",
    featured: true, newArrival: true, sku: "BG-SF-010", tags: ["crossbody"],
    createdAt: "2025-05-18",
  },
  {
    id: "p11", slug: "double-wrap-bracelet", name: "Double-Wrap Bracelet", category: "accessories",
    price: 69, rating: 4.4, reviewCount: 42, stock: 60,
    images: [img("photo-1611923134239-b9be5816e23d")],
    description: "Slim braided wrap with magnetic gold clasp.", materials: ["Braided leather"],
    care: ["Remove before water"], colors: ["Black", "Cognac"], gender: "unisex",
    sku: "AC-BR-011", tags: ["bracelet"], createdAt: "2025-04-02",
  },
  {
    id: "p12", slug: "executive-briefcase", name: "Executive Briefcase", category: "handbags",
    price: 1499, rating: 4.9, reviewCount: 31, stock: 3,
    images: [img("photo-1548036328-c9fa89d128fa")],
    description: "Structured 15\" briefcase with combination lock and laptop sleeve.",
    materials: ["Saddle leather", "Brass lock"], care: ["Condition yearly"],
    colors: ["Espresso", "Black"], gender: "men",
    featured: true, sku: "HB-EX-012", tags: ["briefcase"], createdAt: "2025-03-25",
  },
];

export function getProducts(): Product[] { return PRODUCTS; }
export function getProduct(slug: string) { return PRODUCTS.find((p) => p.slug === slug); }
export function getFeatured() { return PRODUCTS.filter((p) => p.featured); }
export function getBestSellers() { return PRODUCTS.filter((p) => p.bestSeller); }
export function getNewArrivals() { return PRODUCTS.filter((p) => p.newArrival); }
export function getRelated(p: Product) {
  return PRODUCTS.filter((x) => x.category === p.category && x.id !== p.id).slice(0, 4);
}

export const TESTIMONIALS = [
  { name: "Amelia R.", role: "Verified Buyer", quote: "The Monaco tote is breathtaking. The leather has aged beautifully — every scratch tells a story.", rating: 5 },
  { name: "Daniel K.", role: "Verified Buyer", quote: "I've owned my Aviator for two winters. It's the only jacket I reach for.", rating: 5 },
  { name: "Priya S.", role: "Verified Buyer", quote: "Packaging alone felt like opening a jewelry box. The wallet is now a daily favorite.", rating: 5 },
  { name: "Marco T.", role: "Verified Buyer", quote: "Craftsmanship you can feel. Worth every penny.", rating: 5 },
];

export const FAQS = [
  { q: "What leather do you use?", a: "Full-grain Italian and Saffiano leathers, vegetable-tanned where possible." },
  { q: "Do you ship internationally?", a: "Yes — we ship to 60+ countries with tracked, insured delivery." },
  { q: "What's the return policy?", a: "30-day returns on unused items in original packaging." },
  { q: "How do I care for my leather?", a: "Condition every 6 months, keep dry, store in dust bag." },
  { q: "Is bank transfer secure?", a: "All transfers reference a unique order ID; goods ship after confirmation." },
];
