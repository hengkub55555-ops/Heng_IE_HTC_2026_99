import { useMemo } from 'react';
import { Download, FileText, X } from 'lucide-react';
import { Translations } from '../i18n/translations';
import { formatFileSize, KaizenAttachment } from '../types/kaizen';

interface AttachmentPreviewModalProps {
  t: Translations;
  attachment: KaizenAttachment | null;
  onClose: () => void;
}

function decodeDataUrlText(dataUrl: string): string | null {
  try {
    const commaIdx = dataUrl.indexOf(',');
    if (commaIdx < 0) return null;
    const meta = dataUrl.slice(0, commaIdx);
    const payload = dataUrl.slice(commaIdx + 1);
    if (meta.includes(';base64')) {
      const binary = atob(payload);
      const bytes = new Uint8Array(binary.length);
      for (let i = 0; i < binary.length; i++) {
        bytes[i] = binary.charCodeAt(i);
      }
      return new TextDecoder('utf-8', { fatal: false }).decode(bytes);
    }
    return decodeURIComponent(payload);
  } catch {
    return null;
  }
}

export function AttachmentPreviewModal({
  t,
  attachment,
  onClose,
}: AttachmentPreviewModalProps) {
  const lowerName = attachment?.name.toLowerCase() ?? '';
  const isImage = Boolean(
    attachment &&
      (attachment.mimeType.startsWith('image/') ||
        /\.(png|jpe?g|webp|gif|svg)$/i.test(lowerName))
  );
  const isPdf = Boolean(
    attachment &&
      (attachment.mimeType === 'application/pdf' || lowerName.endsWith('.pdf'))
  );
  const isTextLike = Boolean(
    attachment &&
      (attachment.mimeType.startsWith('text/') ||
        lowerName.endsWith('.csv') ||
        lowerName.endsWith('.txt') ||
        lowerName.endsWith('.json'))
  );

  const decodedText = useMemo(() => {
    if (!attachment || !isTextLike) return null;
    return decodeDataUrlText(attachment.dataUrl);
  }, [attachment, isTextLike]);

  if (!attachment) return null;

  return (
    <div
      className="no-print fixed inset-0 z-50 flex items-center justify-center bg-slate-900/70 backdrop-blur-xs p-4"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-2xl max-w-4xl w-full max-h-[88vh] flex flex-col shadow-2xl border border-slate-200 overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="bg-[#003b73] text-white px-5 py-3.5 flex items-center justify-between gap-3 shrink-0">
          <div className="min-w-0">
            <h3 className="font-heading font-bold text-sm sm:text-base truncate">
              {attachment.name}
            </h3>
            <p className="text-xs text-slate-300 tabular-nums mt-0.5">
              {attachment.category} · {formatFileSize(attachment.size)}
            </p>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <a
              href={attachment.dataUrl}
              download={attachment.name}
              className="whitespace-nowrap px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold flex items-center gap-1.5 transition"
            >
              <Download className="w-3.5 h-3.5" />
              <span>{t.attachments.download}</span>
            </a>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close"
              className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white transition cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-auto bg-slate-100 p-4 flex items-center justify-center min-h-[320px]">
          {isImage ? (
            <img
              src={attachment.dataUrl}
              alt={attachment.name}
              referrerPolicy="no-referrer"
              className="max-w-full max-h-[70vh] object-contain rounded-lg bg-white shadow-sm border border-slate-200"
            />
          ) : isPdf ? (
            <iframe
              src={attachment.dataUrl}
              title={attachment.name}
              className="w-full h-[70vh] rounded-lg bg-white border border-slate-200"
            />
          ) : decodedText !== null ? (
            <pre className="w-full max-h-[70vh] overflow-auto bg-white rounded-lg border border-slate-200 p-4 text-xs text-slate-800 font-mono leading-relaxed whitespace-pre-wrap">
              {decodedText.slice(0, 50000)}
            </pre>
          ) : (
            <div className="bg-white rounded-xl border border-slate-200 p-8 text-center max-w-md">
              <div className="w-12 h-12 rounded-xl bg-slate-100 text-[#003b73] flex items-center justify-center mx-auto mb-3">
                <FileText className="w-6 h-6" />
              </div>
              <p className="font-heading font-bold text-slate-900 text-base">
                {t.attachments.unsupportedTitle}
              </p>
              <p className="text-xs text-slate-500 mt-1 mb-4">
                {t.attachments.unsupportedDesc}
              </p>
              <a
                href={attachment.dataUrl}
                download={attachment.name}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#003b73] hover:bg-slate-800 text-white text-xs font-semibold transition"
              >
                <Download className="w-4 h-4" />
                <span>
                  {t.attachments.downloadFileBtn} ({attachment.name})
                </span>
              </a>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
