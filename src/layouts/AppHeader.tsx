import {
  BarChart3,
  BriefcaseBusiness,
  Building2,
  FileText,
  House,
  RotateCcw,
  ShieldCheck,
  UserRound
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

const iconProps = { size: 15, strokeWidth: 1.75 }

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
  const navItems: { tab: ActiveTab; label: string; icon: typeof BriefcaseBusiness }[] = [
    { tab: 'principal', label: 'Operação', icon: BriefcaseBusiness },
    { tab: 'casa_cuidados', label: 'Casa & Cuidados', icon: House },
    { tab: 'compliance', label: 'Compliance', icon: FileText }
  ]
  const profiles: { role: ProfileRole; label: string; icon: typeof Building2 }[] = [
    { role: 'empresa', label: 'Empresa', icon: Building2 },
    { role: 'prestador', label: 'Prestador', icon: UserRound },
    { role: 'admin', label: 'Admin', icon: BarChart3 }
  ]

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#0F172A] text-white">
      <div className="mx-auto flex min-h-16 max-w-[1440px] flex-wrap items-center justify-between gap-x-6 gap-y-2 px-4 py-2 lg:flex-nowrap lg:px-8 lg:py-0">
        <a href="#" className="flex shrink-0 items-center gap-2.5" aria-label="PART-TIME início">
          <span className="flex size-8 items-center justify-center rounded-lg bg-[#10B981] text-sm font-extrabold tracking-tight text-[#0F172A]">PT</span>
          <span className="text-[15px] font-bold tracking-[-0.03em]">PART-TIME</span>
        </a>

        <nav className="order-3 flex w-full items-center gap-1 overflow-x-auto lg:order-2 lg:w-auto" aria-label="Navegação principal">
          {navItems.map(({ tab, label, icon: Icon }) => {
            const selected = activeTab === tab
            return (
              <button
                key={tab}
                onClick={() => onTabChange(tab)}
                aria-current={selected ? 'page' : undefined}
                className={`relative inline-flex shrink-0 items-center gap-2 whitespace-nowrap px-3 py-2 text-[12px] font-medium transition-colors ${selected ? 'text-white' : 'text-slate-400 hover:text-white'}`}
              >
                <Icon {...iconProps} />
                {label}
                {selected && <span className="absolute inset-x-3 -bottom-2 h-0.5 rounded-full bg-[#10B981] lg:-bottom-[14px]" />}
              </button>
            )
          })}
        </nav>

        <div className="ml-auto flex items-center gap-2 lg:order-3">
          <div className="flex items-center rounded-lg border border-white/10 bg-white/[0.04] p-0.5">
            {profiles.map(({ role: profile, label, icon: Icon }) => {
              const selected = role === profile && activeTab === 'principal'
              return (
                <button
                  key={profile}
                  onClick={() => selectRole(profile)}
                  aria-pressed={selected}
                  className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-md px-2.5 py-1.5 text-[11px] font-medium transition-colors ${selected ? 'bg-white/10 text-white' : 'text-slate-400 hover:text-white'}`}
                >
                  <Icon {...iconProps} />
                  <span className="hidden sm:inline">{label}</span>
                </button>
              )
            })}
          </div>
          <button onClick={onOpenCompliance} className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg px-2.5 py-2 text-[11px] font-medium text-slate-400 transition hover:bg-white/[0.06] hover:text-white" title="Consultar regras">
            <ShieldCheck {...iconProps} />
            <span className="hidden md:inline">Regras</span>
          </button>
          <button onClick={onResetDemo} className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg px-2.5 py-2 text-[11px] font-medium text-slate-400 transition hover:bg-white/[0.06] hover:text-white" title="Restaurar dados iniciais">
            <RotateCcw {...iconProps} />
            <span className="hidden md:inline">Resetar</span>
          </button>
        </div>
      </div>
    </header>
  )
}
