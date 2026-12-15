import { Trash2 } from 'lucide-react';
import { Translations } from '../i18n/translations';
import { KaizenReport } from '../types/kaizen';

interface DeleteConfirmModalProps {
  t: Translations;
  target: KaizenReport | null;
  onCancel: () => void;
  onConfirm: () => void;
}

export function DeleteConfirmModal({
  t,
  target,
  onCancel,
  onConfirm,
}: DeleteConfirmModalProps) {
  if (!target) return null;

  return (
    <div className="no-print fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-xs p-4">
      <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-slate-200">
        <div className="flex items-center gap-3 text-rose-600 mb-3">
          <div className="w-10 h-10 rounded-full bg-rose-100 flex items-center justify-center shrink-0">
            <Trash2 className="w-5 h-5" />
          </div>
          <h3 className="font-heading font-bold text-lg text-slate-900">
            {t.drawer.deleteConfirmTitle}
          </h3>
        </div>
        <p className="text-sm text-slate-600 mb-5">
          {t.drawer.deleteConfirmMsg(target.projectTitle || target.line, target.process)}
        </p>
        <div className="flex justify-end gap-2.5">
          <button
            type="button"
            onClick={onCancel}
            className="px-4 py-2 text-sm font-semibold rounded-lg border border-slate-300 text-slate-700 hover:bg-slate-50 cursor-pointer"
          >
            {t.drawer.cancel}
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className="px-4 py-2 text-sm font-semibold rounded-lg bg-rose-600 text-white hover:bg-rose-700 cursor-pointer"
          >
            {t.drawer.confirmDelete}
          </button>
        </div>
      </div>
    </div>
  );
}
