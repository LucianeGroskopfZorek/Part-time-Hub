import { useEffect } from 'react'
import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import { PlatformAppPage } from './pages/app/PlatformAppPage'
import { CadastroEmpresaPage } from './pages/public/CadastroEmpresaPage'
import { CadastroPrestadorPage } from './pages/public/CadastroPrestadorPage'
import { EmpresasPage } from './pages/public/EmpresasPage'
import { HomePage } from './pages/public/HomePage'
import { LoginPage } from './pages/public/LoginPage'
import { PrestadoresPage } from './pages/public/PrestadoresPage'
import { SobrePage } from './pages/public/SobrePage'
import { PublicLayout } from './layouts/PublicLayout'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'smooth' })
  }, [pathname])
  return null
}

export default function App() {
  return <>
    <ScrollToTop />
    <Routes>
      <Route element={<PublicLayout />}>
        <Route index element={<HomePage />} />
        <Route path="sobre" element={<SobrePage />} />
        <Route path="prestadores" element={<PrestadoresPage />} />
        <Route path="empresas" element={<EmpresasPage />} />
      </Route>
      <Route path="cadastro/prestador" element={<CadastroPrestadorPage />} />
      <Route path="cadastro/empresa" element={<CadastroEmpresaPage />} />
      <Route path="entrar" element={<LoginPage />} />
      <Route path="app" element={<PlatformAppPage />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  </>
}
