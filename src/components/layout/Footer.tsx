import React from 'react';
import { Link } from 'react-router-dom';
import { Globe, Instagram, Mail, MapPin, Phone, Twitter } from 'lucide-react';
import { VeloraLogo } from '@/components/brand/VeloraLogo';

export const Footer: React.FC = () => {
  return (
    <footer className="border-t border-[#E5E3DD] bg-[#F3F2EF] text-[#171717]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <Link to="/" className="inline-block" aria-label="VELORA Home">
              <VeloraLogo variant="horizontal" showTagline size="md" />
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#52524E]">
              Thoughtfully curated technology, architectural essentials, tailored knitwear, and everyday
              accessories designed around quiet utility and lasting form.
            </p>
            <div className="mt-6 flex items-center gap-3">
              <Link
                to="/about"
                aria-label="VELORA Journal and Studio"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#E5E3DD] bg-white text-[#52524E] transition-colors hover:border-[#7254D8] hover:text-[#7254D8]"
              >
                <Globe className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                to="/contact"
                aria-label="VELORA Instagram Studio Profile"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#E5E3DD] bg-white text-[#52524E] transition-colors hover:border-[#7254D8] hover:text-[#7254D8]"
              >
                <Instagram className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                to="/contact"
                aria-label="VELORA Social Updates"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#E5E3DD] bg-white text-[#52524E] transition-colors hover:border-[#7254D8] hover:text-[#7254D8]"
              >
                <Twitter className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          {/* Shop & Brand */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#787772]">
              Explore
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#52524E]">
              <li>
                <Link to="/collections" className="transition-colors hover:text-[#171717]">
                  All Collections
                </Link>
              </li>
              <li>
                <Link to="/new-arrivals" className="transition-colors hover:text-[#171717]">
                  New Arrivals
                </Link>
              </li>
              <li>
                <Link to="/about" className="transition-colors hover:text-[#171717]">
                  About VELORA
                </Link>
              </li>
              <li>
                <Link to="/wishlist" className="transition-colors hover:text-[#171717]">
                  Saved Wishlist
                </Link>
              </li>
            </ul>
          </div>

          {/* Support & Policies */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#787772]">
              Customer Care & Policies
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#52524E]">
              <li>
                <Link to="/support" className="transition-colors hover:text-[#171717]">
                  Customer Support
                </Link>
              </li>
              <li>
                <Link to="/shipping-policy" className="transition-colors hover:text-[#171717]">
                  Shipping Policy
                </Link>
              </li>
              <li>
                <Link to="/return-policy" className="transition-colors hover:text-[#171717]">
                  Return Policy
                </Link>
              </li>
              <li>
                <Link to="/privacy-policy" className="transition-colors hover:text-[#171717]">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/terms" className="transition-colors hover:text-[#171717]">
                  Terms and Conditions
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Information */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#787772]">
              Contact Information
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-[#52524E]">
              <li className="flex items-start gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#7254D8]" aria-hidden="true" />
                <Link to="/contact" className="transition-colors hover:text-[#171717]">
                  concierge@velora-studio.example
                </Link>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#7254D8]" aria-hidden="true" />
                <span>+91 22 4890 1200 (Mon–Sat, 10 AM – 7 PM IST)</span>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#7254D8]" aria-hidden="true" />
                <span>Studio 14, Kala Ghoda Design District, Mumbai 400001</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-[#E0DDD6] pt-6 text-xs text-[#787772] sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} VELORA. All rights reserved. Proposed brand identity showcase.</p>
          <div className="flex flex-wrap items-center gap-4">
            <span>All prices in INR (₹)</span>
            <span aria-hidden="true">·</span>
            <Link to="/contact" className="hover:text-[#171717]">
              Contact Studio
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
