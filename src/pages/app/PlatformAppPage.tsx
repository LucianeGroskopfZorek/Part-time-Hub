import { useEffect } from 'react'
import { ShieldCheck, X } from 'lucide-react'
import { useSearchParams } from 'react-router-dom'
import { ToastBanner } from '../../components/ui/ToastBanner'
import { AdminDashboard } from '../../features/admin/AdminDashboard'
import { CasaCuidadosView } from '../../features/casa-cuidados/CasaCuidadosView'
import { ComplianceContent, ComplianceView } from '../../features/compliance/ComplianceView'
import { EmpresaDashboard } from '../../features/empresa/EmpresaDashboard'
import { PrestadorDashboard } from '../../features/prestador/PrestadorDashboard'
import { usePartTimeStore } from '../../hooks/usePartTimeStore'
import { AppHeader } from '../../layouts/AppHeader'
import type { ProfileRole } from '../../types/domain'

const validRoles: ProfileRole[] = ['empresa', 'prestador', 'admin']

export function PlatformAppPage() {
  const store = usePartTimeStore()
  const [searchParams] = useSearchParams()
  const requestedRole = searchParams.get('role')
  const { role, activeTab, setRole, setActiveTab, resetDemo, toast, setToast, isComplianceModalOpen, setIsComplianceModalOpen } = store

  useEffect(() => {
    if (requestedRole && validRoles.includes(requestedRole as ProfileRole)) {
      setRole(requestedRole as ProfileRole)
      setActiveTab('principal')
    }
  }, [requestedRole, setActiveTab, setRole])

  let activeView
  if (activeTab === 'casa_cuidados') {
    activeView = <CasaCuidadosView store={store} />
  } else if (activeTab === 'compliance') {
    activeView = <ComplianceView onBack={() => setActiveTab('principal')} />
  } else if (role === 'empresa') {
    activeView = <EmpresaDashboard store={store} />
  } else if (role === 'prestador') {
    activeView = <PrestadorDashboard store={store} />
  } else {
    activeView = <AdminDashboard store={store} />
  }

  return <div className="min-h-screen w-full bg-[#F8FAFC] font-sans text-slate-800">
    <ToastBanner toast={toast} onDismiss={() => setToast(null)} />
    <AppHeader role={role} activeTab={activeTab} onRoleChange={setRole} onTabChange={setActiveTab} onOpenCompliance={() => setIsComplianceModalOpen(true)} onResetDemo={resetDemo} />
    <main className="mx-auto w-full max-w-[1440px] px-4 pb-10 pt-6 lg:px-8 lg:pt-8">{activeView}</main>
    {isComplianceModalOpen && <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/70 p-4"><div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-slate-200/80 bg-white shadow-2xl"><div className="flex items-center justify-between bg-[#0F172A] px-6 py-4 text-white"><div className="flex items-center gap-2"><ShieldCheck className="size-5 text-[#10B981]"/><h2 className="text-base font-extrabold">Termo & Regras Anti-Vínculo PART-TIME</h2></div><button onClick={() => setIsComplianceModalOpen(false)} className="rounded-lg p-2 text-slate-400 transition hover:bg-white/10 hover:text-white" aria-label="Fechar regras"><X className="size-5" strokeWidth={1.75} /></button></div><div className="p-6"><ComplianceContent onBack={() => setIsComplianceModalOpen(false)} compact /></div></div></div>}
  </div>
}
