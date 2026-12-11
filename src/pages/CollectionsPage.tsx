import React, { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { ArrowUpDown, Search, SlidersHorizontal, X } from 'lucide-react';
import { categories, products } from '@/data/products';
import { CategoryId } from '@/types';
import { ProductCard } from '@/components/store/ProductCard';
import { SkeletonCard } from '@/components/common/SkeletonCard';

type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'rating' | 'newest';

export const CollectionsPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCategory = (searchParams.get('category') as CategoryId | 'all') || 'all';
  const initialQuery = searchParams.get('q') || '';

  const [selectedCategory, setSelectedCategory] = useState<CategoryId | 'all'>(
    ['technology', 'fashion', 'lifestyle', 'accessories'].includes(initialCategory)
      ? initialCategory
      : 'all'
  );
  const [searchQuery, setSearchQuery] = useState(initialQuery);
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const paramCat = searchParams.get('category');
    const paramQ = searchParams.get('q') ?? '';
    if (paramCat && ['technology', 'fashion', 'lifestyle', 'accessories'].includes(paramCat)) {
      setSelectedCategory(paramCat as CategoryId);
    } else if (!paramCat) {
      setSelectedCategory('all');
    }
    setSearchQuery(paramQ);
  }, [searchParams]);

  const handleCategoryChange = (cat: CategoryId | 'all') => {
    setIsLoading(true);
    setSelectedCategory(cat);
    const next = new URLSearchParams(searchParams);
    if (cat === 'all') {
      next.delete('category');
    } else {
      next.set('category', cat);
    }
    setSearchParams(next, { replace: true });
    window.setTimeout(() => setIsLoading(false), 180);
  };

  const handleQueryChange = (value: string) => {
    setSearchQuery(value);
    const next = new URLSearchParams(searchParams);
    if (value.trim()) {
      next.set('q', value);
    } else {
      next.delete('q');
    }
    setSearchParams(next, { replace: true });
  };

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = products.filter((item) => {
      const catMatch = selectedCategory === 'all' || item.category === selectedCategory;
      const textMatch =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.subtitle.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q);
      return catMatch && textMatch;
    });

    const sorted = [...list];
    switch (sortBy) {
      case 'price-asc':
        sorted.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        sorted.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        sorted.sort((a, b) => b.rating - a.rating || b.reviewCount - a.reviewCount);
        break;
      case 'newest':
        sorted.sort((a, b) => Number(b.isNewArrival) - Number(a.isNewArrival));
        break;
      default:
        sorted.sort((a, b) => Number(b.featured) - Number(a.featured));
        break;
    }
    return sorted;
  }, [selectedCategory, searchQuery, sortBy]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      {/* Header */}
      <div className="border-b border-[#E5E3DD] pb-8">
        <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#7254D8]">
          VELORA Catalog
        </p>
        <h1 className="mt-2 font-sans text-3xl font-semibold tracking-tight text-[#171717] sm:text-4xl">
          Collections
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#52524E] sm:text-base">
          Explore our complete collection of thoughtfully engineered technology, natural-fiber apparel,
          tactile home essentials, and precision accessories.
        </p>
      </div>

      {/* Controls Bar */}
      <div className="mt-6 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        {/* Category Pills */}
        <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="Filter by category">
          <button
            type="button"
            role="tab"
            aria-selected={selectedCategory === 'all'}
            onClick={() => handleCategoryChange('all')}
            className={`rounded-full px-4 py-2 text-xs font-medium transition-colors ${
              selectedCategory === 'all'
                ? 'bg-[#171717] text-[#FAFAF8]'
                : 'border border-[#E5E3DD] bg-white text-[#52524E] hover:border-[#171717] hover:text-[#171717]'
            }`}
          >
            All ({products.length})
          </button>
          {categories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              role="tab"
              aria-selected={selectedCategory === cat.id}
              onClick={() => handleCategoryChange(cat.id)}
              className={`rounded-full px-4 py-2 text-xs font-medium transition-colors ${
                selectedCategory === cat.id
                  ? 'bg-[#7254D8] text-white'
                  : 'border border-[#E5E3DD] bg-white text-[#52524E] hover:border-[#7254D8] hover:text-[#7254D8]'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Search & Price Sort */}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="relative">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#787772]"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => handleQueryChange(e.target.value)}
              placeholder="Search products..."
              aria-label="Filter collections by keyword"
              className="w-full rounded-xl border border-[#E5E3DD] bg-white py-2 pl-9 pr-8 text-sm text-[#171717] placeholder:text-[#787772] focus:border-[#7254D8] focus:outline-none sm:w-64"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => handleQueryChange('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#787772] hover:text-[#171717]"
                aria-label="Clear search query"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            )}
          </div>

          <div className="relative flex items-center">
            <ArrowUpDown
              className="pointer-events-none absolute left-3 h-4 w-4 text-[#787772]"
              aria-hidden="true"
            />
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              aria-label="Sort products"
              className="w-full appearance-none rounded-xl border border-[#E5E3DD] bg-white py-2 pl-9 pr-8 text-sm font-medium text-[#171717] focus:border-[#7254D8] focus:outline-none sm:w-52"
            >
              <option value="featured">Sort: Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="rating">Highest Rated</option>
              <option value="newest">Newest First</option>
            </select>
          </div>
        </div>
      </div>

      {/* Results Meta */}
      <div className="mt-5 flex items-center justify-between text-xs text-[#787772]">
        <p>
          Showing <strong className="text-[#171717]">{filteredProducts.length}</strong>{' '}
          {filteredProducts.length === 1 ? 'object' : 'objects'}
          {selectedCategory !== 'all' && ` in ${selectedCategory}`}
          {searchQuery.trim() && ` matching "${searchQuery.trim()}"`}
        </p>
        {(selectedCategory !== 'all' || searchQuery.trim()) && (
          <button
            type="button"
            onClick={() => {
              setSelectedCategory('all');
              setSearchQuery('');
              setSearchParams({}, { replace: true });
            }}
            className="inline-flex items-center gap-1 font-medium text-[#7254D8] hover:underline"
          >
            <SlidersHorizontal className="h-3 w-3" aria-hidden="true" />
            <span>Reset filters</span>
          </button>
        )}
      </div>

      {/* Product Grid */}
      {isLoading ? (
        <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, idx) => (
            <SkeletonCard key={idx} />
          ))}
        </div>
      ) : filteredProducts.length === 0 ? (
        <div className="mt-8 rounded-2xl border border-[#E5E3DD] bg-white px-6 py-16 text-center">
          <p className="font-sans text-lg font-semibold text-[#171717]">No matching products found</p>
          <p className="mx-auto mt-2 max-w-md text-sm text-[#52524E]">
            Try clearing your search filter or exploring another department.
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedCategory('all');
              setSearchQuery('');
              setSearchParams({}, { replace: true });
            }}
            className="mt-6 rounded-xl bg-[#171717] px-5 py-2.5 text-sm font-medium text-[#FAFAF8] transition-colors hover:bg-[#7254D8]"
          >
            View All Products
          </button>
        </div>
      ) : (
        <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
};
