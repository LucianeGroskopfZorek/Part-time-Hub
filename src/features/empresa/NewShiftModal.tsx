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

export function NewShiftModal({
  isOpen, onClose, onSubmit, storeName, storePlan, setStorePlan, form, setForm,
  duration, workerTotal, platformFee, storeTotal
}: NewShiftModalProps) {
  if (!isOpen) return null
  return (
    <div className="fixed inset-0 z-50 bg-slate-900/70 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-xl w-full shadow-2xl border border-slate-200 overflow-hidden max-h-[92vh] overflow-y-auto">
        <div className="bg-[#0F172A] text-white px-6 py-4 flex items-center justify-between">
          <div>
            <h2 className="font-extrabold text-lg">Publicar Novo Turno</h2>
            <p className="text-xs text-slate-300">{storeName} • Cobertura com seguro incluso</p>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-white" aria-label="Fechar modal"><X className="w-5 h-5" /></button>
        </div>
        <form onSubmit={onSubmit} className="p-6 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-bold text-slate-700 block mb-1">Função</label>
              <select value={form.roleType} onChange={(event) => setForm({ ...form, roleType: event.target.value })} className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#F59E0B]">
                <option value="Reposição">Reposição</option><option value="Limpeza Comercial">Limpeza Comercial</option><option value="Carga e Descarga">Carga e Descarga</option><option value="Apoio de Caixa">Apoio de Caixa</option>
              </select>
            </div>
            <div>
              <label className="text-xs font-bold text-slate-700 block mb-1">Data</label>
              <select value={form.date} onChange={(event) => setForm({ ...form, date: event.target.value })} className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#F59E0B]">
                <option value="Hoje">Hoje (Urgente)</option><option value="Amanhã">Amanhã</option><option value="Sexta-feira">Sexta-feira</option><option value="Sábado">Sábado</option>
              </select>
            </div>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <label className="text-xs font-bold text-slate-700">Início<input type="time" value={form.startTime} onChange={(event) => setForm({ ...form, startTime: event.target.value })} className="w-full mt-1 rounded-xl border border-slate-300 px-3 py-2 text-sm" /></label>
            <label className="text-xs font-bold text-slate-700">Fim<input type="time" value={form.endTime} onChange={(event) => setForm({ ...form, endTime: event.target.value })} className="w-full mt-1 rounded-xl border border-slate-300 px-3 py-2 text-sm" /></label>
            <label className="text-xs font-bold text-slate-700">Vagas<input type="number" min={1} max={10} value={form.vacancies} onChange={(event) => setForm({ ...form, vacancies: Number(event.target.value) })} className="w-full mt-1 rounded-xl border border-slate-300 px-3 py-2 text-sm" /></label>
            <label className="text-xs font-bold text-slate-700">R$/hora (Líquido)<input type="number" min={18} max={100} value={form.hourlyRate} onChange={(event) => setForm({ ...form, hourlyRate: Number(event.target.value) })} className="w-full mt-1 rounded-xl border border-slate-300 px-3 py-2 text-sm" /></label>
          </div>
          <div>
            <label className="text-xs font-bold text-slate-700 block mb-1">Observações do serviço</label>
            <textarea rows={2} placeholder="Ex.: Uso de calçado fechado, apresentação no recebimento lateral..." value={form.notes} onChange={(event) => setForm({ ...form, notes: event.target.value })} className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm" />
          </div>
          <div className="bg-slate-50 rounded-xl border border-slate-200 p-4 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-[#0F172A]">Simular Plano Loja Ativa (Taxa 14% em vez de 22%)</span>
              <button type="button" onClick={() => setStorePlan((previous) => previous === 'basico' ? 'ativo' : 'basico')} className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors ${storePlan === 'ativo' ? 'bg-[#10B981]' : 'bg-slate-300'}`}>
                <span className={`inline-block h-5 w-5 transform rounded-full bg-white shadow transition ${storePlan === 'ativo' ? 'translate-x-5' : 'translate-x-0'}`} />
              </button>
            </div>
            <div className="space-y-1 text-xs border-t border-slate-200 pt-2">
              <div className="flex justify-between text-slate-600"><span>Repasse líquido ao(s) prestador(es) ({duration}h × {form.vacancies} vaga):</span><span className="font-bold text-slate-900">{formatBRL(workerTotal)}</span></div>
              <div className="flex justify-between text-slate-600"><span>Taxa PART-TIME ({storePlan === 'ativo' ? '14% Loja Ativa' : '22% Básico'}):</span><span className="font-bold text-slate-900">{formatBRL(platformFee)}</span></div>
              <div className="flex justify-between text-[#10B981] font-semibold"><span>Seguro de acidentes pessoais por turno:</span><span>Incluso (R$ 0,00 extra)</span></div>
              <div className="flex justify-between text-base font-extrabold text-[#0F172A] pt-1 border-t border-slate-200"><span>Valor Total da Loja:</span><span>{formatBRL(storeTotal)}</span></div>
            </div>
          </div>
          <div className="flex items-center justify-end gap-3 pt-2">
            <button type="button" onClick={onClose} className="px-4 py-2.5 rounded-xl text-xs font-bold text-slate-600 hover:bg-slate-100">Cancelar</button>
            <button type="submit" className="px-6 py-2.5 rounded-xl bg-[#F59E0B] hover:bg-amber-500 text-[#0F172A] text-sm font-extrabold shadow-sm">Publicar Turno Agora</button>
          </div>
        </form>
      </div>
    </div>
  )
}
