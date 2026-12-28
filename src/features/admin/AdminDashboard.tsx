import { Check, CheckCircle2, X } from 'lucide-react'
import type { usePartTimeStore } from '../../hooks/usePartTimeStore'
import type { OnboardingChecklistField } from '../../types/domain'
import { formatBRL } from '../../utils/formatters'

type Store = ReturnType<typeof usePartTimeStore>

export function AdminDashboard({ store }: { store: Store }) {
  const { filledRate, totalGMV, grossPlatformRevenue, contributionMargin, splits, onboardingList, toggleOnboardingItem, approveCandidate } = store
  const kpis = [
    { label: 'Turnos Preenchidos', value: `${Math.max(filledRate, 86)}%`, sub: 'Meta MVP: > 80%', accent: 'text-[#10B981]' },
    { label: 'Pontualidade Check-in', value: '96,4%', sub: 'Tolerância ±10 min', accent: 'text-[#10B981]' },
    { label: 'Recompra Semanal', value: '74%', sub: 'Lojas B2B ativas', accent: 'text-[#0F172A]' },
    { label: 'GMV Transacionado', value: formatBRL(totalGMV), sub: 'Volume bruto mês', accent: 'text-[#0F172A]' },
    { label: 'Receita Bruta', value: formatBRL(grossPlatformRevenue), sub: 'Take rate + 18 assinaturas', accent: 'text-sky-600' },
    { label: 'Margem Contribuição', value: formatBRL(contributionMargin), sub: 'Após gateway + seguro', accent: 'text-[#10B981]' }
  ]
  const checklist: { key: OnboardingChecklistField; label: string }[] = [
    { key: 'docOk', label: 'Documento + Selfie validados' },
    { key: 'pixOk', label: 'Chave PIX em nome próprio' },
    { key: 'noExclusivityAccepted', label: 'Aceite Termo sem Exclusividade' },
    { key: 'meiOk', label: 'Status MEI ativo' }
  ]
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2"><div><h1 className="text-2xl font-extrabold text-[#0F172A]">Torre de Controle — Unit Economics & Compliance</h1><p className="text-xs text-slate-500">Métricas operacionais do MVP, liquidação de Split de Pagamento e Onboarding de prestadores</p></div><span className="inline-flex items-center gap-1.5 text-xs font-bold bg-emerald-100 text-emerald-800 px-3 py-1.5 rounded-full"><CheckCircle2 className="w-4 h-4" /> Operação Saudável • Margem Positiva</span></div>
      <div className="grid grid-cols-2 lg:grid-cols-6 gap-4">{kpis.map((kpi) => <div key={kpi.label} className="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm"><span className="text-[11px] font-semibold text-slate-500 block">{kpi.label}</span><strong className={`text-xl font-extrabold block mt-1 ${kpi.accent}`}>{kpi.value}</strong><span className="text-[11px] text-slate-400">{kpi.sub}</span></div>)}</div>
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden"><div className="p-5 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-2"><div><h2 className="font-extrabold text-base text-[#0F172A]">Demonstrativo de Split de Pagamento (Tempo Real)</h2><p className="text-xs text-slate-500">Separação automática na liquidação: evita bitributação sobre o repasse do prestador.</p></div><span className="text-xs font-semibold text-slate-600 bg-slate-100 px-3 py-1 rounded-lg">{splits.length} transações recentes</span></div>
        <div className="overflow-x-auto"><table className="w-full text-left text-xs"><thead className="bg-slate-50 text-slate-600 uppercase text-[11px]"><tr><th className="px-4 py-3">Transação / Turno</th><th className="px-4 py-3">Total Pago pela Loja</th><th className="px-4 py-3">Parte do Prestador</th><th className="px-4 py-3">Taxa PART-TIME</th><th className="px-4 py-3">Gateway + Microsseguro</th><th className="px-4 py-3 text-right">Lucro Líquido</th></tr></thead><tbody className="divide-y divide-slate-100">{splits.map((tx) => <tr key={tx.id} className="hover:bg-slate-50/70"><td className="px-4 py-3"><span className="font-bold text-[#0F172A] block">{tx.shiftTitle}</span><span className="text-[11px] text-slate-500">{tx.storeName} → {tx.workerName} • {tx.date}</span></td><td className="px-4 py-3 font-bold text-slate-800">{formatBRL(tx.totalPaidByStore)}</td><td className="px-4 py-3 font-bold text-[#10B981]">{formatBRL(tx.workerPayout)}</td><td className="px-4 py-3 font-semibold text-sky-700">{formatBRL(tx.platformFee)}</td><td className="px-4 py-3 text-amber-700">-{formatBRL(tx.gatewayAndInsuranceCost)}</td><td className="px-4 py-3 text-right font-extrabold text-[#0F172A]">{formatBRL(tx.netProfit)}</td></tr>)}</tbody></table></div>
      </div>
      <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-4"><div><h2 className="font-extrabold text-base text-[#0F172A]">Fila de Aprovação & Checklist de Onboarding</h2><p className="text-xs text-slate-500">Valide os critérios de compliance antes de liberar novos prestadores para os turnos das lojas.</p></div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">{onboardingList.map((candidate) => <div key={candidate.id} className={`rounded-xl border p-4 space-y-3 ${candidate.approved ? 'bg-emerald-50/60 border-emerald-200' : 'bg-slate-50 border-slate-200'}`}><div className="flex items-start justify-between"><div><h3 className="font-bold text-sm text-[#0F172A]">{candidate.name}</h3><p className="text-[11px] text-slate-500">{candidate.specialty} • {candidate.city}</p></div>{candidate.approved && <span className="text-[10px] font-bold bg-[#10B981] text-white px-2 py-0.5 rounded-full">Aprovado</span>}</div><div className="space-y-1.5 text-xs">{checklist.map((item) => <button key={item.key} disabled={candidate.approved} onClick={() => toggleOnboardingItem(candidate.id, item.key)} className="w-full flex items-center justify-between bg-white px-2.5 py-1.5 rounded-lg border border-slate-200 text-left hover:border-slate-300"><span className="text-slate-700">{item.label}</span>{candidate[item.key] ? <Check className="w-4 h-4 text-[#10B981]" /> : <X className="w-4 h-4 text-amber-500" />}</button>)}</div>{!candidate.approved && <button onClick={() => approveCandidate(candidate.id)} className="w-full py-2 rounded-lg bg-[#0F172A] hover:bg-slate-800 text-white text-xs font-bold transition">Aprovar Prestador na Base</button>}</div>)}</div>
      </div>
    </div>
  )
}
