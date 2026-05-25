import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import FilterBar from "@/components/FilterBar";
import ProductGrid from "@/components/ProductGrid";
import { useProducts } from "@/hooks/useProducts";

export default function CatalogPage() {
  const { products, loading, error } = useProducts();
  const [searchParams] = useSearchParams();
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("Tous");
  const [sort, setSort] = useState("popularity-desc");
  const [maxPrice, setMaxPrice] = useState(800);

  useEffect(() => {
    setSearch(searchParams.get("search") || "");
    const urlFilter = searchParams.get("filter");
    if (urlFilter === "featured") {
      setSort("popularity-desc");
    }
  }, [searchParams]);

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

      const matchesPrice = product.price <= maxPrice;

      return matchesCategory && matchesSearch && matchesPrice;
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
  }, [category, search, sort, maxPrice, products]);

  return (
    <section className="page-section">
      <div className="container-shell space-y-8">
        <FilterBar
          search={search}
          category={category}
          sort={sort}
          maxPrice={maxPrice}
          onSearchChange={setSearch}
          onCategoryChange={setCategory}
          onSortChange={setSort}
          onMaxPriceChange={setMaxPrice}
        />

        <div className="glass-panel mx-auto max-w-md rounded-[2rem] px-5 py-4 text-center text-sm text-brand-ink/65 sm:px-6">
          {loading ? (
            <p className="font-semibold text-brand-ink">Chargement des parfums...</p>
          ) : (
            <p className="font-semibold text-brand-ink">
              {filteredProducts.length} parfum{filteredProducts.length > 1 ? "s" : ""} correspond{filteredProducts.length > 1 ? "ent" : ""} à vos critères
            </p>
          )}
        </div>

        {loading ? (
          <div className="card-surface bottle-panel mx-auto max-w-3xl px-8 py-12 text-center text-brand-ink/65">
            Chargement des parfums depuis la base de données...
          </div>
        ) : null}

        {error && products.length === 0 ? (
          <div className="mx-auto max-w-3xl rounded-[2rem] border border-red-200 bg-red-50 px-6 py-5 text-center text-sm text-red-700">
            Impossible de charger les parfums depuis la base de données. {error}
          </div>
        ) : null}

        {!loading || products.length > 0 ? (
          <ProductGrid products={filteredProducts} />
        ) : null}
      </div>
    </section>
  );
}
