import { CheckCircle2, Info, X } from 'lucide-react';

export default function Toast({ toast, onDismiss }) {
  if (!toast) return null;

  const isSuccess = toast.variant === 'success';

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-5 right-5 z-50 max-w-sm w-[calc(100vw-2.5rem)] glass-card rounded-2xl p-4 border border-sky-400/35 shadow-2xl flex items-start gap-3 animate-fade-in"
    >
      <div
        className={`mt-0.5 shrink-0 w-8 h-8 rounded-xl flex items-center justify-center ${
          isSuccess
            ? 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/30'
            : 'bg-sky-500/15 text-sky-300 border border-sky-500/30'
        }`}
      >
        {isSuccess ? <CheckCircle2 className="w-4 h-4" /> : <Info className="w-4 h-4" />}
      </div>
      <div className="flex-1 min-w-0">
        {toast.title && (
          <p className="text-sm font-semibold text-slate-100">{toast.title}</p>
        )}
        <p className="text-xs sm:text-sm text-slate-300 mt-0.5 leading-relaxed">
          {toast.message}
        </p>
      </div>
      <button
        type="button"
        onClick={onDismiss}
        aria-label="Dismiss notification"
        className="text-slate-400 hover:text-slate-100 p-1 rounded-lg transition-colors"
      >
        <X className="w-4 h-4" />
      </button>
    </div>
  );
}
