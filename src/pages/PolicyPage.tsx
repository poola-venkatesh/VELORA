import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, Mail, MapPin, Phone } from 'lucide-react';
import { useToast } from '@/context/ToastContext';

export type PolicyType = 'support' | 'contact' | 'shipping' | 'returns' | 'privacy' | 'terms';

interface PolicyConfig {
  eyebrow: string;
  title: string;
  intro: string;
  sections: Array<{ heading: string; body: string }>;
}

const POLICY_CONTENT: Record<PolicyType, PolicyConfig> = {
  support: {
    eyebrow: 'Customer Care',
    title: 'Customer Support',
    intro:
      'Need guidance on sizing, compatibility, order status, or material care? Our Mumbai studio concierge team is available Monday through Saturday.',
    sections: [
      {
        heading: 'Concierge Hours & Channels',
        body: 'Reach our support team Monday–Saturday, 10:00 AM to 7:00 PM IST at concierge@velora-studio.example or +91 22 4890 1200.',
      },
      {
        heading: 'Product Warranty & Repairs',
        body: 'VELORA hardware objects include a 2-year structural and acoustic warranty against manufacturing defects. Apparel and leather goods include seam and hardware support.',
      },
      {
        heading: 'Order Tracking & Care Guides',
        body: 'Once dispatched from our Mumbai fulfillment studio, insured courier tracking details are shared via email and SMS.',
      },
    ],
  },
  contact: {
    eyebrow: 'Studio Desk',
    title: 'Contact Information',
    intro:
      'Connect with VELORA for client concierge inquiries, studio appointments, or feedback on our collection.',
    sections: [
      {
        heading: 'Flagship Studio & Showroom',
        body: 'Studio 14, Kala Ghoda Design District, Fort, Mumbai 400001, Maharashtra, India.',
      },
      {
        heading: 'Direct Channels',
        body: 'Email: concierge@velora-studio.example · Phone: +91 22 4890 1200.',
      },
    ],
  },
  shipping: {
    eyebrow: 'Policies',
    title: 'Shipping Policy',
    intro:
      'Every VELORA parcel is packed in recyclable protective trays and shipped insured across India.',
    sections: [
      {
        heading: 'Complimentary & Standard Shipping',
        body: 'Orders of ₹4,999 and above qualify for complimentary insured shipping nationwide. Orders below ₹4,999 carry a flat ₹249 standard shipping fee.',
      },
      {
        heading: 'Dispatch & Transit Windows',
        body: 'In-stock objects dispatch within 24–48 business hours. Metro deliveries arrive in 2–4 business days; other pin codes typically arrive within 4–6 business days.',
      },
      {
        heading: 'Breakage-Insured Stoneware & Lighting',
        body: 'Ceramic vessels and honed travertine lamps ship in double-walled custom molded pulp inserts with full transit replacement coverage.',
      },
    ],
  },
  returns: {
    eyebrow: 'Policies',
    title: 'Return Policy',
    intro:
      'We want every VELORA object to feel at home in your space. Unopened and unworn items may be returned within 30 days of delivery.',
    sections: [
      {
        heading: '30-Day Studio Return Window',
        body: 'Items must remain unused, unwashed, and accompanied by original packaging, dust bags, and protective sleeves.',
      },
      {
        heading: 'Size & Finish Exchanges',
        body: 'Apparel sizes and accessory straps are eligible for complimentary first-time size or colorway exchanges subject to studio inventory.',
      },
      {
        heading: 'Inspection & Refund Timing',
        body: 'Returned items undergo studio inspection within 48 hours of receipt, with original-method refunds initiated immediately upon clearance.',
      },
    ],
  },
  privacy: {
    eyebrow: 'Legal & Trust',
    title: 'Privacy Policy',
    intro:
      'VELORA respects your digital quietness. We collect only the minimum details needed to curate and fulfill orders.',
    sections: [
      {
        heading: 'Local Demonstration Storage Notice',
        body: 'In this local demonstration build, shopping bag items, wishlist selections, and demo session metadata are persisted solely inside your browser storage. No plaintext passwords are ever stored, and no personal data is transmitted to external analytics brokers.',
      },
      {
        heading: 'Zero Data Sale Commitment',
        body: 'VELORA never sells, rents, or trades customer contact information to third-party marketing networks.',
      },
    ],
  },
  terms: {
    eyebrow: 'Legal & Trust',
    title: 'Terms and Conditions',
    intro:
      'These terms govern access to the VELORA storefront experience and proposed brand showcase.',
    sections: [
      {
        heading: 'Proposed Brand & Demo Scope',
        body: 'VELORA ("Shopping, Refined.") is presented as a proposed brand identity and commercial e-commerce application demonstration. Checkout submissions generate local sample order previews without processing real payments.',
      },
      {
        heading: 'Pricing & Currency',
        body: 'All product prices are displayed in Indian Rupees (₹) inclusive of applicable GST unless specified otherwise.',
      },
      {
        heading: 'Intellectual Property',
        body: 'Custom geometric emblems, copy, and layout systems are original to the VELORA application design.',
      },
    ],
  },
};

export const PolicyPage: React.FC<{ type: PolicyType }> = ({ type }) => {
  const config = POLICY_CONTENT[type];
  const { showToast } = useToast();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim()) || !message.trim()) {
      showToast('Please complete all fields', 'Include your name, a valid email, and your message.', 'error');
      return;
    }
    setSent(true);
    showToast('Inquiry logged (Demo Mode)', 'Our studio concierge preview received your note.', 'success');
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <Link
        to="/"
        className="inline-flex items-center gap-1.5 text-xs font-medium text-[#52524E] hover:text-[#171717]"
      >
        <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
        <span>Back to Home</span>
      </Link>

      <div className="mt-6 border-b border-[#E5E3DD] pb-8">
        <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#7254D8]">
          {config.eyebrow}
        </p>
        <h1 className="mt-2 font-sans text-3xl font-semibold tracking-tight text-[#171717] sm:text-4xl">
          {config.title}
        </h1>
        <p className="mt-3 text-base leading-relaxed text-[#52524E]">{config.intro}</p>
      </div>

      <div className="mt-8 space-y-6">
        {config.sections.map((section) => (
          <section
            key={section.heading}
            className="rounded-2xl border border-[#E5E3DD] bg-white p-6 shadow-card"
          >
            <h2 className="font-sans text-lg font-semibold text-[#171717]">{section.heading}</h2>
            <p className="mt-2 text-sm leading-relaxed text-[#52524E]">{section.body}</p>
          </section>
        ))}
      </div>

      {(type === 'contact' || type === 'support') && (
        <section className="mt-10 rounded-2xl border border-[#E5E3DD] bg-white p-6 shadow-subtle sm:p-8">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
            <div className="space-y-4 md:col-span-5">
              <h2 className="font-sans text-lg font-semibold text-[#171717]">Send a Studio Note</h2>
              <p className="text-xs leading-relaxed text-[#52524E]">
                Share product questions or concierge requests. Submissions run in local preview mode.
              </p>
              <div className="space-y-2.5 pt-2 text-xs text-[#52524E]">
                <p className="flex items-center gap-2">
                  <Mail className="h-4 w-4 text-[#7254D8]" aria-hidden="true" />
                  <span>concierge@velora-studio.example</span>
                </p>
                <p className="flex items-center gap-2">
                  <Phone className="h-4 w-4 text-[#7254D8]" aria-hidden="true" />
                  <span>+91 22 4890 1200</span>
                </p>
                <p className="flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-[#7254D8]" aria-hidden="true" />
                  <span>Kala Ghoda, Mumbai 400001</span>
                </p>
              </div>
            </div>

            <div className="md:col-span-7">
              {sent ? (
                <div className="flex items-center gap-3 rounded-xl border border-[#7254D8]/25 bg-[#F1EDFC] p-4 text-sm text-[#171717]">
                  <CheckCircle2 className="h-5 w-5 text-[#7254D8]" aria-hidden="true" />
                  <span>Thank you, {name}. Your message has been recorded in demonstration mode.</span>
                </div>
              ) : (
                <form onSubmit={handleContactSubmit} className="space-y-3">
                  <input
                    type="text"
                    placeholder="Your Name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    aria-label="Your Name"
                    className="w-full rounded-xl border border-[#D8D5CD] bg-[#FAFAF8] px-3.5 py-2.5 text-sm focus:border-[#7254D8] focus:bg-white focus:outline-none"
                  />
                  <input
                    type="email"
                    placeholder="Email Address"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    aria-label="Email Address"
                    className="w-full rounded-xl border border-[#D8D5CD] bg-[#FAFAF8] px-3.5 py-2.5 text-sm focus:border-[#7254D8] focus:bg-white focus:outline-none"
                  />
                  <textarea
                    rows={3}
                    placeholder="How can our studio concierge assist?"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    aria-label="Message"
                    className="w-full rounded-xl border border-[#D8D5CD] bg-[#FAFAF8] px-3.5 py-2.5 text-sm focus:border-[#7254D8] focus:bg-white focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="rounded-xl bg-[#171717] px-5 py-2.5 text-sm font-medium text-[#FAFAF8] transition-colors hover:bg-[#7254D8]"
                  >
                    Send Note
                  </button>
                </form>
              )}
            </div>
          </div>
        </section>
      )}
    </div>
  );
};
