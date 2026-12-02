import { ArrowLeft, SearchX } from 'lucide-react';
import { useMemo, useState } from 'react';
import {
  CATEGORIES,
  CLOTHING_SIZES,
  ClothingSize,
  Product,
  PRODUCTS,
} from '../data/products';
import { ProductCard } from './ProductCard';

type SortOption = 'featured' | 'price-asc' | 'price-desc';

interface CollectionPageProps {
  activeCategory: string;
  onSelectCategory: (category: string) => void;
  searchQuery: string;
  onResetFilters: () => void;
  onNavigateHome: () => void;
  onAddToCart: (product: Product, size: ClothingSize) => void;
  onSelectProduct: (product: Product, initialSize: ClothingSize) => void;
}

const DEPARTMENT_DESCRIPTIONS: Record<string, string> = {
  All: 'Every piece from our core wardrobe—tailored in organic cotton, European linen, fine merino wool, and heavyweight denim.',
  Tops: 'Substantial everyday jersey tees knitted from breathable organic combed cotton.',
  Outerwear: 'Warm layering staples crafted in brushed fleece and extra-fine merino wool.',
  Shirts: 'Relaxed overshirts and brushed cotton oxfords built for effortless daily dressing.',
  Denim: 'Clean straight-leg cotton denim woven for structure, comfort, and longevity.',
};

export function CollectionPage({
  activeCategory,
  onSelectCategory,
  searchQuery,
  onResetFilters,
  onNavigateHome,
  onAddToCart,
  onSelectProduct,
}: CollectionPageProps) {
  const [selectedSizeFilter, setSelectedSizeFilter] = useState<'All' | ClothingSize>('All');
  const [sortBy, setSortBy] = useState<SortOption>('featured');

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    const list = PRODUCTS.filter((product) => {
      const matchesCategory =
        activeCategory === 'All' || product.category === activeCategory;
      const matchesSize =
        selectedSizeFilter === 'All' || product.sizes.includes(selectedSizeFilter);
      const matchesQuery =
        q.length === 0 ||
        product.name.toLowerCase().includes(q) ||
        product.category.toLowerCase().includes(q) ||
        product.shortNote.toLowerCase().includes(q) ||
        product.specs.toLowerCase().includes(q);
      return matchesCategory && matchesSize && matchesQuery;
    });

    if (sortBy === 'price-asc') {
      return [...list].sort((a, b) => a.price - b.price);
    }
    if (sortBy === 'price-desc') {
      return [...list].sort((a, b) => b.price - a.price);
    }
    return list;
  }, [activeCategory, selectedSizeFilter, searchQuery, sortBy]);

  const hasActiveFilter =
    activeCategory !== 'All' ||
    selectedSizeFilter !== 'All' ||
    searchQuery.trim().length > 0;

  const handleResetAll = () => {
    setSelectedSizeFilter('All');
    setSortBy('featured');
    onResetFilters();
  };

  return (
    <div>
      {/* Collection Editorial Header */}
      <section className="bg-[#F3EFE8] border-b border-[#E5E0D8]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
          <div className="flex items-center gap-2 text-xs text-[#78716C] mb-4">
            <button
              type="button"
              onClick={onNavigateHome}
              className="inline-flex items-center gap-1.5 font-medium text-[#57534E] hover:text-[#1C1917] transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Home</span>
            </button>
            <span aria-hidden="true">/</span>
            <span className="text-[#1C1917] font-medium">Collection</span>
            {activeCategory !== 'All' && (
              <>
                <span aria-hidden="true">/</span>
                <span className="text-[#6E2535] font-medium">{activeCategory}</span>
              </>
            )}
          </div>

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="max-w-2xl">
              <h1 className="font-display text-3xl sm:text-4xl font-medium tracking-tight text-[#1C1917] text-balance">
                {activeCategory === 'All' ? 'The Full Collection' : activeCategory}
              </h1>
              <p className="mt-2.5 text-[15px] text-[#57534E] leading-relaxed">
                {DEPARTMENT_DESCRIPTIONS[activeCategory] ?? DEPARTMENT_DESCRIPTIONS.All}
              </p>
            </div>

            <p className="text-sm text-[#78716C] tabular-nums shrink-0">
              {filteredProducts.length} {filteredProducts.length === 1 ? 'piece' : 'pieces'}
            </p>
          </div>
        </div>
      </section>

      {/* Filter & Sort Toolbar + Product Grid */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b border-[#E5E0D8]">
          {/* Department Tabs */}
          <div
            className="flex flex-wrap items-center gap-2"
            role="tablist"
            aria-label="Filter by department"
          >
            {CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => onSelectCategory(category)}
                  className={`px-4 py-2 rounded-md text-xs font-semibold tracking-wide whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-[#1C1917] text-white'
                      : 'bg-white border border-[#E5E0D8] text-[#57534E] hover:border-[#1C1917] hover:text-[#1C1917]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          {/* Size & Sort Controls */}
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-1.5">
              <label htmlFor="size-filter" className="text-xs text-[#78716C] mr-1">
                Size
              </label>
              <select
                id="size-filter"
                value={selectedSizeFilter}
                onChange={(e) =>
                  setSelectedSizeFilter(e.target.value as 'All' | ClothingSize)
                }
                className="h-9 px-3 rounded-md bg-white border border-[#E5E0D8] text-xs font-medium text-[#1C1917] focus:border-[#6E2535] focus:outline-none cursor-pointer"
              >
                <option value="All">All Sizes</option>
                {CLOTHING_SIZES.map((s) => (
                  <option key={s} value={s}>
                    Size {s}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex items-center gap-1.5">
              <label htmlFor="sort-select" className="text-xs text-[#78716C] mr-1">
                Sort
              </label>
              <select
                id="sort-select"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                className="h-9 px-3 rounded-md bg-white border border-[#E5E0D8] text-xs font-medium text-[#1C1917] focus:border-[#6E2535] focus:outline-none cursor-pointer"
              >
                <option value="featured">Featured</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>
            </div>

            {hasActiveFilter && (
              <button
                type="button"
                onClick={handleResetAll}
                className="text-xs font-medium text-[#6E2535] hover:text-[#581C29] underline underline-offset-4 cursor-pointer whitespace-nowrap ml-1"
              >
                Reset
              </button>
            )}
          </div>
        </div>

        {/* Grid */}
        {filteredProducts.length > 0 ? (
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onAddToCart={onAddToCart}
                onSelectProduct={onSelectProduct}
              />
            ))}
          </div>
        ) : (
          <div className="mt-10 py-16 px-6 border border-[#E5E0D8] rounded-lg bg-white text-center">
            <div className="w-11 h-11 rounded-full bg-[#FAF8F5] border border-[#E5E0D8] text-[#78716C] flex items-center justify-center mx-auto mb-3">
              <SearchX className="w-5 h-5" />
            </div>
            <h2 className="font-display text-lg font-medium text-[#1C1917]">
              No matching garments found
            </h2>
            <p className="mt-1 text-sm text-[#57534E]">
              Try clearing your search or switching departments to browse all 8 pieces.
            </p>
            <button
              type="button"
              onClick={handleResetAll}
              className="mt-5 px-5 py-2.5 rounded-md bg-[#1C1917] hover:bg-[#6E2535] text-white text-xs font-semibold uppercase tracking-[0.1em] transition-colors cursor-pointer"
            >
              View Full Collection
            </button>
          </div>
        )}
      </section>
    </div>
  );
}
