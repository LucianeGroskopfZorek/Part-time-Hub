import type { InputHTMLAttributes, ReactNode, SelectHTMLAttributes } from 'react'
import { Link } from 'react-router-dom'

export function PageIntro({ eyebrow, title, description, centered = false }: { eyebrow: string; title: string; description: string; centered?: boolean }) {
  return <div className={`max-w-3xl ${centered ? 'mx-auto text-center' : ''}`}><p className="text-xs font-bold uppercase tracking-[0.16em] text-emerald-700">{eyebrow}</p><h2 className="mt-3 text-3xl font-semibold leading-tight tracking-[-0.045em] text-slate-950 sm:text-4xl">{title}</h2><p className="mt-4 text-base leading-7 text-slate-600">{description}</p></div>
}

export function Field({ label, className = '', ...props }: InputHTMLAttributes<HTMLInputElement> & { label: string }) {
  const id = props.id ?? props.name ?? label.toLowerCase().replace(/[^a-z0-9]+/g, '-')
  return <label htmlFor={id} className={`block text-sm font-medium text-slate-700 ${className}`}>{label}<input {...props} id={id} className="mt-1.5 block w-full rounded-xl border border-slate-200 bg-white px-3.5 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10" /></label>
}

export function SelectField({ label, children, className = '', ...props }: SelectHTMLAttributes<HTMLSelectElement> & { label: string; children: ReactNode }) {
  const id = props.id ?? props.name ?? label.toLowerCase().replace(/[^a-z0-9]+/g, '-')
  return <label htmlFor={id} className={`block text-sm font-medium text-slate-700 ${className}`}>{label}<select {...props} id={id} className="mt-1.5 block w-full rounded-xl border border-slate-200 bg-white px-3.5 py-3 text-sm text-slate-900 outline-none transition focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10">{children}</select></label>
}

export function PageCta({ to, children, light = false }: { to: string; children: ReactNode; light?: boolean }) {
  return <Link to={to} className={`inline-flex items-center justify-center rounded-xl px-5 py-3 text-sm font-semibold transition ${light ? 'bg-white text-[#0F172A] hover:bg-slate-100' : 'bg-[#0F172A] text-white hover:bg-slate-700'}`}>{children}</Link>
}
