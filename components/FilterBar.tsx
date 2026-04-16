"use client";

import { ChangeEvent } from "react";
import { CATEGORIES, SORT_OPTIONS } from "@/lib/constants";

type FilterBarProps = {
  search: string;
  category: string;
  sort: string;
  onSearchChange: (value: string) => void;
  onCategoryChange: (value: string) => void;
  onSortChange: (value: string) => void;
};

export default function FilterBar({
  search,
  category,
  sort,
  onSearchChange,
  onCategoryChange,
  onSortChange,
}: FilterBarProps) {
  return (
    <div className="card-surface grid gap-4 p-5 md:grid-cols-[1.4fr_0.8fr_0.8fr]">
      <label className="space-y-2">
        <span className="text-sm font-semibold text-brand-ink">Rechercher</span>
        <input
          type="search"
          value={search}
          onChange={(event: ChangeEvent<HTMLInputElement>) =>
            onSearchChange(event.target.value)
          }
          placeholder="Nom, note ou ambiance..."
          className="w-full rounded-2xl border border-brand-line bg-brand-cream/60 px-4 py-3 text-sm outline-none ring-0 placeholder:text-brand-ink/40 focus:border-brand-primary"
        />
      </label>

      <label className="space-y-2">
        <span className="text-sm font-semibold text-brand-ink">Categorie</span>
        <select
          value={category}
          onChange={(event) => onCategoryChange(event.target.value)}
          className="w-full rounded-2xl border border-brand-line bg-brand-cream/60 px-4 py-3 text-sm outline-none focus:border-brand-primary"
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
          className="w-full rounded-2xl border border-brand-line bg-brand-cream/60 px-4 py-3 text-sm outline-none focus:border-brand-primary"
        >
          {SORT_OPTIONS.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </label>
    </div>
  );
}
