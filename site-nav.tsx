'use client';
import Link from 'next/link';
import { useState } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';

export function Brand({ light = false }: { light?: boolean }) {
  return <Link href="/" className="flex items-center gap-2.5 font-bold tracking-tight">
    <span className="grid h-9 w-9 place-items-center rounded-xl bg-teal text-lg font-black text-white">Q</span>
    <span className={light ? 'text-white' : 'text-ink'}>QueueMate</span>
  </Link>;
}

export default function SiteNav() {
  const [open, setOpen] = useState(false);
  const links = [{ href: '#how-it-works', label: 'How it works' }, { href: '#for-businesses', label: 'For businesses' }, { href: '#faq', label: 'FAQ' }];
  return <header className="sticky top-0 z-40 border-b border-slate-200/70 bg-white/90 backdrop-blur-xl">
    <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-5 lg:px-8">
      <Brand />
      <nav className="hidden items-center gap-8 md:flex">{links.map(x => <a key={x.href} className="text-sm font-medium text-slate-600 transition hover:text-ink" href={x.href}>{x.label}</a>)}</nav>
      <div className="hidden items-center gap-3 md:flex"><Link href="/dashboard" className="px-3 py-2 text-sm font-semibold text-ink hover:text-teal">Business login</Link><Link href="/dashboard" className="inline-flex items-center gap-2 rounded-xl bg-ink px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-teal">Open dashboard <ArrowUpRight size={15}/></Link></div>
      <button aria-label="Toggle menu" onClick={() => setOpen(!open)} className="rounded-lg p-2 text-ink md:hidden">{open ? <X/> : <Menu/>}</button>
    </div>
    {open && <div className="border-t border-slate-100 bg-white px-5 py-4 md:hidden"><div className="flex flex-col gap-4">{links.map(x => <a onClick={() => setOpen(false)} key={x.href} href={x.href} className="text-sm font-medium text-slate-600">{x.label}</a>)}<Link href="/dashboard" className="rounded-xl bg-ink px-4 py-3 text-center text-sm font-semibold text-white">Open business dashboard</Link></div></div>}
  </header>;
}
