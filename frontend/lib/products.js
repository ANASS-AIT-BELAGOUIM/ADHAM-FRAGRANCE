import { fallbackProducts } from "@/lib/productDefaults";

export const products = fallbackProducts;

export function getProductBySlug(slug) {
  return fallbackProducts.find((product) => product.slug === slug);
}

export function getFeaturedProducts() {
  return fallbackProducts.filter((product) => product.featured);
}

export function getBestSellerProducts() {
  return fallbackProducts.filter((product) => product.bestSeller);
}

export function getRelatedProducts(slug, category) {
  return fallbackProducts
    .filter((product) => product.slug !== slug && product.category === category)
    .slice(0, 3);
}
