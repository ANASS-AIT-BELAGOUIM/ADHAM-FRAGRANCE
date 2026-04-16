export type ProductCategory = "Homme" | "Femme" | "Mixte";

export type ProductSize = {
  label: string;
  price: number;
};

export type Product = {
  id: string;
  slug: string;
  name: string;
  category: ProductCategory;
  shortDescription: string;
  longDescription: string;
  price: number;
  sizes: ProductSize[];
  notes: string[];
  image: string;
  featured: boolean;
  bestSeller: boolean;
  popularity: number;
};
