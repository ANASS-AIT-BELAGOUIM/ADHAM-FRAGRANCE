import { Search } from "lucide-react";
import { CATEGORIES, SORT_OPTIONS } from "@/lib/constants";

export default function FilterBar({
  search,
  category,
  sort,
  maxPrice,
  onSearchChange,
  onCategoryChange,
  onSortChange,
  onMaxPriceChange,
}) {
  return (
    <div className="card-surface bottle-panel p-5 sm:p-6">
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {/* Search Filter */}
        <label className="space-y-2">
          <span className="text-sm font-semibold text-brand-ink">Rechercher</span>
          <div className="relative">
            <Search
              size={17}
              className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-brand-ink/40"
            />
            <input
              type="search"
              value={search}
              onChange={(event) => onSearchChange(event.target.value)}
              placeholder="Nom, note ou ambiance..."
              className="input-luxury pl-11"
            />
          </div>
        </label>

        {/* Category Filter */}
        <label className="space-y-2">
          <span className="text-sm font-semibold text-brand-ink">Catégorie</span>
          <select
            value={category}
            onChange={(event) => onCategoryChange(event.target.value)}
            className="input-luxury"
          >
            {CATEGORIES.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </label>

        {/* Price Filter Slider */}
        <label className="space-y-2">
          <div className="flex justify-between items-center text-sm font-semibold text-brand-ink">
            <span>Prix Maximum</span>
            <span className="text-brand-primary">{maxPrice} MAD</span>
          </div>
          <div className="flex items-center h-12 px-1">
            <input
              type="range"
              min="300"
              max="800"
              step="10"
              value={maxPrice}
              onChange={(event) => onMaxPriceChange(Number(event.target.value))}
              className="w-full h-2 rounded-lg appearance-none cursor-pointer bg-brand-line accent-brand-primary focus:outline-none"
            />
          </div>
        </label>

        {/* Sort Filter */}
        <label className="space-y-2">
          <span className="text-sm font-semibold text-brand-ink">Trier par</span>
          <select
            value={sort}
            onChange={(event) => onSortChange(event.target.value)}
            className="input-luxury"
          >
            {SORT_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </label>
      </div>
    </div>
  );
}
