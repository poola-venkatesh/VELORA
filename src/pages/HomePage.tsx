import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  CheckCircle2,
  Compass,
  Layers,
  ShieldCheck,
  Sparkles,
  Truck,
} from 'lucide-react';
import { categories, products } from '@/data/products';
import { CategoryCard } from '@/components/store/CategoryCard';
import { ProductCard } from '@/components/store/ProductCard';
import { ImageWithFallback } from '@/components/common/ImageWithFallback';
import { useToast } from '@/context/ToastContext';
import { readStorage, STORAGE_KEYS, writeStorage } from '@/services/storageService';

export const HomePage: React.FC = () => {
  const { showToast } = useToast();
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterError, setNewsletterError] = useState('');
  const [newsletterSubscribed, setNewsletterSubscribed] = useState(false);
  const [submittingNewsletter, setSubmittingNewsletter] = useState(false);

  const featuredProducts = products.filter((p) => p.featured);
  const newArrivals = products.filter((p) => p.isNewArrival).slice(0, 4);

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = newsletterEmail.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

    if (!trimmed) {
      setNewsletterError('Please enter your email address.');
      return;
    }
    if (!emailRegex.test(trimmed)) {
      setNewsletterError('Please enter a valid email address (for example, name@domain.com).');
      return;
    }

    setNewsletterError('');
    setSubmittingNewsletter(true);

    window.setTimeout(() => {
      const existing = readStorage<string[]>(STORAGE_KEYS.NEWSLETTER, []);
      if (!existing.includes(trimmed.toLowerCase())) {
        writeStorage(STORAGE_KEYS.NEWSLETTER, [...existing, trimmed.toLowerCase()]);
      }
      setSubmittingNewsletter(false);
      setNewsletterSubscribed(true);
      setNewsletterEmail('');
      showToast('Subscribed to VELORA Dispatch', 'Quiet releases and studio notes await.', 'success');
    }, 350);
  };

  return (
    <div>
      {/* A/B. Editorial Hero Section */}
      <section className="relative overflow-hidden border-b border-[#E5E3DD] bg-[#F3F2EF]">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 py-12 sm:px-6 sm:py-16 lg:grid-cols-12 lg:gap-12 lg:px-8 lg:py-20">
          <div className="lg:col-span-5">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#E5E3DD] bg-white/90 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#52524E]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#7254D8]" aria-hidden="true" />
              <span>Season 04 · Shopping, Refined.</span>
            </div>

            <h1 className="mt-6 font-sans text-4xl font-semibold tracking-tight text-[#171717] sm:text-5xl lg:text-[54px] lg:leading-[1.08]">
              Designed for the Way You Live.
            </h1>

            <p className="mt-5 max-w-lg text-base leading-relaxed text-[#52524E] sm:text-lg">
              Discover thoughtfully selected products that bring together exceptional design,
              quality and everyday functionality.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Link
                to="/collections"
                className="inline-flex items-center gap-2 rounded-xl bg-[#171717] px-6 py-3.5 text-sm font-medium text-[#FAFAF8] shadow-subtle transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#7254D8]"
              >
                <span>Explore Collection</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>

              <Link
                to="/new-arrivals"
                className="inline-flex items-center gap-2 rounded-xl border border-[#D8D5CD] bg-white px-6 py-3.5 text-sm font-medium text-[#171717] transition-all duration-200 hover:border-[#171717] hover:bg-[#FAFAF8]"
              >
                <span>Discover What&apos;s New</span>
              </Link>
            </div>

            <div className="mt-10 grid grid-cols-3 gap-4 border-t border-[#E2DFD7] pt-6 text-xs text-[#52524E]">
              <div className="flex items-center gap-2">
                <Truck className="h-4 w-4 shrink-0 text-[#7254D8]" aria-hidden="true" />
                <span>Free delivery ₹4,999+</span>
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 shrink-0 text-[#7254D8]" aria-hidden="true" />
                <span>2-Year Assurance</span>
              </div>
              <div className="flex items-center gap-2">
                <Layers className="h-4 w-4 shrink-0 text-[#7254D8]" aria-hidden="true" />
                <span>Curated Materials</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="relative overflow-hidden rounded-2xl border border-[#E5E3DD] bg-white shadow-elevated">
              <ImageWithFallback
                src="/images/hero-editorial.jpg"
                alt="VELORA architectural studio collection featuring wireless headphones, brushed steel timepiece, and ceramic pour-over vessel on travertine stone"
                loading="eager"
                aspectClassName="aspect-[16/10] w-full"
                className="object-cover"
              />
              <div className="absolute bottom-4 left-4 right-4 hidden items-center justify-between rounded-xl border border-white/60 bg-white/85 px-4 py-3 backdrop-blur-md sm:flex">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#7254D8]">
                    Featured Trio
                  </p>
                  <p className="mt-0.5 text-xs font-medium text-[#171717]">
                    Studio ANC Headphones · Chrono 38 Watch · Vessel Pour-Over
                  </p>
                </div>
                <Link
                  to="/collections"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#171717] hover:text-[#7254D8]"
                >
                  <span>Shop Objects</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* C. Category Collections */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#7254D8]">
              Curated Departments
            </p>
            <h2 className="mt-2 font-sans text-2xl font-semibold tracking-tight text-[#171717] sm:text-3xl">
              Explore by Category
            </h2>
          </div>
          <Link
            to="/collections"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#52524E] transition-colors hover:text-[#171717]"
          >
            <span>Browse all products</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((category) => (
            <CategoryCard key={category.id} category={category} />
          ))}
        </div>
      </section>

      {/* D. Featured Products */}
      <section className="border-y border-[#E5E3DD] bg-white/60 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#7254D8]">
                Signature Edit
              </p>
              <h2 className="mt-2 font-sans text-2xl font-semibold tracking-tight text-[#171717] sm:text-3xl">
                Featured Products
              </h2>
              <p className="mt-1.5 max-w-xl text-sm text-[#52524E]">
                Selected across our four collections for material integrity, acoustic precision, and daily utility.
              </p>
            </div>
            <Link
              to="/collections"
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#E5E3DD] bg-white px-4 py-2.5 text-sm font-medium text-[#171717] transition-colors hover:border-[#7254D8] hover:text-[#7254D8]"
            >
              <span>View All 12 Objects</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* E. New Arrivals */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#7254D8]">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Just Landed</span>
            </div>
            <h2 className="mt-2 font-sans text-2xl font-semibold tracking-tight text-[#171717] sm:text-3xl">
              New Arrivals
            </h2>
            <p className="mt-1.5 max-w-xl text-sm text-[#52524E]">
              Our latest additions—crafted in small studio batches and ready for immediate dispatch.
            </p>
          </div>
          <Link
            to="/new-arrivals"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#171717] transition-colors hover:text-[#7254D8]"
          >
            <span>Explore all new arrivals</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {newArrivals.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* F. Brand Story */}
      <section className="border-y border-[#E5E3DD] bg-[#F3F2EF] py-16 sm:py-24">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-14 lg:px-8">
          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-2xl border border-[#E5E3DD] bg-white shadow-elevated">
              <ImageWithFallback
                src="/images/brand-story.jpg"
                alt="VELORA tactile materials studio featuring solid oak seating, espresso wool, and travertine lighting"
                aspectClassName="aspect-[4/3] w-full"
                className="object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#7254D8]">
              <Compass className="h-3.5 w-3.5" aria-hidden="true" />
              <span>The VELORA Philosophy</span>
            </div>
            <h2 className="mt-3 font-sans text-3xl font-semibold tracking-tight text-[#171717] sm:text-4xl">
              More Than Just Shopping.
            </h2>
            <p className="mt-5 text-base leading-relaxed text-[#52524E] sm:text-lg">
              At VELORA, we believe great products should make everyday experiences better.
              Discover a carefully curated collection where thoughtful design meets everyday functionality.
            </p>

            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="rounded-xl border border-[#E5E3DD] bg-white p-4">
                <p className="text-sm font-semibold text-[#171717]">Honest Materials</p>
                <p className="mt-1 text-xs leading-relaxed text-[#52524E]">
                  Aerospace aluminum, honed travertine, RWS merino wool, and vegetable-tanned leather.
                </p>
              </div>
              <div className="rounded-xl border border-[#E5E3DD] bg-white p-4">
                <p className="text-sm font-semibold text-[#171717]">Restrained Form</p>
                <p className="mt-1 text-xs leading-relaxed text-[#52524E]">
                  Zero loud logos or visual clutter—each object sits effortlessly in calm spaces.
                </p>
              </div>
            </div>

            <div className="mt-8">
              <Link
                to="/about"
                className="inline-flex items-center gap-2 rounded-xl bg-[#171717] px-5 py-3 text-sm font-medium text-[#FAFAF8] transition-colors hover:bg-[#7254D8]"
              >
                <span>Read Our Story</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* G. Newsletter Section */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="rounded-2xl border border-[#E5E3DD] bg-white px-6 py-12 shadow-subtle sm:px-12 sm:py-16">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#7254D8]">
              VELORA Dispatch
            </p>
            <h2 className="mt-2 font-sans text-2xl font-semibold tracking-tight text-[#171717] sm:text-3xl">
              Quiet releases, thoughtfully timed.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#52524E] sm:text-base">
              Receive occasional studio notes when new seasonal editions arrive—never daily clutter.
            </p>

            {newsletterSubscribed ? (
              <div
                className="mt-7 inline-flex items-center gap-2.5 rounded-xl border border-[#7254D8]/25 bg-[#F1EDFC] px-5 py-3.5 text-sm font-medium text-[#171717]"
                role="status"
              >
                <CheckCircle2 className="h-5 w-5 text-[#7254D8]" aria-hidden="true" />
                <span>Thank you for subscribing. You&apos;re on the VELORA Dispatch list.</span>
              </div>
            ) : (
              <form onSubmit={handleNewsletterSubmit} noValidate className="mt-7">
                <div className="mx-auto flex max-w-md flex-col gap-2.5 sm:flex-row">
                  <label htmlFor="newsletter-email" className="sr-only">
                    Email address
                  </label>
                  <input
                    id="newsletter-email"
                    type="email"
                    value={newsletterEmail}
                    onChange={(e) => {
                      setNewsletterEmail(e.target.value);
                      if (newsletterError) setNewsletterError('');
                    }}
                    placeholder="you@example.com"
                    aria-invalid={Boolean(newsletterError)}
                    aria-describedby={newsletterError ? 'newsletter-error' : undefined}
                    className="flex-1 rounded-xl border border-[#D8D5CD] bg-[#FAFAF8] px-4 py-3 text-sm text-[#171717] placeholder:text-[#787772] focus:border-[#7254D8] focus:bg-white focus:outline-none"
                  />
                  <button
                    type="submit"
                    disabled={submittingNewsletter}
                    className="inline-flex items-center justify-center rounded-xl bg-[#171717] px-6 py-3 text-sm font-medium text-[#FAFAF8] transition-colors hover:bg-[#7254D8] disabled:opacity-60"
                  >
                    {submittingNewsletter ? 'Joining...' : 'Subscribe'}
                  </button>
                </div>
                {newsletterError && (
                  <p id="newsletter-error" className="mt-2.5 text-xs font-medium text-red-600" role="alert">
                    {newsletterError}
                  </p>
                )}
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};
