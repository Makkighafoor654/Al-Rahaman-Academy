'use client';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { LayoutDashboard, Users, Settings, LogOut, Menu, X } from 'lucide-react';
import { useState } from 'react';
import Logo from './Logo';

export default function Sidebar({ email }) {
 const [open,setOpen]=useState(false); const pathname=usePathname(); const router=useRouter();
 const items=[['Dashboard','/admin',LayoutDashboard],['Students','/admin/students',Users],['Settings','/admin/settings',Settings]];
 async function logout(){await fetch('/api/admin/logout',{method:'POST'});router.replace('/admin/login');router.refresh();}
 return <><button onClick={()=>setOpen(true)} className="fixed left-3 top-3 z-40 grid h-11 w-11 place-items-center rounded-lg bg-[#0B2A6F] text-white lg:hidden" aria-label="Open menu"><Menu/></button><aside className={`fixed inset-y-0 left-0 z-50 flex w-72 flex-col overflow-y-auto bg-[#0B2A6F] text-white transition-transform lg:sticky lg:top-0 lg:h-screen lg:w-64 lg:self-start lg:translate-x-0 ${open?'translate-x-0':'-translate-x-full'}`}><div className="flex h-20 items-center justify-between px-5"><Logo light/><button onClick={()=>setOpen(false)} className="lg:hidden" aria-label="Close menu"><X/></button></div><nav className="flex-1 px-3 py-4">{items.map(([label,href,Icon])=>{const active=pathname===href||(href!=='/admin'&&pathname.startsWith(href));return <Link key={href} href={href} onClick={()=>setOpen(false)} className={`mb-2 flex items-center gap-3 rounded-lg px-4 py-3 font-semibold ${active?'bg-white text-[#0B2A6F]':'text-blue-100 hover:bg-white/10'}`}><Icon size={19}/>{label}</Link>})}</nav><div className="border-t border-white/15 p-4"><p className="truncate text-xs text-blue-100">{email}</p><button onClick={logout} className="mt-3 flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm font-bold hover:bg-white/10"><LogOut size={18}/>Logout</button></div></aside>{open&&<button aria-label="Close overlay" onClick={()=>setOpen(false)} className="fixed inset-0 z-40 bg-slate-950/40 lg:hidden"/>}</>
}
