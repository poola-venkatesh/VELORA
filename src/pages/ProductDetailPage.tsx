import React, { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  Check,
  Heart,
  Minus,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Star,
  Truck,
} from 'lucide-react';
import { getProductBySlug, products } from '@/data/products';
import { calculateDiscountPercent, formatINR } from '@/utils/currency';
import { useStore } from '@/context/StoreContext';
import { ImageWithFallback } from '@/components/common/ImageWithFallback';
import { ProductCard } from '@/components/store/ProductCard';

export const ProductDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const { addToCart, toggleWishlist, isWishlisted } = useStore();

  const product = slug ? getProductBySlug(slug) : undefined;
  const [selectedImage, setSelectedImage] = useState<string>('');
  const [selectedVariant, setSelectedVariant] = useState<string>('');
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    if (product) {
      setSelectedImage(product.image);
      setSelectedVariant(product.defaultVariant);
      setQuantity(1);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [product]);

  if (!product) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-24 text-center sm:px-6">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#7254D8]">Not Found</p>
        <h1 className="mt-2 font-sans text-3xl font-semibold text-[#171717]">Product unavailable</h1>
        <p className="mt-3 text-sm text-[#52524E]">
          The product you requested may have been moved or removed from our current catalog.
        </p>
        <Link
          to="/collections"
          className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#171717] px-5 py-3 text-sm font-medium text-[#FAFAF8] transition-colors hover:bg-[#7254D8]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Return to Collections</span>
        </Link>
      </div>
    );
  }

  const gallery = product.gallery && product.gallery.length > 0 ? product.gallery : [product.image];
  const discount = calculateDiscountPercent(product.price, product.originalPrice);
  const wishlisted = isWishlisted(product.id);
  const relatedProducts = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 3);

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
      {/* Breadcrumbs */}
      <nav aria-label="Breadcrumb" className="mb-8 flex items-center gap-2 text-xs text-[#787772]">
        <Link to="/" className="hover:text-[#171717]">
          Home
        </Link>
        <span>/</span>
        <Link to="/collections" className="hover:text-[#171717]">
          Collections
        </Link>
        <span>/</span>
        <Link
          to={`/collections?category=${product.category}`}
          className="capitalize hover:text-[#171717]"
        >
          {product.category}
        </Link>
        <span>/</span>
        <span className="truncate text-[#171717]">{product.name}</span>
      </nav>

      {/* Main Split View */}
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
        {/* Gallery */}
        <div className="lg:col-span-7">
          <div className="overflow-hidden rounded-2xl border border-[#E5E3DD] bg-[#F3F2EF] shadow-subtle">
            <ImageWithFallback
              src={selectedImage || product.image}
              alt={product.name}
              aspectClassName="aspect-square w-full"
              className="object-cover"
              loading="eager"
            />
          </div>
          {gallery.length > 1 && (
            <div className="mt-4 grid grid-cols-4 gap-3">
              {gallery.map((imgUrl, idx) => (
                <button
                  key={imgUrl + idx}
                  type="button"
                  onClick={() => setSelectedImage(imgUrl)}
                  aria-label={`View gallery image ${idx + 1}`}
                  className={`overflow-hidden rounded-xl border transition-all ${
                    selectedImage === imgUrl
                      ? 'border-[#7254D8] ring-2 ring-[#7254D8]/20'
                      : 'border-[#E5E3DD] opacity-80 hover:opacity-100'
                  }`}
                >
                  <ImageWithFallback
                    src={imgUrl}
                    alt={`${product.name} view ${idx + 1}`}
                    aspectClassName="aspect-square w-full"
                    className="object-cover"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Product Info */}
        <div className="lg:col-span-5">
          <div className="flex items-center justify-between gap-4">
            <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#7254D8]">
              {product.category} · {product.sku}
            </span>
            <div className="flex items-center gap-1.5 text-sm font-medium text-[#171717]">
              <Star className="h-4 w-4 fill-[#171717] text-[#171717]" aria-hidden="true" />
              <span>{product.rating.toFixed(1)}</span>
              <span className="text-xs text-[#787772]">({product.reviewCount} reviews)</span>
            </div>
          </div>

          <h1 className="mt-3 font-sans text-3xl font-semibold tracking-tight text-[#171717] sm:text-4xl">
            {product.name}
          </h1>
          <p className="mt-2 text-base text-[#52524E]">{product.subtitle}</p>

          {/* Price */}
          <div className="mt-6 flex items-baseline gap-3 border-y border-[#E5E3DD] py-5">
            <span className="font-sans text-3xl font-semibold text-[#171717]">
              {formatINR(product.price)}
            </span>
            {product.originalPrice && product.originalPrice > product.price && (
              <span className="text-base text-[#787772] line-through">
                {formatINR(product.originalPrice)}
              </span>
            )}
            {discount !== null && (
              <span className="rounded-full bg-[#F1EDFC] px-2.5 py-0.5 text-xs font-semibold text-[#7254D8]">
                Save {discount}%
              </span>
            )}
            <span className="ml-auto text-xs text-[#787772]">Incl. of all taxes</span>
          </div>

          {/* Variants */}
          <div className="mt-6">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#52524E]">
              Finish / Option: <span className="text-[#171717]">{selectedVariant}</span>
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              {product.variants.map((variant) => (
                <button
                  key={variant}
                  type="button"
                  onClick={() => setSelectedVariant(variant)}
                  className={`rounded-xl border px-3.5 py-2 text-xs font-medium transition-all ${
                    selectedVariant === variant
                      ? 'border-[#171717] bg-[#171717] text-[#FAFAF8]'
                      : 'border-[#E5E3DD] bg-white text-[#171717] hover:border-[#7254D8]'
                  }`}
                >
                  {variant}
                </button>
              ))}
            </div>
          </div>

          {/* Quantity & Actions */}
          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <div className="inline-flex items-center justify-between rounded-xl border border-[#E5E3DD] bg-white px-2 py-1 sm:w-32">
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                className="flex h-9 w-9 items-center justify-center rounded-lg text-[#52524E] hover:bg-[#F3F2EF] hover:text-[#171717]"
                aria-label="Decrease quantity"
              >
                <Minus className="h-4 w-4" aria-hidden="true" />
              </button>
              <span className="text-sm font-semibold text-[#171717]">{quantity}</span>
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.min(20, q + 1))}
                className="flex h-9 w-9 items-center justify-center rounded-lg text-[#52524E] hover:bg-[#F3F2EF] hover:text-[#171717]"
                aria-label="Increase quantity"
              >
                <Plus className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <button
              type="button"
              onClick={() => addToCart(product.id, selectedVariant, quantity, true)}
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#171717] px-6 py-3.5 text-sm font-medium text-[#FAFAF8] transition-colors hover:bg-[#7254D8]"
            >
              <ShoppingBag className="h-4 w-4" aria-hidden="true" />
              <span>Add to Bag</span>
            </button>

            <button
              type="button"
              onClick={() => toggleWishlist(product.id)}
              aria-pressed={wishlisted}
              aria-label={wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
              className={`inline-flex h-12 w-12 items-center justify-center rounded-xl border transition-colors ${
                wishlisted
                  ? 'border-[#7254D8] bg-[#F1EDFC] text-[#7254D8]'
                  : 'border-[#E5E3DD] bg-white text-[#52524E] hover:border-[#7254D8] hover:text-[#7254D8]'
              }`}
            >
              <Heart className={`h-5 w-5 ${wishlisted ? 'fill-[#7254D8]' : ''}`} aria-hidden="true" />
            </button>
          </div>

          <button
            type="button"
            onClick={() => {
              addToCart(product.id, selectedVariant, quantity, false);
              navigate('/checkout');
            }}
            className="mt-3 w-full rounded-xl border border-[#D8D5CD] bg-white px-6 py-3 text-sm font-medium text-[#171717] transition-colors hover:border-[#171717]"
          >
            Buy Now (Demo Checkout)
          </button>

          {/* Delivery & Assurance */}
          <div className="mt-6 space-y-2.5 rounded-xl border border-[#E5E3DD] bg-[#F3F2EF] p-4 text-xs text-[#52524E]">
            <div className="flex items-center gap-2.5">
              <Truck className="h-4 w-4 text-[#7254D8]" aria-hidden="true" />
              <span>{product.deliveryEstimate}</span>
            </div>
            <div className="flex items-center gap-2.5">
              <ShieldCheck className="h-4 w-4 text-[#7254D8]" aria-hidden="true" />
              <span>30-day studio returns &amp; complimentary shipping over ₹4,999</span>
            </div>
          </div>

          {/* Description */}
          <div className="mt-8">
            <h2 className="text-sm font-semibold uppercase tracking-[0.14em] text-[#171717]">
              Overview
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#52524E]">{product.description}</p>

            <ul className="mt-4 space-y-2">
              {product.highlights.map((hl) => (
                <li key={hl} className="flex items-start gap-2.5 text-sm text-[#52524E]">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#7254D8]" aria-hidden="true" />
                  <span>{hl}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Specifications */}
          <div className="mt-8 border-t border-[#E5E3DD] pt-6">
            <h2 className="text-sm font-semibold uppercase tracking-[0.14em] text-[#171717]">
              Specifications
            </h2>
            <dl className="mt-4 divide-y divide-[#F0EFEA] rounded-xl border border-[#E5E3DD] bg-white">
              {product.specs.map((spec) => (
                <div key={spec.label} className="flex justify-between gap-4 px-4 py-3 text-xs sm:text-sm">
                  <dt className="text-[#787772]">{spec.label}</dt>
                  <dd className="text-right font-medium text-[#171717]">{spec.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section className="mt-20 border-t border-[#E5E3DD] pt-14">
          <h2 className="font-sans text-2xl font-semibold tracking-tight text-[#171717]">
            More from {product.category}
          </h2>
          <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {relatedProducts.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
};
