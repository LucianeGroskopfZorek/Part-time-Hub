import { ShieldCheck, X } from 'lucide-react'
import { ToastBanner } from './components/ui/ToastBanner'
import { AdminDashboard } from './features/admin/AdminDashboard'
import { CasaCuidadosView } from './features/casa-cuidados/CasaCuidadosView'
import { ComplianceContent, ComplianceView } from './features/compliance/ComplianceView'
import { EmpresaDashboard } from './features/empresa/EmpresaDashboard'
import { PrestadorDashboard } from './features/prestador/PrestadorDashboard'
import { usePartTimeStore } from './hooks/usePartTimeStore'
import { AppHeader } from './layouts/AppHeader'

export default function App() {
  const store = usePartTimeStore()
  const {
    role, activeTab, setRole, setActiveTab, resetDemo, toast, setToast,
    isComplianceModalOpen, setIsComplianceModalOpen
  } = store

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

  return (
    <div className="min-h-screen w-full bg-[#F8FAFC] pb-16 font-sans text-slate-800">
      <ToastBanner toast={toast} onDismiss={() => setToast(null)} />
      <AppHeader
        role={role}
        activeTab={activeTab}
        onRoleChange={setRole}
        onTabChange={setActiveTab}
        onOpenCompliance={() => setIsComplianceModalOpen(true)}
        onResetDemo={resetDemo}
      />
      <main className="w-full max-w-7xl mx-auto px-4 pt-6">{activeView}</main>

      {isComplianceModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/70 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-2xl w-full shadow-2xl border border-slate-200 overflow-hidden max-h-[90vh] overflow-y-auto">
            <div className="bg-[#0F172A] text-white px-6 py-4 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-[#10B981]" />
                <h2 className="font-extrabold text-base">Termo & Regras Anti-Vínculo PART-TIME</h2>
              </div>
              <button onClick={() => setIsComplianceModalOpen(false)} className="text-slate-400 hover:text-white" aria-label="Fechar regras">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6">
              <ComplianceContent onBack={() => setIsComplianceModalOpen(false)} compact />
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
