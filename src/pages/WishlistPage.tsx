import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Heart, ShoppingBag, Trash2 } from 'lucide-react';
import { useStore } from '@/context/StoreContext';
import { formatINR } from '@/utils/currency';
import { ImageWithFallback } from '@/components/common/ImageWithFallback';

export const WishlistPage: React.FC = () => {
  const { wishlistProducts, toggleWishlist, addToCart } = useStore();

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <div className="border-b border-[#E5E3DD] pb-6">
        <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#7254D8]">
          Saved Collection
        </p>
        <h1 className="mt-2 font-sans text-3xl font-semibold tracking-tight text-[#171717] sm:text-4xl">
          Wishlist
        </h1>
        <p className="mt-2 text-sm text-[#52524E]">
          Pieces you&apos;ve bookmarked for future consideration, persisted locally in your browser.
        </p>
      </div>

      {wishlistProducts.length === 0 ? (
        <div className="mt-10 rounded-2xl border border-[#E5E3DD] bg-white px-6 py-20 text-center shadow-card">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#F3F2EF] text-[#787772]">
            <Heart className="h-7 w-7" aria-hidden="true" />
          </div>
          <h2 className="mt-5 font-sans text-xl font-semibold text-[#171717]">
            Your wishlist is currently empty
          </h2>
          <p className="mx-auto mt-2 max-w-md text-sm text-[#52524E]">
            Tap the heart icon on any product card to save objects here for quick access later.
          </p>
          <Link
            to="/collections"
            className="mt-7 inline-flex items-center gap-2 rounded-xl bg-[#171717] px-6 py-3 text-sm font-medium text-[#FAFAF8] transition-colors hover:bg-[#7254D8]"
          >
            <span>Explore Collection</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {wishlistProducts.map((product) => (
            <article
              key={product.id}
              className="flex flex-col overflow-hidden rounded-2xl border border-[#E5E3DD] bg-white shadow-card"
            >
              <Link to={`/product/${product.slug}`} className="block bg-[#F3F2EF]">
                <ImageWithFallback
                  src={product.image}
                  alt={product.name}
                  aspectClassName="aspect-square w-full"
                  className="object-cover"
                />
              </Link>
              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <span className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#787772]">
                    {product.category}
                  </span>
                  <Link
                    to={`/product/${product.slug}`}
                    className="mt-1 block font-sans text-base font-semibold text-[#171717] hover:text-[#7254D8]"
                  >
                    {product.name}
                  </Link>
                  <p className="mt-1 text-sm font-semibold text-[#171717]">
                    {formatINR(product.price)}
                  </p>
                </div>

                <div className="mt-5 flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => addToCart(product.id, product.defaultVariant, 1, true)}
                    className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-[#171717] px-4 py-2.5 text-xs font-medium text-[#FAFAF8] transition-colors hover:bg-[#7254D8]"
                  >
                    <ShoppingBag className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Move to Bag</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => toggleWishlist(product.id)}
                    className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#E5E3DD] text-[#787772] transition-colors hover:border-red-200 hover:bg-red-50 hover:text-red-600"
                    aria-label={`Remove ${product.name} from wishlist`}
                  >
                    <Trash2 className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
};
