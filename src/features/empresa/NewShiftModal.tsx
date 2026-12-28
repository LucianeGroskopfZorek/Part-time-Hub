import { X } from 'lucide-react'
import type { FormEvent } from 'react'
import type { NewShiftForm, StorePlan } from '../../types/domain'
import { formatBRL } from '../../utils/formatters'

interface NewShiftModalProps {
  isOpen: boolean
  onClose: () => void
  onSubmit: (event: FormEvent<HTMLFormElement>) => void
  storeName: string
  storePlan: StorePlan
  setStorePlan: (updater: (previous: StorePlan) => StorePlan) => void
  form: NewShiftForm
  setForm: (form: NewShiftForm) => void
  duration: number
  workerTotal: number
  platformFee: number
  storeTotal: number
}

const fieldClass = 'mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-xs text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-slate-400 focus:ring-2 focus:ring-slate-900/10'

export function NewShiftModal({
  isOpen, onClose, onSubmit, storeName, storePlan, setStorePlan, form, setForm,
  duration, workerTotal, platformFee, storeTotal
}: NewShiftModalProps) {
  if (!isOpen) return null
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4 backdrop-blur-[2px]">
      <div className="max-h-[92vh] w-full max-w-xl overflow-y-auto rounded-2xl border border-slate-200/80 bg-white shadow-2xl">
        <header className="flex items-center justify-between border-b border-slate-100 px-5 py-4 sm:px-6"><div><h2 className="text-base font-semibold text-slate-950">Publicar turno</h2><p className="mt-1 text-xs text-slate-500">{storeName} <span className="mx-1 text-slate-300">·</span> Seguro por turno incluído</p></div><button onClick={onClose} className="rounded-lg p-2 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700" aria-label="Fechar modal"><X size={17} strokeWidth={1.75} /></button></header>
        <form onSubmit={onSubmit} className="space-y-5 p-5 sm:p-6">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2"><label className="text-xs font-medium text-slate-600">Função<select value={form.roleType} onChange={(event) => setForm({ ...form, roleType: event.target.value })} className={fieldClass}><option value="Reposição">Reposição</option><option value="Limpeza Comercial">Limpeza Comercial</option><option value="Carga e Descarga">Carga e Descarga</option><option value="Apoio de Caixa">Apoio de Caixa</option></select></label><label className="text-xs font-medium text-slate-600">Data<select value={form.date} onChange={(event) => setForm({ ...form, date: event.target.value })} className={fieldClass}><option value="Hoje">Hoje</option><option value="Amanhã">Amanhã</option><option value="Sexta-feira">Sexta-feira</option><option value="Sábado">Sábado</option></select></label></div>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4"><label className="text-xs font-medium text-slate-600">Início<input type="time" value={form.startTime} onChange={(event) => setForm({ ...form, startTime: event.target.value })} className={`${fieldClass} tabular-nums`} /></label><label className="text-xs font-medium text-slate-600">Fim<input type="time" value={form.endTime} onChange={(event) => setForm({ ...form, endTime: event.target.value })} className={`${fieldClass} tabular-nums`} /></label><label className="text-xs font-medium text-slate-600">Vagas<input type="number" min={1} max={10} value={form.vacancies} onChange={(event) => setForm({ ...form, vacancies: Number(event.target.value) })} className={fieldClass} /></label><label className="text-xs font-medium text-slate-600">Valor por hora<input type="number" min={18} max={100} value={form.hourlyRate} onChange={(event) => setForm({ ...form, hourlyRate: Number(event.target.value) })} className={fieldClass} /></label></div>
          <label className="block text-xs font-medium text-slate-600">Observações<textarea rows={2} placeholder="Orientações importantes para a execução do serviço" value={form.notes} onChange={(event) => setForm({ ...form, notes: event.target.value })} className={`${fieldClass} resize-y`} /></label>
          <section className="rounded-xl border border-slate-200/80 bg-slate-50/70 p-4"><div className="flex items-center justify-between gap-3"><div><p className="text-xs font-semibold text-slate-800">Plano da loja</p><p className="mt-0.5 text-[10px] text-slate-500">{storePlan === 'ativo' ? 'Loja Ativa · taxa de 14%' : 'Básico · taxa de 22%'}</p></div><button type="button" onClick={() => setStorePlan((previous) => previous === 'basico' ? 'ativo' : 'basico')} aria-label="Alternar plano da loja" aria-pressed={storePlan === 'ativo'} className={`relative inline-flex h-6 w-11 shrink-0 rounded-full transition-colors ${storePlan === 'ativo' ? 'bg-emerald-600' : 'bg-slate-300'}`}><span className={`absolute top-0.5 size-5 rounded-full bg-white shadow-sm transition-transform ${storePlan === 'ativo' ? 'translate-x-[22px]' : 'translate-x-0.5'}`} /></button></div>
            <div className="mt-4 space-y-2 border-t border-slate-200 pt-3 text-xs"><div className="flex justify-between gap-4 text-slate-500"><span>Repasse · {duration}h × {form.vacancies} vaga(s)</span><span className="whitespace-nowrap font-medium text-slate-800 tabular-nums">{formatBRL(workerTotal)}</span></div><div className="flex justify-between gap-4 text-slate-500"><span>Taxa PART-TIME</span><span className="whitespace-nowrap font-medium text-slate-800 tabular-nums">{formatBRL(platformFee)}</span></div><div className="flex justify-between gap-4 text-slate-500"><span>Seguro de acidentes</span><span className="whitespace-nowrap font-medium text-emerald-700">Incluído</span></div><div className="flex justify-between gap-4 border-t border-slate-200 pt-2 font-semibold text-slate-900"><span>Total estimado</span><span className="whitespace-nowrap tabular-nums">{formatBRL(storeTotal)}</span></div></div>
          </section>
          <footer className="flex flex-wrap justify-end gap-2 border-t border-slate-100 pt-4"><button type="button" onClick={onClose} className="whitespace-nowrap rounded-lg px-4 py-2.5 text-xs font-medium text-slate-600 transition hover:bg-slate-100">Cancelar</button><button type="submit" className="whitespace-nowrap rounded-lg bg-[#F59E0B] px-4 py-2.5 text-xs font-semibold text-slate-950 transition hover:bg-amber-400">Publicar turno</button></footer>
        </form>
      </div>
    </div>
  )
}
