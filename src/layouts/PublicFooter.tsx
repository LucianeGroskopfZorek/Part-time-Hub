import { useState } from 'react'
import { Link } from 'react-router-dom'

const privacyKey = 'part-time-privacy-acknowledged'
const currentYear = new Date().getFullYear()

export function PublicFooter() {
  const [showNotice, setShowNotice] = useState(() => localStorage.getItem(privacyKey) !== 'true')
  const dismissNotice = () => {
    localStorage.setItem(privacyKey, 'true')
    setShowNotice(false)
  }

  return <>
    <footer className="bg-[#0F172A] text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-[1.4fr_1fr_1fr] lg:px-8 lg:py-16">
        <div><Link to="/" className="inline-flex items-center gap-2.5"><span className="flex size-9 items-center justify-center rounded-xl bg-[#10B981] text-sm font-extrabold text-[#0F172A]">PT</span><span className="font-bold tracking-tight">PART-TIME</span></Link><p className="mt-4 max-w-sm text-sm leading-6 text-slate-400">Conectamos negócios a profissionais independentes para cobrir turnos sob demanda, com autonomia e clareza em cada etapa.</p><p className="mt-5 text-xs text-slate-500">© {currentYear} PART-TIME. Todos os direitos reservados.</p></div>
        <div><h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-400">Conheça</h2><nav className="mt-4 flex flex-col items-start gap-3 text-sm text-slate-300"><Link className="hover:text-white" to="/">Início</Link><Link className="hover:text-white" to="/sobre">Sobre nós</Link><Link className="hover:text-white" to="/prestadores">Para prestadores</Link><Link className="hover:text-white" to="/cadastro/prestador">Criar conta de prestador</Link><Link className="hover:text-white" to="/empresas">Para empresas</Link><Link className="hover:text-white" to="/cadastro/empresa">Cadastrar meu negócio</Link><Link className="hover:text-white" to="/entrar">Entrar na plataforma</Link></nav></div>
        <div><h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-400">Uma plataforma, novas possibilidades</h2><p className="mt-4 text-sm leading-6 text-slate-300"><strong className="font-semibold text-white">Operação B2B</strong><br />Cobertura flexível de turnos para comércios e negócios locais.</p><p className="mt-4 text-sm leading-6 text-slate-300"><strong className="font-semibold text-white">Casa & Cuidados</strong><br />Vertical residencial em expansão, fase 2.</p><p className="mt-4 text-xs leading-5 text-slate-500">Seus dados são tratados com cuidado e transparência, em conformidade com a LGPD.</p></div>
      </div>
      <div className="border-t border-white/10"><div className="mx-auto flex max-w-7xl flex-wrap gap-x-6 gap-y-2 px-4 py-4 text-xs text-slate-500 sm:px-6 lg:px-8"><Link className="hover:text-slate-300" to="/sobre">Privacidade e LGPD</Link><Link className="hover:text-slate-300" to="/sobre">Cookies</Link><span>Autonomia profissional e transparência operacional.</span></div></div>
    </footer>
    {showNotice && <aside className="fixed inset-x-3 bottom-3 z-50 mx-auto flex max-w-3xl flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-xl sm:inset-x-6 sm:flex-row sm:items-center sm:justify-between sm:px-5" aria-label="Aviso de privacidade"><p className="text-xs leading-5 text-slate-600">Usamos armazenamento local para lembrar suas preferências. Ao continuar, você reconhece nosso aviso de privacidade e tratamento de dados conforme a LGPD.</p><button type="button" onClick={dismissNotice} className="shrink-0 rounded-lg bg-[#0F172A] px-4 py-2 text-xs font-semibold text-white hover:bg-slate-700">Entendi</button></aside>}
  </>
}
