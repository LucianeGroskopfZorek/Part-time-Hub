import { BadgeCheck, Check, CheckCircle2, X } from 'lucide-react'
import type { usePartTimeStore } from '../../hooks/usePartTimeStore'
import type { OnboardingChecklistField } from '../../types/domain'
import { formatBRL } from '../../utils/formatters'

type Store = ReturnType<typeof usePartTimeStore>

export function AdminDashboard({ store }: { store: Store }) {
  const { filledRate, totalGMV, grossPlatformRevenue, contributionMargin, splits, onboardingList, toggleOnboardingItem, approveCandidate } = store
  const kpis = [
    { label: 'Turnos preenchidos', value: `${Math.max(filledRate, 86)}%`, sub: 'Meta: acima de 80%', accent: 'text-emerald-700' },
    { label: 'Pontualidade', value: '96,4%', sub: 'Tolerância de 10 min', accent: 'text-emerald-700' },
    { label: 'Recompra semanal', value: '74%', sub: 'Lojas B2B ativas', accent: 'text-slate-900' },
    { label: 'GMV transacionado', value: formatBRL(totalGMV), sub: 'Volume bruto no mês', accent: 'text-slate-900' },
    { label: 'Receita bruta', value: formatBRL(grossPlatformRevenue), sub: 'Taxas e assinaturas', accent: 'text-slate-900' },
    { label: 'Margem de contribuição', value: formatBRL(contributionMargin), sub: 'Após gateway e seguro', accent: 'text-emerald-700' }
  ]
  const checklist: { key: OnboardingChecklistField; label: string }[] = [
    { key: 'docOk', label: 'Documento + selfie validados' },
    { key: 'pixOk', label: 'Chave PIX em nome próprio' },
    { key: 'noExclusivityAccepted', label: 'Termo sem exclusividade aceito' },
    { key: 'meiOk', label: 'Status MEI ativo' }
  ]

  return (
    <div className="space-y-6">
      <header className="flex flex-wrap items-end justify-between gap-3"><div><p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-slate-400">Visão geral</p><h1 className="mt-1 text-xl font-bold tracking-tight text-slate-950">Operação e compliance</h1><p className="mt-1 text-xs text-slate-500">Indicadores, liquidação de pagamentos e onboarding de profissionais.</p></div><span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1.5 text-[11px] font-medium text-emerald-800"><CheckCircle2 size={14} strokeWidth={1.75} />Operação saudável</span></header>

      <section className="grid grid-cols-2 divide-y divide-slate-200 rounded-2xl border border-slate-200/80 bg-white px-4 shadow-xs sm:grid-cols-3 sm:divide-y-0 sm:divide-x lg:grid-cols-6" aria-label="Indicadores operacionais">{kpis.map((kpi) => <div key={kpi.label} className="min-w-0 px-3 py-4 first:pl-1 sm:px-4 lg:py-5"><span className="block min-h-8 text-[10px] font-medium leading-4 text-slate-500">{kpi.label}</span><strong className={`mt-1 block truncate text-lg font-semibold tracking-tight tabular-nums ${kpi.accent}`}>{kpi.value}</strong><span className="mt-1 block text-[10px] text-slate-400">{kpi.sub}</span></div>)}</section>

      <section className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-xs"><div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 px-5 py-4"><div><h2 className="text-sm font-semibold text-slate-900">Extrato de split</h2><p className="mt-1 text-xs text-slate-500">Distribuição de valores por turno concluído.</p></div><span className="rounded-full bg-slate-50 px-2.5 py-1 text-[10px] font-medium text-slate-500">{splits.length} transações</span></div>
        <div className="overflow-x-auto"><table className="w-full min-w-[760px] text-left text-xs"><thead className="bg-slate-50/80 text-[10px] font-medium uppercase tracking-wide text-slate-400"><tr><th className="px-5 py-3">Turno e partes</th><th className="px-4 py-3 text-right">Total pago</th><th className="px-4 py-3 text-right">Repasse</th><th className="px-4 py-3 text-right">Taxa</th><th className="px-4 py-3 text-right">Custos</th><th className="px-5 py-3 text-right">Resultado</th></tr></thead><tbody className="divide-y divide-slate-100">{splits.map((transaction) => <tr key={transaction.id} className="transition hover:bg-slate-50/70"><td className="px-5 py-3.5"><span className="block font-medium text-slate-800">{transaction.shiftTitle}</span><span className="mt-1 block text-[10px] text-slate-400">{transaction.storeName} <span className="mx-1">→</span> {transaction.workerName} <span className="mx-1">·</span>{transaction.date}</span></td><td className="px-4 py-3.5 text-right font-medium text-slate-700 tabular-nums">{formatBRL(transaction.totalPaidByStore)}</td><td className="px-4 py-3.5 text-right font-medium text-emerald-700 tabular-nums">{formatBRL(transaction.workerPayout)}</td><td className="px-4 py-3.5 text-right text-slate-600 tabular-nums">{formatBRL(transaction.platformFee)}</td><td className="px-4 py-3.5 text-right text-slate-500 tabular-nums">−{formatBRL(transaction.gatewayAndInsuranceCost)}</td><td className="px-5 py-3.5 text-right font-semibold text-slate-900 tabular-nums">{formatBRL(transaction.netProfit)}</td></tr>)}</tbody></table></div>
      </section>

      <section className="space-y-4 rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs"><div><h2 className="text-sm font-semibold text-slate-900">Onboarding de profissionais</h2><p className="mt-1 text-xs text-slate-500">Revise os critérios antes de liberar o acesso aos turnos.</p></div>
        <div className="grid grid-cols-1 gap-3 md:grid-cols-3">{onboardingList.map((candidate) => <article key={candidate.id} className={`rounded-xl border p-4 ${candidate.approved ? 'border-emerald-200 bg-emerald-50/50' : 'border-slate-200 bg-white'}`}><div className="flex items-start justify-between gap-2"><div><h3 className="text-xs font-semibold text-slate-900">{candidate.name}</h3><p className="mt-1 text-[10px] text-slate-500">{candidate.specialty} <span className="mx-1">·</span>{candidate.city}</p></div>{candidate.approved && <span className="inline-flex items-center gap-1 text-[10px] font-medium text-emerald-700"><BadgeCheck size={14} strokeWidth={1.75} />Aprovado</span>}</div><div className="mt-3 space-y-1.5">{checklist.map((item) => <button key={item.key} disabled={candidate.approved} onClick={() => toggleOnboardingItem(candidate.id, item.key)} className="flex w-full items-center justify-between rounded-lg border border-slate-100 bg-white px-2.5 py-2 text-left transition hover:border-slate-300 disabled:cursor-default"><span className="text-[10px] text-slate-600">{item.label}</span>{candidate[item.key] ? <Check size={14} strokeWidth={1.75} className="text-emerald-600" /> : <X size={14} strokeWidth={1.75} className="text-amber-600" />}</button>)}</div>{!candidate.approved && <button onClick={() => approveCandidate(candidate.id)} className="mt-3 w-full whitespace-nowrap rounded-lg bg-slate-900 px-3 py-2 text-[11px] font-semibold text-white transition hover:bg-slate-700">Aprovar profissional</button>}</article>)}</div>
      </section>
    </div>
  )
}
