import React from 'react';

export const SkeletonCard: React.FC = () => {
  return (
    <div
      className="flex flex-col overflow-hidden rounded-2xl border border-[#E5E3DD] bg-white p-3"
      aria-hidden="true"
    >
      <div className="aspect-square w-full animate-pulse rounded-xl bg-[#EAE8E3]" />
      <div className="mt-4 space-y-2.5 px-1 pb-2">
        <div className="h-3 w-20 animate-pulse rounded bg-[#EAE8E3]" />
        <div className="h-4 w-3/4 animate-pulse rounded bg-[#EAE8E3]" />
        <div className="h-3 w-1/2 animate-pulse rounded bg-[#EAE8E3]" />
        <div className="flex items-center justify-between pt-2">
          <div className="h-4 w-20 animate-pulse rounded bg-[#EAE8E3]" />
          <div className="h-8 w-24 animate-pulse rounded-lg bg-[#EAE8E3]" />
        </div>
      </div>
    </div>
  );
};
