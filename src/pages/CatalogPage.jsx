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
          title="Nos parfums"
          description="Filtrez et trouvez rapidement le sillage qui vous correspond."
          align="center"
        />

        <FilterBar
          search={search}
          category={category}
          sort={sort}
          onSearchChange={setSearch}
          onCategoryChange={setCategory}
          onSortChange={setSort}
        />

        <div className="glass-panel mx-auto max-w-md rounded-[2rem] px-5 py-4 text-center text-sm text-brand-ink/65 sm:px-6">
          <p className="font-semibold text-brand-ink">
            {filteredProducts.length} parfum{filteredProducts.length > 1 ? "s" : ""}
          </p>
        </div>

        <ProductGrid products={filteredProducts} />
      </div>
    </section>
  );
}
