import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, Heart, ShoppingBag, Star } from 'lucide-react';
import { Product } from '@/types';
import { calculateDiscountPercent, formatINR } from '@/utils/currency';
import { useStore } from '@/context/StoreContext';
import { ImageWithFallback } from '@/components/common/ImageWithFallback';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addToCart, toggleWishlist, isWishlisted } = useStore();
  const [justAdded, setJustAdded] = useState(false);

  const wishlisted = isWishlisted(product.id);
  const discount = calculateDiscountPercent(product.price, product.originalPrice);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product.id, product.defaultVariant, 1);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1200);
  };

  const handleToggleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(product.id);
  };

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-[#E5E3DD] bg-white shadow-card transition-all duration-300 hover:-translate-y-0.5 hover:border-[#D4D1C9] hover:shadow-elevated">
      <div className="relative overflow-hidden bg-[#F3F2EF]">
        <Link to={`/product/${product.slug}`} className="block" aria-label={`View ${product.name}`}>
          <ImageWithFallback
            src={product.image}
            alt={product.name}
            fallbackLabel={product.name}
            aspectClassName="aspect-square w-full"
            className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
          />
        </Link>

        {/* Badges */}
        <div className="pointer-events-none absolute left-3 top-3 flex flex-wrap gap-1.5">
          {discount !== null && (
            <span className="rounded-full bg-[#7254D8] px-2.5 py-0.5 text-[11px] font-semibold tracking-wide text-white shadow-sm">
              -{discount}%
            </span>
          )}
          {product.isNewArrival && (
            <span className="rounded-full border border-[#E5E3DD] bg-white/95 px-2.5 py-0.5 text-[11px] font-medium tracking-wide text-[#171717] backdrop-blur-sm">
              New
            </span>
          )}
        </div>

        {/* Wishlist toggle */}
        <button
          type="button"
          onClick={handleToggleWishlist}
          aria-pressed={wishlisted}
          aria-label={wishlisted ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
          className={`absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full border transition-all duration-200 backdrop-blur-md ${
            wishlisted
              ? 'border-[#7254D8]/30 bg-[#F1EDFC] text-[#7254D8]'
              : 'border-[#E5E3DD]/80 bg-white/90 text-[#52524E] hover:border-[#7254D8]/40 hover:text-[#7254D8]'
          }`}
        >
          <Heart
            className={`h-4 w-4 transition-transform duration-200 ${
              wishlisted ? 'fill-[#7254D8] scale-105' : ''
            }`}
            aria-hidden="true"
          />
        </button>
      </div>

      <div className="flex flex-1 flex-col justify-between p-4 sm:p-5">
        <div>
          <div className="flex items-center justify-between gap-2">
            <span className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#787772]">
              {product.category}
            </span>
            <div className="flex items-center gap-1 text-xs font-medium text-[#171717]">
              <Star className="h-3.5 w-3.5 fill-[#171717] text-[#171717]" aria-hidden="true" />
              <span>{product.rating.toFixed(1)}</span>
              <span className="text-[#787772]">({product.reviewCount})</span>
            </div>
          </div>

          <Link to={`/product/${product.slug}`} className="mt-1.5 block">
            <h3 className="font-sans text-base font-semibold tracking-tight text-[#171717] transition-colors group-hover:text-[#7254D8]">
              {product.name}
            </h3>
          </Link>
          <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-[#52524E]">
            {product.subtitle}
          </p>
        </div>

        <div className="mt-4 flex items-center justify-between gap-2 border-t border-[#F0EFEA] pt-3.5">
          <div className="flex items-baseline gap-2">
            <span className="font-sans text-base font-semibold text-[#171717]">
              {formatINR(product.price)}
            </span>
            {product.originalPrice && product.originalPrice > product.price && (
              <span className="text-xs text-[#787772] line-through">
                {formatINR(product.originalPrice)}
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={handleAddToCart}
            className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-medium transition-all duration-200 ${
              justAdded
                ? 'bg-[#7254D8] text-white'
                : 'bg-[#171717] text-[#FAFAF8] hover:bg-[#7254D8]'
            }`}
          >
            {justAdded ? (
              <>
                <Check className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Added</span>
              </>
            ) : (
              <>
                <ShoppingBag className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Add to Cart</span>
              </>
            )}
          </button>
        </div>
      </div>
    </article>
  );
};
