import { Award, HeartHandshake, Lock, RefreshCw, ShieldCheck, Users } from 'lucide-react'

const rules = [
  { title: '1. Ausência Total de Exclusividade', icon: Lock, desc: 'O prestador é livre para atender múltiplas lojas, aceitar ou recusar qualquer turno sem punição algorítmica e atuar em outros aplicativos.' },
  { title: '2. Trava de Rodízio: Máx. 2 Turnos/Semana no Mesmo CNPJ', icon: RefreshCw, desc: 'Nosso motor de compliance impede a repetição contínua no mesmo contratante para afastar habitualidade e subordinação.' },
  { title: '3. Incentivo e Validação de MEI', icon: Award, desc: 'Onboarding com verificação de CNPJ MEI ativo, emissão simplificada e recebimento direto em chave PIX de titularidade do parceiro.' },
  { title: '4. Substituição Emergencial Permitida', icon: Users, desc: 'Caso não possa comparecer, o prestador autônomo pode acionar substituição por outro parceiro verificado da rede (ausência de pessoalidade).' },
  { title: '5. Microsseguro de Acidentes por Turno', icon: ShieldCheck, desc: 'Todo turno confirmado ativa cobertura automática contra acidentes pessoais durante a janela de execução, protegendo loja e prestador.' }
]

export function ComplianceContent({ onBack, compact = false }: { onBack: () => void; compact?: boolean }) {
  return (
    <div className={compact ? 'space-y-4' : 'bg-white rounded-2xl border border-slate-200 p-6 md:p-8 shadow-sm space-y-6'}>
      {!compact && <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-200 pb-4"><div><span className="text-xs font-bold uppercase tracking-wider text-[#10B981]">Arquitetura Jurídica & Operacional</span><h1 className="text-2xl font-extrabold text-[#0F172A] mt-0.5">Termo & Regras Anti-Vínculo Trabalhista</h1><p className="text-xs text-slate-500 mt-1">Pilares de segurança para o comércio local contratar turnos sob demanda sem gerar passivo.</p></div><button onClick={onBack} className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-xs font-bold text-[#0F172A] self-start">Voltar ao Painel</button></div>}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">{rules.map((rule) => { const Icon = rule.icon; return <div key={rule.title} className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-1.5"><div className="flex items-center gap-2 text-[#0F172A] font-bold text-sm"><Icon className="w-4 h-4 text-[#10B981]" />{rule.title}</div><p className="text-xs text-slate-600 leading-relaxed">{rule.desc}</p></div> })}</div>
      <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-4 flex items-start gap-3"><HeartHandshake className="w-5 h-5 text-[#10B981] shrink-0 mt-0.5" /><p className="text-xs text-emerald-950 leading-relaxed"><strong>Importante:</strong> O botão de Check-in / Check-out no app registra apenas a entrega e conclusão do serviço contratado para liberação do Split de pagamento — não configurando controle de jornada ou folha de ponto.</p></div>
    </div>
  )
}

export function ComplianceView({ onBack }: { onBack: () => void }) {
  return <ComplianceContent onBack={onBack} />
}
