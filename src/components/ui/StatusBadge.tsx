import type { ShiftStatus } from '../../types/domain'

export function StatusBadge({ status }: { status: ShiftStatus }) {
  const styles: Record<ShiftStatus, string> = {
    Aberto: 'bg-amber-100 text-amber-800 border-amber-200',
    Confirmado: 'bg-sky-100 text-sky-800 border-sky-200',
    'Em andamento': 'bg-indigo-100 text-indigo-800 border-indigo-200',
    Concluído: 'bg-emerald-100 text-emerald-800 border-emerald-200'
  }
  return (
    <span className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full border ${styles[status]}`}>
      {status}
    </span>
  )
}
