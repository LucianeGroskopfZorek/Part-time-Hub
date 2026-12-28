import {
  AlertTriangle,
  Calendar,
  Clock,
  DollarSign,
  Plus,
  RefreshCw,
  ShieldCheck,
  Star,
  User,
  Users,
  X
} from 'lucide-react'
import { StatusBadge } from '../../components/ui/StatusBadge'
import { calculateB2BShiftPricing } from '../../config/businessRules'
import { CURRENT_STORE } from '../../mocks/initialData'
import type { usePartTimeStore } from '../../hooks/usePartTimeStore'
import { formatBRL } from '../../utils/formatters'
import { NewShiftModal } from './NewShiftModal'

type Store = ReturnType<typeof usePartTimeStore>

export function EmpresaDashboard({ store }: { store: Store }) {
  const {
    storePlan, setStorePlan, setIsNewShiftOpen, workers, activeStoreShiftsCount, storeShifts,
    totalStoreHours, totalStoreSpend, complianceWarning, setComplianceWarning,
    confirmAssignWorker, allocatingShiftId, setAllocatingShiftId, handleTryAssignWorker,
    handleCheckIn, handleCheckOut, handleRateShift, isNewShiftOpen, handlePublishShift,
    newShiftForm, setNewShiftForm, modalDuration, modalWorkerTotal, modalPlatformFee,
    modalStoreTotal
  } = store
  return (
    <>
      <div className="space-y-6">
        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-700">CNPJ {CURRENT_STORE.cnpj}</span>
              <span className="text-xs font-semibold text-[#10B981] inline-flex items-center gap-1"><ShieldCheck className="w-3.5 h-3.5" /> Cobertura com Seguro Ativo</span>
            </div>
            <h1 className="text-2xl font-extrabold text-[#0F172A] mt-1">{CURRENT_STORE.name}</h1>
            <p className="text-xs text-slate-500">Painel do Contratante B2B • Cobertura rápida de turnos sem passivo trabalhista</p>
          </div>
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <div className="bg-slate-50 border border-slate-200 rounded-xl p-2 flex items-center gap-3">
              <div><span className="text-[11px] font-bold text-slate-500 uppercase block">Simular Plano da Loja</span><span className="text-xs font-bold text-[#0F172A]">{storePlan === 'ativo' ? 'Loja Ativa (Taxa 14% • R$ 149/mês)' : 'Plano Básico (Taxa 22% • Sem mensalidade)'}</span></div>
              <button onClick={() => setStorePlan((previous) => previous === 'basico' ? 'ativo' : 'basico')} aria-label="Alternar plano da loja" className={`relative inline-flex h-7 w-14 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ${storePlan === 'ativo' ? 'bg-[#10B981]' : 'bg-slate-300'}`}><span className={`pointer-events-none inline-block h-6 w-6 transform rounded-full bg-white shadow transition duration-200 ${storePlan === 'ativo' ? 'translate-x-7' : 'translate-x-0'}`} /></button>
            </div>
            <button onClick={() => setIsNewShiftOpen(true)} className="bg-[#F59E0B] hover:bg-amber-500 text-[#0F172A] font-extrabold px-5 py-3 rounded-xl shadow-sm inline-flex items-center justify-center gap-2 transition text-sm"><Plus className="w-5 h-5" /> Publicar Novo Turno</button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm"><div className="flex items-center justify-between text-slate-500 text-xs font-semibold"><span>Turnos Ativos / Publicados</span><Clock className="w-4 h-4 text-[#F59E0B]" /></div><p className="text-3xl font-extrabold text-[#0F172A] mt-2">{activeStoreShiftsCount}</p><p className="text-xs text-slate-500 mt-1">{storeShifts.filter((shift) => shift.status === 'Aberto').length} aguardando confirmação</p></div>
          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm"><div className="flex items-center justify-between text-slate-500 text-xs font-semibold"><span>Horas Contratadas (Mês)</span><Calendar className="w-4 h-4 text-[#10B981]" /></div><p className="text-3xl font-extrabold text-[#0F172A] mt-2">{totalStoreHours}h</p><p className="text-xs text-[#10B981] font-medium mt-1">Rodízio ativo entre {workers.length} parceiros MEI</p></div>
          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm"><div className="flex items-center justify-between text-slate-500 text-xs font-semibold"><span>Gasto Estimado ({storePlan === 'ativo' ? 'Taxa 14%' : 'Taxa 22%'})</span><DollarSign className="w-4 h-4 text-sky-600" /></div><p className="text-3xl font-extrabold text-[#0F172A] mt-2">{formatBRL(totalStoreSpend)}</p><p className="text-xs text-slate-500 mt-1">{storePlan === 'basico' ? `Economize ${formatBRL(totalStoreSpend * 0.065)} ativando o Plano Loja Ativa` : 'Desconto Loja Ativa (14%) aplicado em tempo real'}</p></div>
        </div>

        {complianceWarning && <div className="bg-amber-50 border-2 border-[#F59E0B] rounded-2xl p-5 shadow-md"><div className="flex flex-col md:flex-row md:items-start justify-between gap-4"><div className="flex items-start gap-3"><div className="p-2.5 rounded-xl bg-amber-100 text-amber-700 shrink-0"><AlertTriangle className="w-6 h-6" /></div><div><span className="text-xs font-extrabold uppercase tracking-wider text-amber-800">Alerta Anti-Vínculo / Compliance Trabalhista</span><h3 className="text-base font-bold text-[#0F172A] mt-0.5">{complianceWarning.blockedWorker.name} já realizou {complianceWarning.currentCount} turnos nesta semana neste mesmo CNPJ!</h3><p className="text-sm text-slate-700 mt-1">Para evitar caracterização de habitualidade e vínculo empregatício, a PART-TIME bloqueia a alocação acima de <strong>2 turnos/semana</strong> no mesmo estabelecimento.</p>{complianceWarning.suggestedWorker && <div className="mt-3 bg-white border border-amber-200 rounded-xl p-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3"><div className="text-xs"><span className="font-bold text-[#10B981] block">Rodízio Automático Sugerido:</span><span className="font-bold text-[#0F172A] text-sm">{complianceWarning.suggestedWorker.name}</span> • Nota {complianceWarning.suggestedWorker.rating} ★ • {complianceWarning.suggestedWorker.weeklyShiftsByCnpj[CURRENT_STORE.cnpj] ?? 0} turnos nesta semana neste CNPJ.</div><button onClick={() => confirmAssignWorker(complianceWarning.shiftId, complianceWarning.suggestedWorker!)} className="bg-[#10B981] hover:bg-emerald-600 text-white text-xs font-bold px-4 py-2.5 rounded-xl inline-flex items-center gap-1.5 shrink-0 transition"><RefreshCw className="w-3.5 h-3.5" /> Aplicar Rodízio Agora</button></div>}</div></div><button onClick={() => setComplianceWarning(null)} className="text-slate-500 hover:text-slate-800 self-end md:self-start" aria-label="Fechar alerta"><X className="w-5 h-5" /></button></div></div>}

        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2"><h2 className="text-lg font-extrabold text-[#0F172A]">Turnos Publicados & Gestão de Cobertura</h2><span className="text-xs text-slate-500">Dica: clique em <strong>"Alocar Parceiro (Testar Anti-Vínculo)"</strong> em um turno aberto para testar a trava de 2 turnos/semana.</span></div>
          <div className="grid grid-cols-1 gap-4">
            {storeShifts.map((shift) => {
              const { workerTotal, feeAmount, storeTotal } = calculateB2BShiftPricing(
                shift.hourlyRate,
                shift.durationHours,
                shift.vacancies,
                storePlan
              )
              return <div key={shift.id} className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm flex flex-col lg:flex-row lg:items-center justify-between gap-5">
                <div className="space-y-2 flex-1"><div className="flex flex-wrap items-center gap-2"><StatusBadge status={shift.status} /><span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-700">{shift.roleType}</span><span className="text-xs font-medium text-[#10B981] inline-flex items-center gap-1"><ShieldCheck className="w-3.5 h-3.5" /> Seguro de acidentes incluso</span></div><h3 className="text-base md:text-lg font-bold text-[#0F172A]">{shift.title}</h3><div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-600"><span className="inline-flex items-center gap-1"><Calendar className="w-3.5 h-3.5 text-slate-400" />{shift.date}, {shift.startTime} às {shift.endTime} ({shift.durationHours}h)</span><span className="inline-flex items-center gap-1"><Users className="w-3.5 h-3.5 text-slate-400" />{shift.vacancies} vaga(s)</span>{shift.assignedWorkerName && <span className="inline-flex items-center gap-1 font-semibold text-[#0F172A]"><User className="w-3.5 h-3.5 text-[#10B981]" />Parceiro: {shift.assignedWorkerName}</span>}</div>
                  {(shift.checkInTime || shift.checkOutTime) && <div className="inline-flex flex-wrap items-center gap-3 text-xs bg-slate-50 border border-slate-200 px-3 py-1.5 rounded-lg mt-1"><span className="text-slate-600">Check-in: <strong>{shift.checkInTime ?? '--:--'}</strong></span><span className="text-slate-400">•</span><span className="text-slate-600">Check-out: <strong>{shift.checkOutTime ?? '--:--'}</strong></span><span className="text-[11px] text-emerald-700 font-medium">(Conclusão de serviço autônomo)</span></div>}
                  {shift.status === 'Aberto' && allocatingShiftId === shift.id && <div className="mt-3 bg-slate-50 border border-slate-200 rounded-xl p-3 space-y-2"><p className="text-xs font-bold text-[#0F172A]">Selecione um prestador MEI para alocar (Regra: máx. 2 turnos/semana):</p><div className="flex flex-wrap gap-2">{workers.map((worker) => { const count = worker.weeklyShiftsByCnpj[shift.cnpj] ?? 0; return <button key={worker.id} onClick={() => handleTryAssignWorker(shift.id, worker.id)} className={`text-xs px-3 py-2 rounded-lg border font-medium text-left transition ${count >= 2 ? 'bg-amber-50 border-amber-300 text-amber-900 hover:bg-amber-100' : 'bg-white border-slate-200 text-slate-800 hover:border-[#10B981]'}`}><span className="font-bold block">{worker.name}</span><span className="text-[11px] opacity-80">{count}/2 turnos semana {count >= 2 ? '⚠️ Dispara alerta' : '✓ Disponível'}</span></button> })}</div></div>}
                </div>
                <div className="lg:w-80 shrink-0 bg-slate-50 rounded-xl border border-slate-200 p-4 space-y-3"><div className="space-y-1 text-xs"><div className="flex justify-between text-slate-600"><span>Repasse líquido prestador:</span><span className="font-semibold text-slate-900">{formatBRL(workerTotal)}</span></div><div className="flex justify-between text-slate-600"><span>Taxa PART-TIME ({storePlan === 'ativo' ? '14%' : '22%'}):</span><span className="font-semibold text-slate-900">{formatBRL(feeAmount)}</span></div><div className="flex justify-between text-sm font-extrabold text-[#0F172A] pt-1.5 border-t border-slate-200"><span>Total da loja:</span><span>{formatBRL(storeTotal)}</span></div></div>
                  {shift.status === 'Aberto' && <button onClick={() => setAllocatingShiftId((previous) => previous === shift.id ? null : shift.id)} className="w-full py-2 rounded-lg bg-[#0F172A] hover:bg-slate-800 text-white text-xs font-bold transition">{allocatingShiftId === shift.id ? 'Fechar lista de parceiros' : 'Alocar Parceiro (Testar Anti-Vínculo)'}</button>}
                  {shift.status === 'Confirmado' && <button onClick={() => handleCheckIn(shift.id)} className="w-full py-2 rounded-lg bg-sky-600 hover:bg-sky-700 text-white text-xs font-bold transition">Simular Check-in na Loja</button>}
                  {shift.status === 'Em andamento' && <button onClick={() => handleCheckOut(shift.id)} className="w-full py-2 rounded-lg bg-[#10B981] hover:bg-emerald-600 text-white text-xs font-bold transition">Simular Check-out & Liberar PIX</button>}
                  {shift.status === 'Concluído' && <div className="flex items-center justify-between pt-1"><span className="text-xs font-semibold text-slate-600">Avaliar parceiro:</span><div className="flex items-center gap-1">{[1, 2, 3, 4, 5].map((star) => <button key={star} onClick={() => handleRateShift(shift.id, star)} className="p-0.5 hover:scale-110 transition" aria-label={`Avaliar ${star} estrelas`}><Star className={`w-4 h-4 ${(shift.rating ?? 0) >= star ? 'fill-[#F59E0B] text-[#F59E0B]' : 'text-slate-300'}`} /></button>)}</div></div>}
                </div>
              </div>
            })}
          </div>
        </div>
      </div>
      <NewShiftModal isOpen={isNewShiftOpen} onClose={() => setIsNewShiftOpen(false)} onSubmit={handlePublishShift} storeName={CURRENT_STORE.name} storePlan={storePlan} setStorePlan={setStorePlan} form={newShiftForm} setForm={setNewShiftForm} duration={modalDuration} workerTotal={modalWorkerTotal} platformFee={modalPlatformFee} storeTotal={modalStoreTotal} />
    </>
  )
}
