import React, { useEffect, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import {
  Heart,
  Menu,
  Search,
  ShoppingBag,
  User,
  X,
} from 'lucide-react';
import { VeloraLogo } from '@/components/brand/VeloraLogo';
import { useAuth } from '@/context/AuthContext';
import { useStore } from '@/context/StoreContext';

const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'Collections', to: '/collections' },
  { label: 'New Arrivals', to: '/new-arrivals' },
  { label: 'About', to: '/about' },
];

export const Navbar: React.FC = () => {
  const { itemCount, wishlist, setCartDrawerOpen, setSearchOpen } = useStore();
  const { user, signOut } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [accountMenuOpen, setAccountMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    setMobileMenuOpen(false);
    setAccountMenuOpen(false);
  }, [location.pathname, location.search]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-200 ${
        scrolled
          ? 'border-b border-[#E5E3DD] bg-[#FAFAF8]/92 shadow-[0_1px_12px_rgba(23,23,23,0.04)] backdrop-blur-md'
          : 'border-b border-[#E5E3DD]/70 bg-[#FAFAF8]/85 backdrop-blur-md'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Mobile menu button + Brand Logo */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-[#171717] transition-colors hover:bg-[#F3F2EF] md:hidden"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>

          <Link
            to="/"
            className="inline-flex items-center rounded-lg py-1 focus-visible:outline-none"
            aria-label="VELORA Home"
          >
            <VeloraLogo variant="horizontal" size="md" />
          </Link>
        </div>

        {/* Center Desktop Navigation */}
        <nav className="hidden items-center gap-8 md:flex" aria-label="Primary navigation">
          {navLinks.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `relative py-1 text-sm font-medium transition-colors ${
                  isActive
                    ? 'text-[#171717] after:absolute after:bottom-0 after:left-0 after:h-[1.5px] after:w-full after:bg-[#7254D8]'
                    : 'text-[#52524E] hover:text-[#171717]'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* Right Utility Actions */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            onClick={() => setSearchOpen(true)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full text-[#171717] transition-colors hover:bg-[#F3F2EF]"
            aria-label="Search products"
            title="Search (⌘K / Ctrl+K)"
          >
            <Search className="h-[18px] w-[18px]" aria-hidden="true" />
          </button>

          <Link
            to="/wishlist"
            className="relative inline-flex h-9 w-9 items-center justify-center rounded-full text-[#171717] transition-colors hover:bg-[#F3F2EF]"
            aria-label={`Wishlist (${wishlist.length} items)`}
          >
            <Heart className="h-[18px] w-[18px]" aria-hidden="true" />
            {wishlist.length > 0 && (
              <span className="absolute right-0.5 top-0.5 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[#171717] px-1 text-[10px] font-semibold text-[#FAFAF8]">
                {wishlist.length}
              </span>
            )}
          </Link>

          {/* Account Menu */}
          <div className="relative">
            <button
              type="button"
              onClick={() => {
                if (!user) {
                  navigate('/login');
                } else {
                  setAccountMenuOpen((prev) => !prev);
                }
              }}
              className="inline-flex h-9 items-center gap-1.5 rounded-full px-2 text-[#171717] transition-colors hover:bg-[#F3F2EF]"
              aria-label={user ? `Account menu for ${user.fullName}` : 'Sign in to account'}
              aria-expanded={user ? accountMenuOpen : undefined}
            >
              <User className="h-[18px] w-[18px]" aria-hidden="true" />
              {user && (
                <span className="hidden max-w-[90px] truncate text-xs font-medium text-[#52524E] lg:inline">
                  {user.fullName.split(' ')[0]}
                </span>
              )}
            </button>

            {user && accountMenuOpen && (
              <div
                className="absolute right-0 mt-2 w-56 rounded-xl border border-[#E5E3DD] bg-white p-1.5 shadow-elevated animate-fade-in"
                role="menu"
              >
                <div className="border-b border-[#F0EFEA] px-3 py-2">
                  <p className="truncate text-sm font-semibold text-[#171717]">{user.fullName}</p>
                  <p className="truncate text-xs text-[#787772]">{user.email}</p>
                  <span className="mt-1 inline-block rounded-full bg-[#F1EDFC] px-2 py-0.5 text-[10px] font-medium text-[#7254D8]">
                    Local Demo Mode
                  </span>
                </div>
                <Link
                  to="/account"
                  className="mt-1 block rounded-lg px-3 py-2 text-sm text-[#171717] transition-colors hover:bg-[#F3F2EF]"
                  role="menuitem"
                >
                  Account Overview
                </Link>
                <Link
                  to="/wishlist"
                  className="block rounded-lg px-3 py-2 text-sm text-[#171717] transition-colors hover:bg-[#F3F2EF]"
                  role="menuitem"
                >
                  Saved Wishlist ({wishlist.length})
                </Link>
                <Link
                  to="/cart"
                  className="block rounded-lg px-3 py-2 text-sm text-[#171717] transition-colors hover:bg-[#F3F2EF]"
                  role="menuitem"
                >
                  Shopping Cart ({itemCount})
                </Link>
                <button
                  type="button"
                  onClick={async () => {
                    await signOut();
                    setAccountMenuOpen(false);
                    navigate('/');
                  }}
                  className="mt-1 w-full rounded-lg border-t border-[#F0EFEA] px-3 py-2 text-left text-sm text-red-600 transition-colors hover:bg-red-50"
                  role="menuitem"
                >
                  Sign Out
                </button>
              </div>
            )}
          </div>

          {/* Cart Button with live item counter */}
          <button
            type="button"
            onClick={() => setCartDrawerOpen(true)}
            className="relative inline-flex h-9 items-center gap-1.5 rounded-full bg-[#171717] px-3 text-xs font-medium text-[#FAFAF8] transition-colors hover:bg-[#7254D8]"
            aria-label={`Shopping cart with ${itemCount} items`}
          >
            <ShoppingBag className="h-4 w-4" aria-hidden="true" />
            <span className="hidden sm:inline">Bag</span>
            <span
              data-testid="cart-badge"
              className="inline-flex h-4 min-w-[18px] items-center justify-center rounded-full bg-white/20 px-1 text-[11px] font-semibold text-white"
            >
              {itemCount}
            </span>
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="border-t border-[#E5E3DD] bg-[#FAFAF8] px-4 py-4 md:hidden animate-fade-in">
          <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
            {navLinks.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `rounded-xl px-3 py-2.5 text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-[#F1EDFC] text-[#7254D8]'
                      : 'text-[#171717] hover:bg-[#F3F2EF]'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
            <div className="my-2 border-t border-[#E5E3DD]" />
            <Link
              to="/wishlist"
              className="rounded-xl px-3 py-2.5 text-sm font-medium text-[#171717] hover:bg-[#F3F2EF]"
            >
              Wishlist ({wishlist.length})
            </Link>
            <Link
              to="/cart"
              className="rounded-xl px-3 py-2.5 text-sm font-medium text-[#171717] hover:bg-[#F3F2EF]"
            >
              Shopping Cart ({itemCount})
            </Link>
            {user ? (
              <Link
                to="/account"
                className="rounded-xl px-3 py-2.5 text-sm font-medium text-[#171717] hover:bg-[#F3F2EF]"
              >
                Account ({user.fullName})
              </Link>
            ) : (
              <div className="mt-2 grid grid-cols-2 gap-2">
                <Link
                  to="/login"
                  className="rounded-xl border border-[#E5E3DD] bg-white px-3 py-2.5 text-center text-sm font-medium text-[#171717]"
                >
                  Sign In
                </Link>
                <Link
                  to="/signup"
                  className="rounded-xl bg-[#171717] px-3 py-2.5 text-center text-sm font-medium text-[#FAFAF8]"
                >
                  Create Account
                </Link>
              </div>
            )}
          </nav>
        </div>
      )}
    </header>
  );
};
