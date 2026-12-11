import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

export const NotFoundPage: React.FC = () => {
  return (
    <div className="mx-auto max-w-2xl px-4 py-24 text-center sm:px-6">
      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#7254D8]">404</p>
      <h1 className="mt-3 font-sans text-3xl font-semibold tracking-tight text-[#171717] sm:text-4xl">
        Page not found
      </h1>
      <p className="mt-3 text-sm text-[#52524E]">
        The page you&apos;re looking for doesn&apos;t exist or has been relocated.
      </p>
      <Link
        to="/"
        className="mt-7 inline-flex items-center gap-2 rounded-xl bg-[#171717] px-6 py-3 text-sm font-medium text-[#FAFAF8] transition-colors hover:bg-[#7254D8]"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        <span>Return to VELORA</span>
      </Link>
    </div>
  );
};
