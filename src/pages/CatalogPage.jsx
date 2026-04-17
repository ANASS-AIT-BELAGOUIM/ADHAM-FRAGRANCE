import { useMemo, useState } from "react";
import FilterBar from "@/components/FilterBar";
import ProductGrid from "@/components/ProductGrid";
import SectionTitle from "@/components/SectionTitle";
import { products } from "@/lib/products";

export default function CatalogPage() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("Tous");
  const [sort, setSort] = useState("popularity-desc");

  const filteredProducts = useMemo(() => {
    const normalizedSearch = search.trim().toLowerCase();

    const result = products.filter((product) => {
      const matchesCategory =
        category === "Tous" ? true : product.category === category;

      const matchesSearch =
        !normalizedSearch ||
        product.name.toLowerCase().includes(normalizedSearch) ||
        product.shortDescription.toLowerCase().includes(normalizedSearch) ||
        product.notes.some((note) => note.toLowerCase().includes(normalizedSearch));

      return matchesCategory && matchesSearch;
    });

    return [...result].sort((a, b) => {
      switch (sort) {
        case "price-asc":
          return a.price - b.price;
        case "price-desc":
          return b.price - a.price;
        case "name-asc":
          return a.name.localeCompare(b.name);
        default:
          return b.popularity - a.popularity;
      }
    });
  }, [category, search, sort]);

  return (
    <section className="page-section">
      <div className="container-shell space-y-8">
        <SectionTitle
          eyebrow="Catalogue"
          title="Une collection exposee comme une galerie de flacons"
          description="Explorez l'ensemble de la collection, filtrez par categorie et choisissez le sillage qui vous correspond."
        />

        <FilterBar
          search={search}
          category={category}
          sort={sort}
          onSearchChange={setSearch}
          onCategoryChange={setCategory}
          onSortChange={setSort}
        />

        <ProductGrid products={filteredProducts} />
      </div>
    </section>
  );
}
