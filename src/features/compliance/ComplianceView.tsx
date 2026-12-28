import { Award, HeartHandshake, LockKeyhole, RefreshCw, ShieldCheck, UsersRound } from 'lucide-react'

const rules = [
  { title: 'Ausência de exclusividade', icon: LockKeyhole, desc: 'O profissional pode atender múltiplas empresas, aceitar ou recusar qualquer turno sem punição e atuar em outras plataformas.' },
  { title: 'Rodízio de profissionais', icon: RefreshCw, desc: 'O sistema limita a 2 turnos por semana no mesmo CNPJ para reduzir a repetição contínua de alocações.' },
  { title: 'Validação de MEI', icon: Award, desc: 'O onboarding verifica o CNPJ MEI e a titularidade da chave PIX do profissional.' },
  { title: 'Substituição emergencial', icon: UsersRound, desc: 'Em caso de imprevisto, o profissional pode solicitar substituição por outra pessoa verificada da rede.' },
  { title: 'Seguro por turno', icon: ShieldCheck, desc: 'Cobertura contra acidentes pessoais durante a janela de execução do serviço, conforme as condições da apólice.' }
]

export function ComplianceContent({ onBack, compact = false }: { onBack: () => void; compact?: boolean }) {
  return (
    <div className={compact ? 'space-y-4' : 'space-y-6 rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs md:p-7'}>
      {!compact && <header className="flex flex-col justify-between gap-3 border-b border-slate-100 pb-4 sm:flex-row sm:items-end"><div><p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-emerald-700">Princípios operacionais</p><h1 className="mt-1 text-xl font-bold tracking-tight text-slate-950">Compliance e autonomia profissional</h1><p className="mt-1 text-xs text-slate-500">Regras aplicadas à operação de turnos sob demanda.</p></div><button onClick={onBack} className="whitespace-nowrap rounded-lg border border-slate-200 px-3 py-2 text-xs font-medium text-slate-700 transition hover:bg-slate-50">Voltar à operação</button></header>}
      <div className="grid grid-cols-1 gap-3 md:grid-cols-2">{rules.map((rule) => { const Icon = rule.icon; return <article key={rule.title} className="rounded-xl border border-slate-200/80 bg-white p-4"><div className="flex items-center gap-2.5"><span className="flex size-8 items-center justify-center rounded-lg bg-slate-50 text-slate-600"><Icon size={16} strokeWidth={1.75} /></span><h2 className="text-xs font-semibold text-slate-900">{rule.title}</h2></div><p className="mt-3 text-xs leading-relaxed text-slate-500">{rule.desc}</p></article>})}</div>
      <div className="flex items-start gap-3 rounded-xl border border-emerald-100 bg-emerald-50/60 p-4"><HeartHandshake size={18} strokeWidth={1.75} className="mt-0.5 shrink-0 text-emerald-700" /><p className="text-xs leading-relaxed text-emerald-900"><strong>Sobre o registro do serviço:</strong> Check-in e check-out registram a execução e a conclusão do serviço para liberação do split. Não são folha de ponto ou controle de jornada.</p></div>
    </div>
  )
}

export function ComplianceView({ onBack }: { onBack: () => void }) {
  return <ComplianceContent onBack={onBack} />
}
