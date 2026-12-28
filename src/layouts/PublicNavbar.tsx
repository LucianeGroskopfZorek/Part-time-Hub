import { useState } from 'react'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { Link, NavLink } from 'react-router-dom'

const links = [
  { to: '/sobre', label: 'Sobre nós' },
  { to: '/prestadores', label: 'Para Prestadores' },
  { to: '/empresas', label: 'Para seu negócio' }
]

function NavigationLinks({ onNavigate }: { onNavigate?: () => void }) {
  return <>
    {links.map(({ to, label }) => <NavLink key={to} to={to} onClick={onNavigate} className={({ isActive }) => `rounded-lg px-3 py-2 text-sm font-medium transition ${isActive ? 'bg-slate-100 text-slate-950' : 'text-slate-600 hover:bg-slate-50 hover:text-slate-950'}`}>{label}</NavLink>)}
  </>
}

export function PublicNavbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  return <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/95 backdrop-blur-xs">
    <div className="mx-auto flex h-[68px] max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
      <Link to="/" aria-label="PART-TIME início" className="inline-flex items-center gap-2.5">
        <span className="flex size-9 items-center justify-center rounded-xl bg-[#10B981] text-sm font-extrabold tracking-tight text-[#0F172A]">PT</span>
        <span className="text-[15px] font-bold tracking-[-0.04em] text-[#0F172A]">PART-TIME</span>
      </Link>
      <nav className="hidden items-center gap-1 md:flex" aria-label="Navegação pública"><NavigationLinks /></nav>
      <div className="hidden items-center gap-2 md:flex"><Link to="/entrar" className="inline-flex items-center gap-2 rounded-xl bg-[#0F172A] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-slate-700">Entrar<ArrowUpRight size={15} /></Link></div>
      <button type="button" className="inline-flex size-10 items-center justify-center rounded-xl border border-slate-200 text-slate-700 md:hidden" aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'} aria-expanded={menuOpen} onClick={() => setMenuOpen((open) => !open)}>{menuOpen ? <X size={20} /> : <Menu size={20} />}</button>
    </div>
    {menuOpen && <nav className="border-t border-slate-100 bg-white px-4 py-3 md:hidden" aria-label="Menu móvel"><div className="mx-auto flex max-w-7xl flex-col gap-1"><NavigationLinks onNavigate={() => setMenuOpen(false)} /><Link to="/entrar" onClick={() => setMenuOpen(false)} className="mt-2 inline-flex items-center justify-center rounded-xl bg-[#0F172A] px-4 py-3 text-sm font-semibold text-white">Entrar</Link></div></nav>}
  </header>
}
