import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, Heart, Info, LogOut, Package, ShoppingBag, User } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { useStore } from '@/context/StoreContext';
import { readStorage, STORAGE_KEYS } from '@/services/storageService';
import { DemoOrderSummary } from '@/types';
import { formatINR } from '@/utils/currency';

export const AccountPage: React.FC = () => {
  const { user, signOut } = useAuth();
  const { wishlistProducts, itemCount } = useStore();
  const navigate = useNavigate();

  const demoOrders = readStorage<DemoOrderSummary[]>(STORAGE_KEYS.DEMO_ORDERS, []);

  if (!user) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-20 text-center sm:px-6">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#F3F2EF] text-[#787772]">
          <User className="h-6 w-6" aria-hidden="true" />
        </div>
        <h1 className="mt-4 font-sans text-2xl font-semibold text-[#171717]">Sign in to your account</h1>
        <p className="mt-2 text-sm text-[#52524E]">
          Access your saved profile details, wishlist items, and demonstration order previews.
        </p>
        <div className="mt-6 flex justify-center gap-3">
          <Link
            to="/login"
            className="rounded-xl bg-[#171717] px-6 py-3 text-sm font-medium text-[#FAFAF8] hover:bg-[#7254D8]"
          >
            Sign In
          </Link>
          <Link
            to="/signup"
            className="rounded-xl border border-[#E5E3DD] bg-white px-6 py-3 text-sm font-medium text-[#171717] hover:bg-[#F3F2EF]"
          >
            Create Account
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <div className="flex flex-col justify-between gap-4 border-b border-[#E5E3DD] pb-6 sm:flex-row sm:items-end">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F1EDFC] px-3 py-1 text-[11px] font-semibold text-[#7254D8]">
            <Info className="h-3.5 w-3.5" aria-hidden="true" />
            Local Demonstration Profile
          </span>
          <h1 className="mt-3 font-sans text-3xl font-semibold tracking-tight text-[#171717]">
            {user.fullName}
          </h1>
          <p className="mt-1 text-sm text-[#52524E]">
            {user.email} {user.phone ? `· ${user.phone}` : ''}
          </p>
        </div>

        <button
          type="button"
          onClick={async () => {
            await signOut();
            navigate('/');
          }}
          className="inline-flex items-center gap-2 self-start rounded-xl border border-[#E5E3DD] bg-white px-4 py-2.5 text-sm font-medium text-[#171717] transition-colors hover:border-red-200 hover:bg-red-50 hover:text-red-600"
        >
          <LogOut className="h-4 w-4" aria-hidden="true" />
          <span>Sign Out</span>
        </button>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2">
        <Link
          to="/wishlist"
          className="flex items-center justify-between rounded-2xl border border-[#E5E3DD] bg-white p-6 shadow-card transition-all hover:border-[#7254D8]"
        >
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#F1EDFC] text-[#7254D8]">
              <Heart className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <p className="font-sans text-base font-semibold text-[#171717]">Saved Wishlist</p>
              <p className="text-xs text-[#52524E]">{wishlistProducts.length} curated items saved</p>
            </div>
          </div>
          <ArrowRight className="h-4 w-4 text-[#787772]" aria-hidden="true" />
        </Link>

        <Link
          to="/cart"
          className="flex items-center justify-between rounded-2xl border border-[#E5E3DD] bg-white p-6 shadow-card transition-all hover:border-[#7254D8]"
        >
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#F3F2EF] text-[#171717]">
              <ShoppingBag className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <p className="font-sans text-base font-semibold text-[#171717]">Active Bag</p>
              <p className="text-xs text-[#52524E]">{itemCount} items ready for checkout</p>
            </div>
          </div>
          <ArrowRight className="h-4 w-4 text-[#787772]" aria-hidden="true" />
        </Link>
      </div>

      {/* Demo Order Previews */}
      <section className="mt-12">
        <div className="flex items-center gap-2">
          <Package className="h-5 w-5 text-[#7254D8]" aria-hidden="true" />
          <h2 className="font-sans text-xl font-semibold text-[#171717]">
            Demonstration Order Previews
          </h2>
        </div>

        {demoOrders.length === 0 ? (
          <div className="mt-4 rounded-2xl border border-[#E5E3DD] bg-white p-8 text-center">
            <p className="text-sm font-medium text-[#171717]">No sample order previews yet</p>
            <p className="mt-1 text-xs text-[#52524E]">
              Complete the demonstration checkout flow to preview an order summary here.
            </p>
          </div>
        ) : (
          <div className="mt-4 space-y-4">
            {demoOrders.map((order) => (
              <div
                key={order.orderNumber}
                className="rounded-2xl border border-[#E5E3DD] bg-white p-5 shadow-card"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#F0EFEA] pb-3">
                  <div>
                    <p className="text-sm font-semibold text-[#171717]">{order.orderNumber}</p>
                    <p className="text-xs text-[#787772]">
                      {new Date(order.createdAt).toLocaleString('en-IN')} · Demo Preview
                    </p>
                  </div>
                  <span className="font-sans text-base font-semibold text-[#171717]">
                    {formatINR(order.total)}
                  </span>
                </div>
                <p className="mt-3 text-xs text-[#52524E]">
                  {order.items.map((i) => `${i.name} (${i.quantity})`).join(', ')}
                </p>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};
