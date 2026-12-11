import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles } from 'lucide-react';
import { products } from '@/data/products';
import { ProductCard } from '@/components/store/ProductCard';

export const NewArrivalsPage: React.FC = () => {
  const newProducts = products.filter((p) => p.isNewArrival);

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <div className="flex flex-col justify-between gap-4 border-b border-[#E5E3DD] pb-8 sm:flex-row sm:items-end">
        <div>
          <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#7254D8]">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Season 04 Releases</span>
          </div>
          <h1 className="mt-2 font-sans text-3xl font-semibold tracking-tight text-[#171717] sm:text-4xl">
            New Arrivals
          </h1>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#52524E] sm:text-base">
            Recently released objects across acoustic hardware, Japanese cotton outerwear, cashmere,
            botanical scent, and stone lighting.
          </p>
        </div>
        <Link
          to="/collections"
          className="inline-flex items-center gap-1.5 rounded-xl border border-[#E5E3DD] bg-white px-4 py-2.5 text-sm font-medium text-[#171717] transition-colors hover:border-[#7254D8] hover:text-[#7254D8]"
        >
          <span>Full Catalog</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {newProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
};
