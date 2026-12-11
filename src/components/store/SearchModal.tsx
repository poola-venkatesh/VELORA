import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, Search, X } from 'lucide-react';
import { categories, products } from '@/data/products';
import { formatINR } from '@/utils/currency';
import { useStore } from '@/context/StoreContext';
import { ImageWithFallback } from '@/components/common/ImageWithFallback';

export const SearchModal: React.FC = () => {
  const { isSearchOpen, setSearchOpen } = useStore();
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen(true);
      } else if (e.key === 'Escape' && isSearchOpen) {
        setSearchOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isSearchOpen, setSearchOpen]);

  useEffect(() => {
    if (isSearchOpen) {
      window.setTimeout(() => inputRef.current?.focus(), 40);
    } else {
      setQuery('');
    }
  }, [isSearchOpen]);

  const matches = useMemo(() => {
    const trimmed = query.trim().toLowerCase();
    if (!trimmed) {
      return products.filter((p) => p.featured).slice(0, 4);
    }
    return products.filter(
      (p) =>
        p.name.toLowerCase().includes(trimmed) ||
        p.subtitle.toLowerCase().includes(trimmed) ||
        p.category.toLowerCase().includes(trimmed) ||
        p.description.toLowerCase().includes(trimmed)
    );
  }, [query]);

  if (!isSearchOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = query.trim();
    setSearchOpen(false);
    navigate(trimmed ? `/collections?q=${encodeURIComponent(trimmed)}` : '/collections');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-[#171717]/40 px-4 pt-16 backdrop-blur-sm animate-fade-in sm:pt-24"
      role="dialog"
      aria-modal="true"
      aria-label="Search VELORA catalog"
      onClick={() => setSearchOpen(false)}
    >
      <div
        className="w-full max-w-2xl overflow-hidden rounded-2xl border border-[#E5E3DD] bg-[#FAFAF8] shadow-elevated animate-slide-up"
        onClick={(e) => e.stopPropagation()}
      >
        <form onSubmit={handleSubmit} className="flex items-center border-b border-[#E5E3DD] bg-white px-4 py-3.5">
          <Search className="h-5 w-5 text-[#787772]" aria-hidden="true" />
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search headphones, merino knitwear, ceramic pour-over, watch..."
            className="ml-3 flex-1 bg-transparent text-sm text-[#171717] placeholder:text-[#787772] focus:outline-none"
            aria-label="Search products"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              className="mr-2 rounded-md px-2 py-1 text-xs text-[#787772] hover:bg-[#F3F2EF] hover:text-[#171717]"
            >
              Clear
            </button>
          )}
          <button
            type="button"
            onClick={() => setSearchOpen(false)}
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-[#52524E] hover:bg-[#F3F2EF]"
            aria-label="Close search"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </form>

        <div className="max-h-[65vh] overflow-y-auto p-4 sm:p-5">
          <div className="mb-3 flex items-center justify-between">
            <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#787772]">
              {query.trim() ? `Results (${matches.length})` : 'Popular Selections'}
            </span>
            <div className="flex flex-wrap gap-1.5">
              {categories.map((cat) => (
                <Link
                  key={cat.id}
                  to={`/collections?category=${cat.id}`}
                  onClick={() => setSearchOpen(false)}
                  className="rounded-full border border-[#E5E3DD] bg-white px-2.5 py-0.5 text-[11px] font-medium text-[#52524E] transition-colors hover:border-[#7254D8] hover:text-[#7254D8]"
                >
                  {cat.name}
                </Link>
              ))}
            </div>
          </div>

          {matches.length === 0 ? (
            <div className="rounded-xl border border-[#E5E3DD] bg-white py-10 text-center">
              <p className="text-sm font-medium text-[#171717]">No matching products found</p>
              <p className="mt-1 text-xs text-[#787772]">
                Try searching by category like Technology, Fashion, Lifestyle, or Accessories.
              </p>
            </div>
          ) : (
            <ul className="divide-y divide-[#F0EFEA] rounded-xl border border-[#E5E3DD] bg-white">
              {matches.slice(0, 6).map((item) => (
                <li key={item.id}>
                  <Link
                    to={`/product/${item.slug}`}
                    onClick={() => setSearchOpen(false)}
                    className="flex items-center gap-4 px-4 py-3 transition-colors hover:bg-[#FAFAF8]"
                  >
                    <ImageWithFallback
                      src={item.image}
                      alt={item.name}
                      aspectClassName="h-14 w-14 shrink-0 rounded-lg"
                      className="object-cover"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-semibold text-[#171717]">{item.name}</p>
                      <p className="truncate text-xs text-[#787772]">{item.subtitle}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-semibold text-[#171717]">{formatINR(item.price)}</p>
                      <span className="text-[11px] capitalize text-[#7254D8]">{item.category}</span>
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          )}

          {query.trim() && matches.length > 0 && (
            <button
              type="button"
              onClick={handleSubmit}
              className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#171717] px-4 py-2.5 text-sm font-medium text-[#FAFAF8] transition-colors hover:bg-[#7254D8]"
            >
              <span>View all results in Collections</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
