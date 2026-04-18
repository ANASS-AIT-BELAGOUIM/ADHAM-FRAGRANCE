import { Search } from "lucide-react";
import { CATEGORIES, SORT_OPTIONS } from "@/lib/constants";

export default function FilterBar({
  search,
  category,
  sort,
  onSearchChange,
  onCategoryChange,
  onSortChange,
}) {
  return (
    <div className="card-surface bottle-panel p-5 sm:p-6">
      <div className="grid gap-4 md:grid-cols-[1.4fr_0.8fr_0.8fr]">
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

        <label className="space-y-2">
          <span className="text-sm font-semibold text-brand-ink">Categorie</span>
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
