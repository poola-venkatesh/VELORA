import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Minus, Plus, ShieldCheck, ShoppingBag, Trash2 } from 'lucide-react';
import { FREE_SHIPPING_THRESHOLD, useStore } from '@/context/StoreContext';
import { formatINR } from '@/utils/currency';
import { ImageWithFallback } from '@/components/common/ImageWithFallback';

export const CartPage: React.FC = () => {
  const {
    detailedCart,
    updateQuantity,
    removeFromCart,
    subtotal,
    estimatedDelivery,
    totalAmount,
  } = useStore();

  const remainingForFreeShipping = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <div className="border-b border-[#E5E3DD] pb-6">
        <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#7254D8]">
          Shopping Bag
        </p>
        <h1 className="mt-2 font-sans text-3xl font-semibold tracking-tight text-[#171717] sm:text-4xl">
          Your Cart
        </h1>
      </div>

      {detailedCart.length === 0 ? (
        <div className="mt-10 rounded-2xl border border-[#E5E3DD] bg-white px-6 py-20 text-center shadow-card">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#F3F2EF] text-[#787772]">
            <ShoppingBag className="h-7 w-7" aria-hidden="true" />
          </div>
          <h2 className="mt-5 font-sans text-xl font-semibold text-[#171717]">
            Your shopping cart is empty
          </h2>
          <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-[#52524E]">
            Browse our curated collections across Technology, Fashion, Lifestyle, and Accessories to
            add your first piece.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <Link
              to="/collections"
              className="inline-flex items-center gap-2 rounded-xl bg-[#171717] px-6 py-3 text-sm font-medium text-[#FAFAF8] transition-colors hover:bg-[#7254D8]"
            >
              <span>Continue Shopping</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              to="/wishlist"
              className="inline-flex items-center gap-2 rounded-xl border border-[#E5E3DD] bg-white px-6 py-3 text-sm font-medium text-[#171717] transition-colors hover:border-[#171717]"
            >
              <span>View Wishlist</span>
            </Link>
          </div>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          {/* Items List */}
          <div className="space-y-4 lg:col-span-8">
            <div className="rounded-xl border border-[#E5E3DD] bg-[#F3F2EF] px-4 py-3 text-xs text-[#52524E]">
              {remainingForFreeShipping === 0 ? (
                <span>
                  <strong className="text-[#171717]">Complimentary express delivery unlocked.</strong> Your
                  order qualifies for insured pan-India shipping at ₹0.
                </span>
              ) : (
                <span>
                  Add <strong className="text-[#171717]">{formatINR(remainingForFreeShipping)}</strong> more
                  to unlock complimentary delivery (Standard shipping ₹249).
                </span>
              )}
            </div>

            {detailedCart.map((item) => (
              <div
                key={`${item.productId}-${item.variant}`}
                className="flex flex-col gap-4 rounded-2xl border border-[#E5E3DD] bg-white p-4 shadow-card sm:flex-row sm:items-center sm:p-5"
              >
                <Link to={`/product/${item.product.slug}`} className="shrink-0">
                  <ImageWithFallback
                    src={item.product.image}
                    alt={item.product.name}
                    aspectClassName="h-24 w-24 rounded-xl sm:h-28 sm:w-28"
                    className="object-cover"
                  />
                </Link>

                <div className="flex flex-1 flex-col justify-between gap-3 sm:flex-row sm:items-center">
                  <div className="min-w-0">
                    <span className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#787772]">
                      {item.product.category}
                    </span>
                    <Link
                      to={`/product/${item.product.slug}`}
                      className="mt-0.5 block font-sans text-base font-semibold text-[#171717] hover:text-[#7254D8]"
                    >
                      {item.product.name}
                    </Link>
                    <p className="mt-0.5 text-xs text-[#52524E]">Option: {item.variant}</p>
                    <p className="mt-1.5 text-xs font-medium text-[#787772]">
                      Unit price: {formatINR(item.product.price)}
                    </p>
                  </div>

                  <div className="flex items-center justify-between gap-6 sm:justify-end">
                    {/* Quantity Selector */}
                    <div className="inline-flex items-center rounded-xl border border-[#E5E3DD] bg-[#FAFAF8]">
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.productId, item.variant, item.quantity - 1)}
                        className="flex h-9 w-9 items-center justify-center text-[#52524E] hover:text-[#171717]"
                        aria-label={`Decrease quantity for ${item.product.name}`}
                      >
                        <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                      <span
                        data-testid={`cart-qty-${item.product.slug}`}
                        className="min-w-[28px] text-center text-sm font-semibold text-[#171717]"
                      >
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.productId, item.variant, item.quantity + 1)}
                        className="flex h-9 w-9 items-center justify-center text-[#52524E] hover:text-[#171717]"
                        aria-label={`Increase quantity for ${item.product.name}`}
                      >
                        <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </div>

                    <div className="text-right">
                      <p className="font-sans text-base font-semibold text-[#171717]">
                        {formatINR(item.lineTotal)}
                      </p>
                      <button
                        type="button"
                        onClick={() => removeFromCart(item.productId, item.variant)}
                        className="mt-1 inline-flex items-center gap-1 text-xs font-medium text-[#787772] transition-colors hover:text-red-600"
                      >
                        <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Remove</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}

            <div className="pt-2">
              <Link
                to="/collections"
                className="inline-flex items-center gap-2 text-sm font-medium text-[#52524E] transition-colors hover:text-[#171717]"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                <span>Continue Shopping</span>
              </Link>
            </div>
          </div>

          {/* Order Summary */}
          <aside className="rounded-2xl border border-[#E5E3DD] bg-white p-6 shadow-subtle lg:col-span-4">
            <h2 className="font-sans text-lg font-semibold text-[#171717]">Order Summary</h2>

            <dl className="mt-5 space-y-3 border-b border-[#F0EFEA] pb-5 text-sm">
              <div className="flex justify-between text-[#52524E]">
                <dt>Subtotal</dt>
                <dd className="font-medium text-[#171717]">{formatINR(subtotal)}</dd>
              </div>
              <div className="flex justify-between text-[#52524E]">
                <dt>Estimated Delivery</dt>
                <dd className="font-medium text-[#171717]">
                  {estimatedDelivery === 0 ? 'Complimentary' : formatINR(estimatedDelivery)}
                </dd>
              </div>
              <div className="flex justify-between text-xs text-[#787772]">
                <dt>Taxes</dt>
                <dd>Inclusive of GST</dd>
              </div>
            </dl>

            <div className="mt-5 flex items-baseline justify-between">
              <span className="text-base font-semibold text-[#171717]">Total Amount</span>
              <span className="font-sans text-2xl font-semibold text-[#171717]">
                {formatINR(totalAmount)}
              </span>
            </div>

            <div className="mt-6 space-y-3">
              <Link
                to="/checkout"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#171717] px-5 py-3.5 text-sm font-medium text-[#FAFAF8] transition-colors hover:bg-[#7254D8]"
              >
                <span>Proceed to Checkout</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                to="/collections"
                className="inline-flex w-full items-center justify-center rounded-xl border border-[#E5E3DD] bg-white px-5 py-3 text-sm font-medium text-[#171717] transition-colors hover:bg-[#F3F2EF]"
              >
                Continue Shopping
              </Link>
            </div>

            <div className="mt-6 flex items-start gap-2.5 rounded-xl bg-[#F3F2EF] p-3.5 text-xs text-[#52524E]">
              <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#7254D8]" aria-hidden="true" />
              <span>
                Insured delivery across India with 30-day studio returns on unopened &amp; unworn pieces.
              </span>
            </div>
          </aside>
        </div>
      )}
    </div>
  );
};
