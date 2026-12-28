import { AlertTriangle, CheckCircle2, Info, X } from 'lucide-react'
import type { ToastMessage } from '../../types/domain'

export function ToastBanner({ toast, onDismiss }: { toast: ToastMessage | null; onDismiss: () => void }) {
  if (!toast) return null
  return (
    <div className="fixed bottom-5 right-5 z-50 max-w-md">
      <div
        className={`flex items-start gap-3 px-4 py-3 rounded-xl shadow-xl border text-sm font-medium ${
          toast.type === 'warning'
            ? 'bg-amber-50 border-amber-300 text-amber-900'
            : toast.type === 'info'
              ? 'bg-slate-900 border-slate-700 text-white'
              : 'bg-emerald-50 border-emerald-300 text-emerald-900'
        }`}
      >
        {toast.type === 'warning' ? (
          <AlertTriangle className="w-5 h-5 shrink-0 mt-0.5 text-[#F59E0B]" strokeWidth={1.75} />
        ) : toast.type === 'info' ? (
          <Info className="w-5 h-5 shrink-0 mt-0.5 text-sky-400" strokeWidth={1.75} />
        ) : (
          <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5 text-[#10B981]" strokeWidth={1.75} />
        )}
        <span className="flex-1">{toast.message}</span>
        <button onClick={onDismiss} className="opacity-60 hover:opacity-100" aria-label="Fechar aviso">
          <X className="w-4 h-4" strokeWidth={1.75} />
        </button>
      </div>
    </div>
  )
}
