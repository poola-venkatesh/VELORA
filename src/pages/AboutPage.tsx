import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Award, Compass, Layers, ShieldCheck } from 'lucide-react';
import { ImageWithFallback } from '@/components/common/ImageWithFallback';
import { VeloraLogo } from '@/components/brand/VeloraLogo';

export const AboutPage: React.FC = () => {
  return (
    <div>
      <section className="border-b border-[#E5E3DD] bg-[#F3F2EF] py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#7254D8]">
              About VELORA
            </p>
            <h1 className="mt-3 font-sans text-4xl font-semibold tracking-tight text-[#171717] sm:text-5xl">
              More Than Just Shopping.
            </h1>
            <p className="mt-5 text-base leading-relaxed text-[#52524E] sm:text-lg">
              At VELORA, we believe great products should make everyday experiences better. Discover
              a carefully curated collection where thoughtful design meets everyday functionality.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-2xl border border-[#E5E3DD] bg-white shadow-elevated">
              <ImageWithFallback
                src="/images/brand-story.jpg"
                alt="VELORA tactile material curation"
                aspectClassName="aspect-[4/3] w-full"
                className="object-cover"
              />
            </div>
          </div>

          <div className="space-y-6 lg:col-span-6">
            <VeloraLogo variant="horizontal" showTagline size="md" />
            <h2 className="font-sans text-2xl font-semibold tracking-tight text-[#171717] sm:text-3xl">
              Designed around permanence, quiet clarity, and daily tactile joy.
            </h2>
            <p className="text-sm leading-relaxed text-[#52524E] sm:text-base">
              Instead of overwhelming aisles of disposable goods, VELORA curates a focused catalog of
              objects across Technology, Fashion, Lifestyle, and Accessories. Every piece is selected
              for honest materials—machined aluminum, honed Roman travertine, combed merino wool, and
              full-grain leather—that age gracefully over years of daily use.
            </p>
            <p className="text-xs leading-relaxed text-[#787772]">
              Note: VELORA is presented here as a proposed original brand identity and commercial
              e-commerce experience showcase.
            </p>
            <Link
              to="/collections"
              className="inline-flex items-center gap-2 rounded-xl bg-[#171717] px-6 py-3 text-sm font-medium text-[#FAFAF8] transition-colors hover:bg-[#7254D8]"
            >
              <span>Explore Curated Collection</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              icon: Compass,
              title: 'Intentional Curation',
              copy: 'Every release earns its place through clear function, balanced proportion, and zero visual clutter.',
            },
            {
              icon: Layers,
              title: 'Honest Materials',
              copy: 'Natural fibers, solid metals, vitrified ceramics, and vegetable-tanned leathers.',
            },
            {
              icon: ShieldCheck,
              title: 'Built to Endure',
              copy: 'Backed by transparent warranty coverage and straightforward 30-day studio returns.',
            },
            {
              icon: Award,
              title: 'Service, Refined',
              copy: 'Insured pan-India dispatch and responsive concierge support from Mumbai.',
            },
          ].map((pillar) => (
            <div key={pillar.title} className="rounded-2xl border border-[#E5E3DD] bg-white p-6 shadow-card">
              <pillar.icon className="h-5 w-5 text-[#7254D8]" aria-hidden="true" />
              <h3 className="mt-4 font-sans text-base font-semibold text-[#171717]">{pillar.title}</h3>
              <p className="mt-2 text-xs leading-relaxed text-[#52524E]">{pillar.copy}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
