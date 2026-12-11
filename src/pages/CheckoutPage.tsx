import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Info,
  ShoppingBag,
  Truck,
} from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { useStore } from '@/context/StoreContext';
import { useToast } from '@/context/ToastContext';
import { readStorage, STORAGE_KEYS, writeStorage } from '@/services/storageService';
import { DemoOrderSummary, OrderCustomerInfo } from '@/types';
import { formatINR } from '@/utils/currency';
import { ImageWithFallback } from '@/components/common/ImageWithFallback';

interface FormErrors {
  fullName?: string;
  email?: string;
  phone?: string;
  addressLine1?: string;
  city?: string;
  state?: string;
  pinCode?: string;
}

export const CheckoutPage: React.FC = () => {
  const { user } = useAuth();
  const { detailedCart, subtotal, estimatedDelivery, clearCart } = useStore();
  const { showToast } = useToast();

  const [form, setForm] = useState<OrderCustomerInfo>({
    fullName: user?.fullName ?? '',
    email: user?.email ?? '',
    phone: user?.phone ?? '',
    addressLine1: '',
    addressLine2: '',
    city: '',
    state: '',
    pinCode: '',
    deliveryMethod: 'standard',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [completedDemoOrder, setCompletedDemoOrder] = useState<DemoOrderSummary | null>(null);

  const expressFee = form.deliveryMethod === 'express' ? 499 : estimatedDelivery;
  const finalTotal = subtotal + expressFee;

  const validate = (): boolean => {
    const next: FormErrors = {};
    if (!form.fullName.trim()) next.fullName = 'Full name is required.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email.trim())) {
      next.email = 'Enter a valid email address.';
    }
    if (!/^[+]?[\d\s-]{8,15}$/.test(form.phone.trim())) {
      next.phone = 'Enter a valid contact phone number.';
    }
    if (!form.addressLine1.trim()) next.addressLine1 = 'Street address is required.';
    if (!form.city.trim()) next.city = 'City is required.';
    if (!form.state.trim()) next.state = 'State is required.';
    if (!/^\d{6}$/.test(form.pinCode.trim())) {
      next.pinCode = 'Enter a valid 6-digit Indian PIN code.';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate() || detailedCart.length === 0) return;

    setSubmitting(true);
    window.setTimeout(() => {
      const order: DemoOrderSummary = {
        orderNumber: `VLR-DEMO-${Date.now().toString().slice(-6)}`,
        createdAt: new Date().toISOString(),
        isDemo: true,
        customer: form,
        items: detailedCart.map((i) => ({
          productId: i.productId,
          name: i.product.name,
          variant: i.variant,
          unitPrice: i.product.price,
          quantity: i.quantity,
          image: i.product.image,
        })),
        subtotal,
        shippingFee: expressFee,
        total: finalTotal,
      };

      const prevOrders = readStorage<DemoOrderSummary[]>(STORAGE_KEYS.DEMO_ORDERS, []);
      writeStorage(STORAGE_KEYS.DEMO_ORDERS, [order, ...prevOrders]);
      clearCart();
      setSubmitting(false);
      setCompletedDemoOrder(order);
      showToast('Demonstration order preview generated', order.orderNumber, 'info');
    }, 550);
  };

  if (completedDemoOrder) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6 lg:py-20">
        <div className="rounded-2xl border border-[#E5E3DD] bg-white p-6 shadow-elevated sm:p-10">
          <div className="inline-flex items-center gap-2 rounded-full bg-[#F1EDFC] px-3.5 py-1.5 text-xs font-semibold text-[#7254D8]">
            <Info className="h-4 w-4" aria-hidden="true" />
            <span>Local Demonstration Mode — No Real Payment Processed</span>
          </div>

          <div className="mt-6 flex items-center gap-3">
            <CheckCircle2 className="h-8 w-8 text-[#7254D8]" aria-hidden="true" />
            <div>
              <h1 className="font-sans text-2xl font-semibold text-[#171717] sm:text-3xl">
                Sample Order Preview Generated
              </h1>
              <p className="text-sm text-[#52524E]">
                Reference: <strong className="text-[#171717]">{completedDemoOrder.orderNumber}</strong>
              </p>
            </div>
          </div>

          <p className="mt-4 rounded-xl border border-[#E5E3DD] bg-[#FAFAF8] p-4 text-xs leading-relaxed text-[#52524E]">
            This storefront is running in <strong>demonstration mode</strong> without a live payment
            gateway. No card or UPI charge was executed and no real shipment was scheduled. This preview
            verifies cart state, address validation, and order summary creation.
          </p>

          <div className="mt-6 border-t border-[#F0EFEA] pt-5">
            <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#787772]">
              Recipient &amp; Delivery Preview
            </h2>
            <p className="mt-2 text-sm font-medium text-[#171717]">
              {completedDemoOrder.customer.fullName} · {completedDemoOrder.customer.phone}
            </p>
            <p className="mt-0.5 text-sm text-[#52524E]">
              {completedDemoOrder.customer.addressLine1}
              {completedDemoOrder.customer.addressLine2 ? `, ${completedDemoOrder.customer.addressLine2}` : ''}
              , {completedDemoOrder.customer.city}, {completedDemoOrder.customer.state} —{' '}
              {completedDemoOrder.customer.pinCode}
            </p>
          </div>

          <div className="mt-6 space-y-3 border-t border-[#F0EFEA] pt-5">
            {completedDemoOrder.items.map((item) => (
              <div key={`${item.productId}-${item.variant}`} className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-3">
                  <ImageWithFallback
                    src={item.image}
                    alt={item.name}
                    aspectClassName="h-12 w-12 rounded-lg"
                    className="object-cover"
                  />
                  <div>
                    <p className="font-medium text-[#171717]">{item.name}</p>
                    <p className="text-xs text-[#787772]">
                      {item.variant} × {item.quantity}
                    </p>
                  </div>
                </div>
                <span className="font-medium text-[#171717]">
                  {formatINR(item.unitPrice * item.quantity)}
                </span>
              </div>
            ))}
          </div>

          <div className="mt-6 flex items-baseline justify-between border-t border-[#E5E3DD] pt-4">
            <span className="text-sm font-medium text-[#52524E]">Preview Order Total</span>
            <span className="font-sans text-2xl font-semibold text-[#171717]">
              {formatINR(completedDemoOrder.total)}
            </span>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              to="/collections"
              className="inline-flex items-center gap-2 rounded-xl bg-[#171717] px-6 py-3 text-sm font-medium text-[#FAFAF8] transition-colors hover:bg-[#7254D8]"
            >
              <span>Continue Exploring</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            {user && (
              <Link
                to="/account"
                className="inline-flex items-center rounded-xl border border-[#E5E3DD] bg-white px-5 py-3 text-sm font-medium text-[#171717] hover:bg-[#F3F2EF]"
              >
                View in Demo Account
              </Link>
            )}
          </div>
        </div>
      </div>
    );
  }

  if (detailedCart.length === 0) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center sm:px-6">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#F3F2EF] text-[#787772]">
          <ShoppingBag className="h-6 w-6" aria-hidden="true" />
        </div>
        <h1 className="mt-4 font-sans text-2xl font-semibold text-[#171717]">
          Nothing to check out yet
        </h1>
        <p className="mt-2 text-sm text-[#52524E]">
          Add items to your shopping bag before proceeding to checkout.
        </p>
        <Link
          to="/collections"
          className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#171717] px-6 py-3 text-sm font-medium text-[#FAFAF8] hover:bg-[#7254D8]"
        >
          <span>Browse Collections</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <div className="mb-8 flex flex-col justify-between gap-4 border-b border-[#E5E3DD] pb-6 sm:flex-row sm:items-end">
        <div>
          <Link
            to="/cart"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#52524E] hover:text-[#171717]"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to Cart</span>
          </Link>
          <h1 className="mt-2 font-sans text-3xl font-semibold tracking-tight text-[#171717]">
            Checkout
          </h1>
        </div>
        <div className="inline-flex items-center gap-2 rounded-xl border border-[#7254D8]/25 bg-[#F1EDFC] px-3.5 py-2 text-xs font-medium text-[#171717]">
          <Info className="h-4 w-4 shrink-0 text-[#7254D8]" aria-hidden="true" />
          <span>Demonstration Checkout — No real payments or charges are processed.</span>
        </div>
      </div>

      <form onSubmit={handleSubmit} noValidate className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
        {/* Customer Shipping Details */}
        <div className="space-y-6 lg:col-span-7">
          <div className="rounded-2xl border border-[#E5E3DD] bg-white p-6 shadow-card">
            <h2 className="font-sans text-lg font-semibold text-[#171717]">Customer Information</h2>
            <p className="mt-1 text-xs text-[#787772]">
              Used strictly for generating your local demonstration order preview.
            </p>

            <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label htmlFor="chk-name" className="block text-xs font-medium text-[#171717]">
                  Full Name *
                </label>
                <input
                  id="chk-name"
                  type="text"
                  value={form.fullName}
                  onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                  placeholder="Ananya Sharma"
                  aria-invalid={Boolean(errors.fullName)}
                  className="mt-1.5 w-full rounded-xl border border-[#D8D5CD] bg-[#FAFAF8] px-3.5 py-2.5 text-sm text-[#171717] focus:border-[#7254D8] focus:bg-white focus:outline-none"
                />
                {errors.fullName && (
                  <p className="mt-1 flex items-center gap-1 text-xs text-red-600">
                    <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                    {errors.fullName}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="chk-email" className="block text-xs font-medium text-[#171717]">
                  Email Address *
                </label>
                <input
                  id="chk-email"
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="ananya@example.com"
                  aria-invalid={Boolean(errors.email)}
                  className="mt-1.5 w-full rounded-xl border border-[#D8D5CD] bg-[#FAFAF8] px-3.5 py-2.5 text-sm text-[#171717] focus:border-[#7254D8] focus:bg-white focus:outline-none"
                />
                {errors.email && <p className="mt-1 text-xs text-red-600">{errors.email}</p>}
              </div>

              <div>
                <label htmlFor="chk-phone" className="block text-xs font-medium text-[#171717]">
                  Phone Number *
                </label>
                <input
                  id="chk-phone"
                  type="tel"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  placeholder="+91 98200 11234"
                  aria-invalid={Boolean(errors.phone)}
                  className="mt-1.5 w-full rounded-xl border border-[#D8D5CD] bg-[#FAFAF8] px-3.5 py-2.5 text-sm text-[#171717] focus:border-[#7254D8] focus:bg-white focus:outline-none"
                />
                {errors.phone && <p className="mt-1 text-xs text-red-600">{errors.phone}</p>}
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="chk-addr1" className="block text-xs font-medium text-[#171717]">
                  Street Address *
                </label>
                <input
                  id="chk-addr1"
                  type="text"
                  value={form.addressLine1}
                  onChange={(e) => setForm({ ...form, addressLine1: e.target.value })}
                  placeholder="Apartment, House No., Street"
                  aria-invalid={Boolean(errors.addressLine1)}
                  className="mt-1.5 w-full rounded-xl border border-[#D8D5CD] bg-[#FAFAF8] px-3.5 py-2.5 text-sm text-[#171717] focus:border-[#7254D8] focus:bg-white focus:outline-none"
                />
                {errors.addressLine1 && (
                  <p className="mt-1 text-xs text-red-600">{errors.addressLine1}</p>
                )}
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="chk-addr2" className="block text-xs font-medium text-[#171717]">
                  Landmark / Suite (Optional)
                </label>
                <input
                  id="chk-addr2"
                  type="text"
                  value={form.addressLine2}
                  onChange={(e) => setForm({ ...form, addressLine2: e.target.value })}
                  placeholder="Near Kala Ghoda Square"
                  className="mt-1.5 w-full rounded-xl border border-[#D8D5CD] bg-[#FAFAF8] px-3.5 py-2.5 text-sm text-[#171717] focus:border-[#7254D8] focus:bg-white focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="chk-city" className="block text-xs font-medium text-[#171717]">
                  City *
                </label>
                <input
                  id="chk-city"
                  type="text"
                  value={form.city}
                  onChange={(e) => setForm({ ...form, city: e.target.value })}
                  placeholder="Mumbai"
                  aria-invalid={Boolean(errors.city)}
                  className="mt-1.5 w-full rounded-xl border border-[#D8D5CD] bg-[#FAFAF8] px-3.5 py-2.5 text-sm text-[#171717] focus:border-[#7254D8] focus:bg-white focus:outline-none"
                />
                {errors.city && <p className="mt-1 text-xs text-red-600">{errors.city}</p>}
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label htmlFor="chk-state" className="block text-xs font-medium text-[#171717]">
                    State *
                  </label>
                  <input
                    id="chk-state"
                    type="text"
                    value={form.state}
                    onChange={(e) => setForm({ ...form, state: e.target.value })}
                    placeholder="Maharashtra"
                    aria-invalid={Boolean(errors.state)}
                    className="mt-1.5 w-full rounded-xl border border-[#D8D5CD] bg-[#FAFAF8] px-3.5 py-2.5 text-sm text-[#171717] focus:border-[#7254D8] focus:bg-white focus:outline-none"
                  />
                  {errors.state && <p className="mt-1 text-xs text-red-600">{errors.state}</p>}
                </div>

                <div>
                  <label htmlFor="chk-pin" className="block text-xs font-medium text-[#171717]">
                    PIN Code *
                  </label>
                  <input
                    id="chk-pin"
                    type="text"
                    maxLength={6}
                    value={form.pinCode}
                    onChange={(e) => setForm({ ...form, pinCode: e.target.value })}
                    placeholder="400001"
                    aria-invalid={Boolean(errors.pinCode)}
                    className="mt-1.5 w-full rounded-xl border border-[#D8D5CD] bg-[#FAFAF8] px-3.5 py-2.5 text-sm text-[#171717] focus:border-[#7254D8] focus:bg-white focus:outline-none"
                  />
                  {errors.pinCode && <p className="mt-1 text-xs text-red-600">{errors.pinCode}</p>}
                </div>
              </div>
            </div>
          </div>

          {/* Delivery Option */}
          <div className="rounded-2xl border border-[#E5E3DD] bg-white p-6 shadow-card">
            <h2 className="font-sans text-lg font-semibold text-[#171717]">Delivery Preference</h2>
            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <label
                className={`flex cursor-pointer items-start justify-between rounded-xl border p-4 transition-colors ${
                  form.deliveryMethod === 'standard'
                    ? 'border-[#7254D8] bg-[#F1EDFC]/40'
                    : 'border-[#E5E3DD] bg-[#FAFAF8]'
                }`}
              >
                <div className="flex items-start gap-3">
                  <input
                    type="radio"
                    name="deliveryMethod"
                    checked={form.deliveryMethod === 'standard'}
                    onChange={() => setForm({ ...form, deliveryMethod: 'standard' })}
                    className="mt-1 accent-[#7254D8]"
                  />
                  <div>
                    <p className="text-sm font-semibold text-[#171717]">Standard Insured</p>
                    <p className="text-xs text-[#52524E]">3–5 business days</p>
                  </div>
                </div>
                <span className="text-xs font-semibold text-[#171717]">
                  {estimatedDelivery === 0 ? 'Free' : formatINR(estimatedDelivery)}
                </span>
              </label>

              <label
                className={`flex cursor-pointer items-start justify-between rounded-xl border p-4 transition-colors ${
                  form.deliveryMethod === 'express'
                    ? 'border-[#7254D8] bg-[#F1EDFC]/40'
                    : 'border-[#E5E3DD] bg-[#FAFAF8]'
                }`}
              >
                <div className="flex items-start gap-3">
                  <input
                    type="radio"
                    name="deliveryMethod"
                    checked={form.deliveryMethod === 'express'}
                    onChange={() => setForm({ ...form, deliveryMethod: 'express' })}
                    className="mt-1 accent-[#7254D8]"
                  />
                  <div>
                    <p className="text-sm font-semibold text-[#171717]">Priority Air Express</p>
                    <p className="text-xs text-[#52524E]">1–2 business days</p>
                  </div>
                </div>
                <span className="text-xs font-semibold text-[#171717]">{formatINR(499)}</span>
              </label>
            </div>
          </div>

          {/* Demo Payment Transparency Block */}
          <div className="rounded-2xl border border-[#E5E3DD] bg-[#F3F2EF] p-6">
            <div className="flex items-start gap-3">
              <Truck className="mt-0.5 h-5 w-5 shrink-0 text-[#7254D8]" aria-hidden="true" />
              <div>
                <h2 className="text-sm font-semibold text-[#171717]">
                  Payment Gateway Not Configured (Demonstration Mode)
                </h2>
                <p className="mt-1 text-xs leading-relaxed text-[#52524E]">
                  To keep user security honest, no credit card fields or simulated payment charges are
                  presented here. Submitting generates a local demonstration order summary ready for
                  Razorpay or Stripe integration in production.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Order Summary Sidebar */}
        <aside className="rounded-2xl border border-[#E5E3DD] bg-white p-6 shadow-subtle lg:col-span-5">
          <h2 className="font-sans text-lg font-semibold text-[#171717]">
            Order Summary ({detailedCart.length})
          </h2>

          <ul className="mt-4 divide-y divide-[#F0EFEA]">
            {detailedCart.map((item) => (
              <li key={`${item.productId}-${item.variant}`} className="flex items-center gap-3 py-3.5">
                <ImageWithFallback
                  src={item.product.image}
                  alt={item.product.name}
                  aspectClassName="h-14 w-14 shrink-0 rounded-lg"
                  className="object-cover"
                />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium text-[#171717]">{item.product.name}</p>
                  <p className="text-xs text-[#787772]">
                    {item.variant} · Qty {item.quantity}
                  </p>
                </div>
                <p className="text-sm font-semibold text-[#171717]">{formatINR(item.lineTotal)}</p>
              </li>
            ))}
          </ul>

          <dl className="mt-4 space-y-2.5 border-t border-[#E5E3DD] pt-4 text-sm">
            <div className="flex justify-between text-[#52524E]">
              <dt>Subtotal</dt>
              <dd className="font-medium text-[#171717]">{formatINR(subtotal)}</dd>
            </div>
            <div className="flex justify-between text-[#52524E]">
              <dt>Shipping</dt>
              <dd className="font-medium text-[#171717]">
                {expressFee === 0 ? 'Complimentary' : formatINR(expressFee)}
              </dd>
            </div>
            <div className="flex justify-between border-t border-[#F0EFEA] pt-3 text-base font-semibold text-[#171717]">
              <dt>Total (Demo Preview)</dt>
              <dd className="font-sans text-xl">{formatINR(finalTotal)}</dd>
            </div>
          </dl>

          <button
            type="submit"
            disabled={submitting}
            className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#171717] px-6 py-3.5 text-sm font-medium text-[#FAFAF8] transition-colors hover:bg-[#7254D8] disabled:opacity-60"
          >
            <span>{submitting ? 'Generating Demo Preview...' : 'Generate Demo Order Preview'}</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </aside>
      </form>
    </div>
  );
};
