import React from 'react';
import { AlertCircle, CheckCircle2, Info, X } from 'lucide-react';
import { useToast } from '@/context/ToastContext';
import { ToastVariant } from '@/types';

const iconMap: Record<ToastVariant, React.ReactNode> = {
  success: <CheckCircle2 className="h-4 w-4 text-[#7254D8] shrink-0" aria-hidden="true" />,
  info: <Info className="h-4 w-4 text-[#52524E] shrink-0" aria-hidden="true" />,
  error: <AlertCircle className="h-4 w-4 text-red-600 shrink-0" aria-hidden="true" />,
};

export const Notifications: React.FC = () => {
  const { toasts, dismissToast } = useToast();

  if (toasts.length === 0) return null;

  return (
    <div
      className="pointer-events-none fixed bottom-5 right-5 z-50 flex w-full max-w-sm flex-col gap-2.5 px-4 sm:px-0"
      aria-live="polite"
      aria-atomic="false"
    >
      {toasts.map((toast) => (
        <div
          key={toast.id}
          role="status"
          className="pointer-events-auto animate-slide-up flex items-start gap-3 rounded-xl border border-[#E5E3DD] bg-white/95 px-4 py-3.5 shadow-elevated backdrop-blur-md"
        >
          <div className="mt-0.5">{iconMap[toast.variant]}</div>
          <div className="min-w-0 flex-1">
            <p className="text-sm font-semibold text-[#171717]">{toast.title}</p>
            {toast.description && (
              <p className="mt-0.5 truncate text-xs text-[#52524E]">{toast.description}</p>
            )}
          </div>
          <button
            type="button"
            onClick={() => dismissToast(toast.id)}
            className="rounded-md p-1 text-[#787772] transition-colors hover:bg-[#F3F2EF] hover:text-[#171717]"
            aria-label="Dismiss notification"
          >
            <X className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      ))}
    </div>
  );
};
