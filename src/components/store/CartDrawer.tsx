import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { FREE_SHIPPING_THRESHOLD, useStore } from '@/context/StoreContext';
import { formatINR } from '@/utils/currency';
import { ImageWithFallback } from '@/components/common/ImageWithFallback';

export const CartDrawer: React.FC = () => {
  const {
    detailedCart,
    isCartDrawerOpen,
    setCartDrawerOpen,
    updateQuantity,
    removeFromCart,
    subtotal,
    estimatedDelivery,
    totalAmount,
  } = useStore();

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isCartDrawerOpen) {
        setCartDrawerOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isCartDrawerOpen, setCartDrawerOpen]);

  if (!isCartDrawerOpen) return null;

  const remainingForFreeShipping = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#171717]/35 backdrop-blur-sm animate-fade-in"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping Bag"
      onClick={() => setCartDrawerOpen(false)}
    >
      <div
        className="flex h-full w-full max-w-md flex-col border-l border-[#E5E3DD] bg-[#FAFAF8] shadow-elevated"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#E5E3DD] bg-white px-5 py-4">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="h-5 w-5 text-[#171717]" aria-hidden="true" />
            <h2 className="font-sans text-base font-semibold text-[#171717]">Your Bag</h2>
          </div>
          <button
            type="button"
            onClick={() => setCartDrawerOpen(false)}
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-[#52524E] transition-colors hover:bg-[#F3F2EF] hover:text-[#171717]"
            aria-label="Close bag"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Free delivery progress */}
        {detailedCart.length > 0 && (
          <div className="border-b border-[#E5E3DD] bg-[#F3F2EF] px-5 py-2.5 text-xs text-[#52524E]">
            {remainingForFreeShipping === 0 ? (
              <span>Complimentary express shipping unlocked on this order.</span>
            ) : (
              <span>
                Add <strong className="text-[#171717]">{formatINR(remainingForFreeShipping)}</strong> more for complimentary delivery.
              </span>
            )}
          </div>
        )}

        {/* Content */}
        <div className="flex-1 overflow-y-auto px-5 py-4">
          {detailedCart.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center py-12 text-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#F3F2EF] text-[#787772]">
                <ShoppingBag className="h-6 w-6" aria-hidden="true" />
              </div>
              <h3 className="mt-4 font-sans text-base font-semibold text-[#171717]">Your bag is empty</h3>
              <p className="mt-1 max-w-xs text-sm text-[#52524E]">
                Explore thoughtfully curated essentials across technology, fashion, and lifestyle.
              </p>
              <Link
                to="/collections"
                onClick={() => setCartDrawerOpen(false)}
                className="mt-5 inline-flex items-center gap-2 rounded-xl bg-[#171717] px-5 py-2.5 text-sm font-medium text-[#FAFAF8] transition-colors hover:bg-[#7254D8]"
              >
                <span>Explore Collection</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          ) : (
            <ul className="space-y-3">
              {detailedCart.map((item) => (
                <li
                  key={`${item.productId}-${item.variant}`}
                  className="flex gap-3.5 rounded-xl border border-[#E5E3DD] bg-white p-3"
                >
                  <Link
                    to={`/product/${item.product.slug}`}
                    onClick={() => setCartDrawerOpen(false)}
                    className="shrink-0"
                  >
                    <ImageWithFallback
                      src={item.product.image}
                      alt={item.product.name}
                      aspectClassName="h-20 w-20 rounded-lg"
                      className="object-cover"
                    />
                  </Link>
                  <div className="flex min-w-0 flex-1 flex-col justify-between">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <Link
                          to={`/product/${item.product.slug}`}
                          onClick={() => setCartDrawerOpen(false)}
                          className="line-clamp-1 text-sm font-semibold text-[#171717] hover:text-[#7254D8]"
                        >
                          {item.product.name}
                        </Link>
                        <p className="mt-0.5 text-xs text-[#787772]">{item.variant}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeFromCart(item.productId, item.variant)}
                        className="rounded-md p-1 text-[#787772] transition-colors hover:bg-[#F3F2EF] hover:text-red-600"
                        aria-label={`Remove ${item.product.name}`}
                      >
                        <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </div>

                    <div className="mt-3 flex items-center justify-between">
                      <div className="inline-flex items-center rounded-lg border border-[#E5E3DD] bg-[#FAFAF8]">
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.productId, item.variant, item.quantity - 1)}
                          className="flex h-7 w-7 items-center justify-center text-[#52524E] hover:text-[#171717]"
                          aria-label={`Decrease quantity of ${item.product.name}`}
                        >
                          <Minus className="h-3 w-3" aria-hidden="true" />
                        </button>
                        <span className="min-w-[24px] text-center text-xs font-semibold text-[#171717]">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.productId, item.variant, item.quantity + 1)}
                          className="flex h-7 w-7 items-center justify-center text-[#52524E] hover:text-[#171717]"
                          aria-label={`Increase quantity of ${item.product.name}`}
                        >
                          <Plus className="h-3 w-3" aria-hidden="true" />
                        </button>
                      </div>
                      <p className="text-sm font-semibold text-[#171717]">
                        {formatINR(item.lineTotal)}
                      </p>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Footer */}
        {detailedCart.length > 0 && (
          <div className="border-t border-[#E5E3DD] bg-white px-5 py-4">
            <div className="space-y-1.5 text-sm">
              <div className="flex justify-between text-[#52524E]">
                <span>Subtotal</span>
                <span>{formatINR(subtotal)}</span>
              </div>
              <div className="flex justify-between text-[#52524E]">
                <span>Estimated Delivery</span>
                <span>{estimatedDelivery === 0 ? 'Complimentary' : formatINR(estimatedDelivery)}</span>
              </div>
              <div className="flex justify-between border-t border-[#F0EFEA] pt-2 text-base font-semibold text-[#171717]">
                <span>Total</span>
                <span>{formatINR(totalAmount)}</span>
              </div>
            </div>
            <div className="mt-4 grid grid-cols-2 gap-2.5">
              <Link
                to="/cart"
                onClick={() => setCartDrawerOpen(false)}
                className="rounded-xl border border-[#E5E3DD] bg-white px-4 py-2.5 text-center text-sm font-medium text-[#171717] transition-colors hover:bg-[#F3F2EF]"
              >
                View Bag
              </Link>
              <Link
                to="/checkout"
                onClick={() => setCartDrawerOpen(false)}
                className="rounded-xl bg-[#171717] px-4 py-2.5 text-center text-sm font-medium text-[#FAFAF8] transition-colors hover:bg-[#7254D8]"
              >
                Checkout
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
