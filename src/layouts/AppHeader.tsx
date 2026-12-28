import {
  Award,
  BarChart3,
  Briefcase,
  Building2,
  CheckCircle2,
  FileText,
  Home,
  RotateCcw,
  Shield,
  ShieldCheck,
  User
} from 'lucide-react'
import type { ActiveTab, ProfileRole } from '../types/domain'

interface AppHeaderProps {
  role: ProfileRole
  activeTab: ActiveTab
  onRoleChange: (role: ProfileRole) => void
  onTabChange: (tab: ActiveTab) => void
  onOpenCompliance: () => void
  onResetDemo: () => void
}

export function AppHeader({
  role,
  activeTab,
  onRoleChange,
  onTabChange,
  onOpenCompliance,
  onResetDemo
}: AppHeaderProps) {
  const selectRole = (nextRole: ProfileRole) => {
    onRoleChange(nextRole)
    onTabChange('principal')
  }
  return (
    <header className="bg-[#0F172A] text-white sticky top-0 z-40 shadow-md">
      <div className="max-w-7xl mx-auto px-4 py-3 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#10B981] flex items-center justify-center font-black text-[#0F172A] text-lg shadow-sm">PT</div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-extrabold tracking-tight text-xl">PART-TIME</span>
                <span className="text-[10px] uppercase tracking-wider font-bold px-2 py-0.5 rounded-full bg-slate-800 text-[#10B981] border border-emerald-500/30">Sob Demanda • BR</span>
              </div>
              <p className="text-xs text-slate-400 hidden sm:block">Turnos por hora com triagem, seguro incluso e compliance MEI</p>
            </div>
          </div>
          <button onClick={onResetDemo} title="Restaurar dados iniciais da demo" className="lg:hidden inline-flex items-center gap-1.5 text-xs text-slate-300 hover:text-white bg-slate-800 px-2.5 py-1.5 rounded-lg">
            <RotateCcw className="w-3.5 h-3.5" /> Resetar
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className="text-[11px] uppercase tracking-wider text-slate-400 font-semibold mr-1 hidden sm:inline">Simular Visão:</span>
          <div className="inline-flex bg-slate-800/90 p-1 rounded-xl border border-slate-700 w-full sm:w-auto">
            <button onClick={() => selectRole('empresa')} className={`flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition ${role === 'empresa' && activeTab === 'principal' ? 'bg-[#F59E0B] text-[#0F172A] shadow' : 'text-slate-300 hover:text-white'}`}>
              <Building2 className="w-3.5 h-3.5" /> Empresa (B2B)
            </button>
            <button onClick={() => selectRole('prestador')} className={`flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition ${role === 'prestador' && activeTab === 'principal' ? 'bg-[#10B981] text-[#0F172A] shadow' : 'text-slate-300 hover:text-white'}`}>
              <User className="w-3.5 h-3.5" /> Prestador
            </button>
            <button onClick={() => selectRole('admin')} className={`flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition ${role === 'admin' && activeTab === 'principal' ? 'bg-sky-400 text-[#0F172A] shadow' : 'text-slate-300 hover:text-white'}`}>
              <BarChart3 className="w-3.5 h-3.5" /> Admin
            </button>
          </div>
          <button onClick={onOpenCompliance} className="hidden sm:inline-flex items-center gap-1.5 text-xs font-medium text-emerald-300 hover:text-emerald-200 bg-emerald-950/60 border border-emerald-700/50 px-3 py-2 rounded-xl transition">
            <ShieldCheck className="w-4 h-4" /> Anti-Vínculo
          </button>
          <button onClick={onResetDemo} title="Restaurar dados iniciais da demo" className="hidden lg:inline-flex items-center gap-1.5 text-xs text-slate-300 hover:text-white bg-slate-800 hover:bg-slate-700 px-3 py-2 rounded-xl transition">
            <RotateCcw className="w-3.5 h-3.5" /> Resetar Demo
          </button>
        </div>
      </div>

      <div className="bg-slate-900/95 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 py-2 flex flex-col md:flex-row md:items-center md:justify-between gap-2">
          <nav className="flex items-center gap-1 overflow-x-auto">
            <button onClick={() => onTabChange('principal')} className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition flex items-center gap-1.5 ${activeTab === 'principal' ? 'bg-white text-[#0F172A]' : 'text-slate-300 hover:bg-slate-800'}`}>
              <Briefcase className="w-3.5 h-3.5" />
              {role === 'empresa' ? 'Painel da Loja (B2B)' : role === 'prestador' ? 'App do Prestador' : 'Painel Executivo (Admin)'}
            </button>
            <button onClick={() => onTabChange('casa_cuidados')} className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition flex items-center gap-1.5 ${activeTab === 'casa_cuidados' ? 'bg-white text-[#0F172A]' : 'text-slate-300 hover:bg-slate-800'}`}>
              <Home className="w-3.5 h-3.5 text-[#F59E0B]" /> Casa & Cuidados (Fase 2)
            </button>
            <button onClick={() => onTabChange('compliance')} className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition flex items-center gap-1.5 ${activeTab === 'compliance' ? 'bg-white text-[#0F172A]' : 'text-slate-300 hover:bg-slate-800'}`}>
              <FileText className="w-3.5 h-3.5 text-[#10B981]" /> Termo & Regras Anti-Vínculo
            </button>
          </nav>
          <div className="flex items-center gap-2 overflow-x-auto text-[11px]">
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-500/15 text-[#10B981] border border-emerald-500/30 whitespace-nowrap font-medium"><CheckCircle2 className="w-3 h-3" /> Pessoal triado</span>
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-500/15 text-[#10B981] border border-emerald-500/30 whitespace-nowrap font-medium"><Shield className="w-3 h-3" /> Seguro incluso no turno</span>
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-slate-800 text-slate-200 border border-slate-700 whitespace-nowrap font-medium"><Award className="w-3 h-3 text-[#F59E0B]" /> MEI / Sem vínculo fixo</span>
          </div>
        </div>
      </div>
    </header>
  )
}
