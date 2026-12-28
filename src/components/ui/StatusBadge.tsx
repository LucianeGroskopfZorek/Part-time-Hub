import type { ShiftStatus } from '../../types/domain'

export function StatusBadge({ status }: { status: ShiftStatus }) {
  const styles: Record<ShiftStatus, string> = {
    Aberto: 'bg-amber-50 text-amber-800',
    Confirmado: 'bg-sky-50 text-sky-800',
    'Em andamento': 'bg-indigo-50 text-indigo-800',
    Concluído: 'bg-emerald-50 text-emerald-800'
  }
  return (
    <span className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2 py-1 text-[10px] font-medium ${styles[status]}`}>
      <span className="size-1.5 rounded-full bg-current opacity-70" />
      {status}
    </span>
  )
}
