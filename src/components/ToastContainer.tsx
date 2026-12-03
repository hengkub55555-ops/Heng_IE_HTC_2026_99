import { ToastItem } from '../types/kaizen';

interface ToastContainerProps {
  toasts: ToastItem[];
}

export function ToastContainer({ toasts }: ToastContainerProps) {
  return (
    <div className="no-print fixed bottom-5 right-5 z-50 flex flex-col gap-2 pointer-events-none">
      {toasts.map((toast) => {
        const toneClass =
          toast.type === 'success'
            ? 'bg-emerald-700 text-white border-emerald-800'
            : toast.type === 'warning'
              ? 'bg-amber-600 text-white border-amber-700'
              : 'bg-slate-800 text-white border-slate-900';

        return (
          <div
            key={toast.id}
            className={`${toneClass} px-4 py-2.5 rounded-xl shadow-lg border text-xs sm:text-sm font-semibold flex items-center gap-2 transition-all duration-300`}
          >
            <span>{toast.message}</span>
          </div>
        );
      })}
    </div>
  );
}
