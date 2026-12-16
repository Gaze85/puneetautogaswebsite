import { X, ShieldCheck, Lock } from 'lucide-react';

export default function DocumentViewerModal({ document, onClose }) {
  if (!document) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="doc-modal-title"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-slate-200 bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="sticky top-0 z-20 flex items-start justify-between gap-4 border-b border-slate-200 bg-white px-6 py-4">
          <div>
            <div className="inline-flex items-center gap-1.5 rounded-full bg-amber-50 px-2.5 py-1 text-xs font-bold text-amber-800 ring-1 ring-amber-200">
              <Lock className="h-3.5 w-3.5" />
              <span>{document.redactionNote}</span>
            </div>
            <h3 id="doc-modal-title" className="mt-2 font-display text-xl font-bold text-slate-900">
              {document.title}
            </h3>
            <p className="text-xs font-medium text-slate-500">
              {document.authority} • Ref: <span className="font-mono font-bold text-slate-800">{document.maskedId}</span>
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close document preview"
            className="rounded-lg border border-slate-200 p-2 text-slate-500 hover:bg-slate-100 hover:text-slate-900"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Watermarked Preview */}
        <div className="p-6">
          <div className="relative overflow-hidden rounded-xl border border-slate-200 bg-slate-50">
            <img
              src={document.previewImage}
              alt={`${document.title} preview`}
              className="w-full object-contain"
            />
            {/* Diagonal Watermark Overlay */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden"
            >
              <div className="-rotate-24 select-none border-4 border-amber-600/25 px-6 py-3 text-center">
                <p className="font-display text-xl font-extrabold uppercase tracking-widest text-amber-700/30 sm:text-2xl">
                  VERIFIED • SENSITIVE DETAILS REDACTED
                </p>
                <p className="text-xs font-bold uppercase tracking-widest text-slate-700/30">
                  PUNEET AUTO GAS PVT. LTD. — PUBLIC PREVIEW
                </p>
              </div>
            </div>
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl bg-green-50 p-4 text-sm text-green-900 ring-1 ring-green-200">
            <div className="flex items-center gap-2 font-semibold">
              <ShieldCheck className="h-5 w-5 shrink-0 text-green-600" />
              <span>Original hardcopy certificates are available for physical verification at Ring Road Head Office.</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
