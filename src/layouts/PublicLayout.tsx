import { Outlet } from 'react-router-dom'
import { PublicFooter } from './PublicFooter'
import { PublicNavbar } from './PublicNavbar'

export function PublicLayout() {
  return <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A]"><PublicNavbar /><main><Outlet /></main><PublicFooter /></div>
}
