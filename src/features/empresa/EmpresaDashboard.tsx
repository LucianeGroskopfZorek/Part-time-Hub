import {
  AlertTriangle,
  CalendarDays,
  Plus,
  RefreshCw,
  ShieldCheck,
  Star,
  UserRound,
  UsersRound,
  X
} from 'lucide-react'
import { StatusBadge } from '../../components/ui/StatusBadge'
import { calculateB2BShiftPricing } from '../../config/businessRules'
import type { usePartTimeStore } from '../../hooks/usePartTimeStore'
import { CURRENT_STORE } from '../../mocks/initialData'
import { formatBRL } from '../../utils/formatters'
import { NewShiftModal } from './NewShiftModal'

type Store = ReturnType<typeof usePartTimeStore>
const iconProps = { size: 15, strokeWidth: 1.75 }

export function EmpresaDashboard({ store }: { store: Store }) {
  const {
    storePlan, setStorePlan, setIsNewShiftOpen, workers, activeStoreShiftsCount, storeShifts,
    totalStoreHours, totalStoreSpend, complianceWarning, setComplianceWarning,
    confirmAssignWorker, allocatingShiftId, setAllocatingShiftId, handleTryAssignWorker,
    handleCheckIn, handleCheckOut, handleRateShift, isNewShiftOpen, handlePublishShift,
    newShiftForm, setNewShiftForm, modalDuration, modalWorkerTotal, modalPlatformFee,
    modalStoreTotal
  } = store
  const openCount = storeShifts.filter((shift) => shift.status === 'Aberto').length

  return (
    <>
      <section className="space-y-6">
        <div className="flex flex-col justify-between gap-5 rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs lg:flex-row lg:items-center">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
              <h1 className="text-xl font-bold tracking-tight text-slate-950">{CURRENT_STORE.name}</h1>
              <span className="text-xs text-slate-400">CNPJ {CURRENT_STORE.cnpj}</span>
            </div>
            <p className="mt-1 text-xs text-slate-500">Operação comercial <span className="mx-1.5 text-slate-300">·</span><span className="inline-flex items-center gap-1 text-emerald-700"><ShieldCheck {...iconProps} /> Cobertura ativa</span></p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <div className="inline-flex items-center gap-3 rounded-xl border border-slate-200/80 bg-slate-50/70 px-3 py-2">
              <div>
                <span className="block text-[10px] font-semibold uppercase tracking-wide text-slate-400">Plano da loja</span>
                <span className="text-xs font-semibold text-slate-800">{storePlan === 'ativo' ? 'Loja Ativa · 14%' : 'Básico · 22%'}</span>
              </div>
              <button onClick={() => setStorePlan((previous) => previous === 'basico' ? 'ativo' : 'basico')} aria-label="Alternar plano da loja" aria-pressed={storePlan === 'ativo'} className={`relative inline-flex h-6 w-11 shrink-0 rounded-full transition-colors ${storePlan === 'ativo' ? 'bg-[#10B981]' : 'bg-slate-300'}`}>
                <span className={`absolute top-0.5 size-5 rounded-full bg-white shadow-sm transition-transform ${storePlan === 'ativo' ? 'translate-x-[22px]' : 'translate-x-0.5'}`} />
              </button>
            </div>
            <button onClick={() => setIsNewShiftOpen(true)} className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-[#F59E0B] px-4 py-2.5 text-xs font-bold text-slate-950 transition hover:bg-amber-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-500">
              <Plus {...iconProps} /> Publicar turno
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 divide-y divide-slate-200 rounded-2xl border border-slate-200/80 bg-white px-5 shadow-xs sm:grid-cols-3 sm:divide-y-0 sm:divide-x">
          <div className="py-4 sm:pr-5"><p className="text-xs font-medium text-slate-500">Turnos ativos</p><p className="mt-1 text-2xl font-semibold tracking-tight text-slate-950 tabular-nums">{activeStoreShiftsCount}</p><p className="mt-1 text-[11px] text-slate-400">{openCount} aguardando confirmação</p></div>
          <div className="py-4 sm:px-5"><p className="text-xs font-medium text-slate-500">Horas contratadas</p><p className="mt-1 text-2xl font-semibold tracking-tight text-slate-950 tabular-nums">{totalStoreHours}<span className="ml-1 text-sm font-medium text-slate-400">h</span></p><p className="mt-1 text-[11px] text-slate-400">Entre {workers.length} parceiros MEI</p></div>
          <div className="py-4 sm:pl-5"><p className="text-xs font-medium text-slate-500">Gasto estimado · taxa {storePlan === 'ativo' ? '14%' : '22%'}</p><p className="mt-1 text-2xl font-semibold tracking-tight text-slate-950 tabular-nums">{formatBRL(totalStoreSpend)}</p><p className="mt-1 text-[11px] text-slate-400">{storePlan === 'basico' ? `Economize ${formatBRL(totalStoreSpend * 0.065)} com Loja Ativa` : 'Condição Loja Ativa aplicada'}</p></div>
        </div>

        {complianceWarning && <aside className="border border-l-4 border-amber-300 border-l-[#F59E0B] bg-amber-50/80 p-4 sm:rounded-xl"><div className="flex items-start gap-3"><AlertTriangle className="mt-0.5 shrink-0 text-amber-700" {...iconProps} /><div className="min-w-0 flex-1"><p className="text-xs font-semibold text-amber-950">Limite semanal neste CNPJ</p><p className="mt-1 text-xs leading-relaxed text-amber-900">{complianceWarning.blockedWorker.name} já realizou {complianceWarning.currentCount} turnos nesta semana. Para manter a autonomia do prestador, o limite é de 2 turnos por semana no mesmo estabelecimento.</p>{complianceWarning.suggestedWorker && <div className="mt-3 flex flex-wrap items-center justify-between gap-3 rounded-lg border border-amber-200 bg-white p-3"><div><p className="text-xs font-semibold text-slate-900">Parceiro sugerido: {complianceWarning.suggestedWorker.name}</p><p className="mt-0.5 text-[11px] text-slate-500">Nota {complianceWarning.suggestedWorker.rating} <span className="mx-1">·</span>{complianceWarning.suggestedWorker.weeklyShiftsByCnpj[CURRENT_STORE.cnpj] ?? 0}/2 turnos nesta semana</p></div><button onClick={() => confirmAssignWorker(complianceWarning.shiftId, complianceWarning.suggestedWorker!)} className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg bg-emerald-700 px-3 py-2 text-xs font-semibold text-white transition hover:bg-emerald-800"><RefreshCw {...iconProps} /> Alocar {complianceWarning.suggestedWorker.name.split(' ')[0]} (rodízio)</button></div>}</div><button onClick={() => setComplianceWarning(null)} className="rounded-md p-1 text-slate-400 hover:bg-white hover:text-slate-700" aria-label="Fechar alerta"><X {...iconProps} /></button></div></aside>}

        <section className="space-y-3">
          <div className="flex flex-wrap items-end justify-between gap-2"><div><h2 className="text-base font-semibold tracking-tight text-slate-900">Turnos publicados</h2><p className="mt-1 text-xs text-slate-500">Acompanhe cobertura, valores e execução dos serviços.</p></div><span className="text-[11px] text-slate-400">Até 2 turnos por semana no mesmo CNPJ</span></div>
          <div className="divide-y divide-slate-200 overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-xs">
            {storeShifts.map((shift) => {
              const { workerTotal, feeAmount, storeTotal } = calculateB2BShiftPricing(shift.hourlyRate, shift.durationHours, shift.vacancies, storePlan)
              const isAssigning = allocatingShiftId === shift.id
              return <article key={shift.id} className="p-4 sm:p-5">
                <div className="flex flex-col gap-4 lg:flex-row lg:items-center">
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2"><StatusBadge status={shift.status} /><span className="text-[11px] text-slate-500">{shift.roleType}</span><span className="inline-flex items-center gap-1 text-[11px] text-emerald-700"><ShieldCheck size={13} strokeWidth={1.75} /> Seguro incluído</span></div>
                    <h3 className="mt-2 text-sm font-semibold text-slate-900">{shift.title}</h3>
                    <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-slate-500"><span className="inline-flex items-center gap-1.5"><CalendarDays {...iconProps} />{shift.date}, <time>{shift.startTime}–{shift.endTime}</time> <span className="numeric-data">({shift.durationHours}h)</span></span><span className="inline-flex items-center gap-1.5"><UsersRound {...iconProps} />{shift.vacancies} vaga(s)</span>{shift.assignedWorkerName && <span className="inline-flex items-center gap-1.5 text-slate-700"><UserRound {...iconProps} />{shift.assignedWorkerName}</span>}</div>
                    {(shift.checkInTime || shift.checkOutTime) && <p className="mt-2 text-[11px] text-slate-500">Check-in <time className="font-medium text-slate-700">{shift.checkInTime ?? '—'}</time><span className="mx-2 text-slate-300">·</span>Check-out <time className="font-medium text-slate-700">{shift.checkOutTime ?? '—'}</time></p>}
                  </div>
                  <div className="flex items-center justify-between gap-5 border-t border-slate-100 pt-3 lg:min-w-64 lg:justify-end lg:border-0 lg:pt-0">
                    <div className="text-left lg:text-right"><p className="text-[10px] uppercase tracking-wide text-slate-400">Total da loja</p><p className="mt-0.5 whitespace-nowrap text-lg font-semibold text-slate-950 tabular-nums">{formatBRL(storeTotal)}</p><p className="mt-0.5 whitespace-nowrap text-[10px] text-slate-500">Repasse {formatBRL(workerTotal)} <span className="mx-1 text-slate-300">·</span> taxa {formatBRL(feeAmount)}</p></div>
                    <div className="flex shrink-0 items-center gap-1.5">
                      {shift.status === 'Aberto' && <button onClick={() => setAllocatingShiftId((previous) => previous === shift.id ? null : shift.id)} className="inline-flex items-center justify-center whitespace-nowrap rounded-lg bg-slate-900 px-3 py-2 text-xs font-semibold text-white transition hover:bg-slate-700">{isAssigning ? 'Fechar' : 'Atribuir parceiro'}</button>}
                      {shift.status === 'Confirmado' && <button onClick={() => handleCheckIn(shift.id)} className="whitespace-nowrap rounded-lg bg-slate-900 px-3 py-2 text-xs font-semibold text-white transition hover:bg-slate-700">Check-in</button>}
                      {shift.status === 'Em andamento' && <button onClick={() => handleCheckOut(shift.id)} className="whitespace-nowrap rounded-lg bg-emerald-700 px-3 py-2 text-xs font-semibold text-white transition hover:bg-emerald-800">Check-out e liberar PIX</button>}
                      {shift.status === 'Concluído' && <div className="flex items-center gap-0.5" aria-label="Avaliar parceiro">{[1, 2, 3, 4, 5].map((star) => <button key={star} onClick={() => handleRateShift(shift.id, star)} className="rounded p-1 transition hover:bg-amber-50" aria-label={`Avaliar ${star} estrelas`}><Star size={15} strokeWidth={1.75} className={(shift.rating ?? 0) >= star ? 'fill-amber-400 text-amber-500' : 'text-slate-300'} /></button>)}</div>}
                    </div>
                  </div>
                </div>
                {shift.status === 'Aberto' && isAssigning && <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50/70 p-3"><p className="mb-2 text-xs font-medium text-slate-700">Selecione um parceiro disponível</p><div className="flex flex-wrap gap-2">{workers.map((worker) => { const count = worker.weeklyShiftsByCnpj[shift.cnpj] ?? 0; const blocked = count >= 2; return <button key={worker.id} onClick={() => handleTryAssignWorker(shift.id, worker.id)} className={`rounded-lg border px-3 py-2 text-left transition ${blocked ? 'border-amber-200 bg-amber-50 text-amber-900 hover:border-amber-300' : 'border-slate-200 bg-white text-slate-800 hover:border-emerald-500'}`}><span className="block text-xs font-semibold">{worker.name}</span><span className="mt-0.5 block text-[10px] text-slate-500">{count}/2 turnos na semana{blocked ? ' · limite atingido' : ' · disponível'}</span></button> })}</div></div>}
              </article>
            })}
          </div>
        </section>
      </section>
      <NewShiftModal isOpen={isNewShiftOpen} onClose={() => setIsNewShiftOpen(false)} onSubmit={handlePublishShift} storeName={CURRENT_STORE.name} storePlan={storePlan} setStorePlan={setStorePlan} form={newShiftForm} setForm={setNewShiftForm} duration={modalDuration} workerTotal={modalWorkerTotal} platformFee={modalPlatformFee} storeTotal={modalStoreTotal} />
    </>
  )
}
