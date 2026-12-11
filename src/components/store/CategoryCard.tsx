import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { CategoryInfo } from '@/types';
import { ImageWithFallback } from '@/components/common/ImageWithFallback';

interface CategoryCardProps {
  category: CategoryInfo;
}

export const CategoryCard: React.FC<CategoryCardProps> = ({ category }) => {
  return (
    <Link
      to={`/collections?category=${category.id}`}
      className="group relative flex flex-col overflow-hidden rounded-2xl border border-[#E5E3DD] bg-white shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-[#D3D0C8] hover:shadow-elevated"
    >
      <div className="overflow-hidden">
        <ImageWithFallback
          src={category.image}
          alt={`${category.name} collection`}
          fallbackLabel={category.name}
          aspectClassName="aspect-[4/3] w-full"
          className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
        />
      </div>
      <div className="flex flex-1 flex-col justify-between p-5">
        <div>
          <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#787772]">
            {category.itemCountLabel}
          </p>
          <h3 className="mt-1.5 font-sans text-lg font-semibold tracking-tight text-[#171717]">
            {category.name}
          </h3>
          <p className="mt-1 line-clamp-2 text-sm leading-relaxed text-[#52524E]">
            {category.tagline}
          </p>
        </div>
        <div className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-[#171717] transition-colors group-hover:text-[#7254D8]">
          <span>Explore</span>
          <ArrowRight
            className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
            aria-hidden="true"
          />
        </div>
      </div>
    </Link>
  );
};
