'use client';

import Link from 'next/link';
import { Menu, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import Logo from './Logo';

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => { const fn = () => setScrolled(window.scrollY > 12); fn(); window.addEventListener('scroll', fn); return () => window.removeEventListener('scroll', fn); }, []);
  return <header className={`sticky top-0 z-50 bg-white transition-shadow ${scrolled ? 'shadow-md' : ''}`}>
    <nav className="section-shell flex h-20 items-center justify-between" aria-label="Main navigation">
      <Link href="/" aria-label="Home"><Logo /></Link>
      <button className="grid h-11 w-11 place-items-center rounded-md text-[#0B2A6F] md:hidden" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Toggle menu">{open ? <X /> : <Menu />}</button>
      <div className={`${open ? 'flex' : 'hidden'} absolute left-0 top-20 w-full flex-col gap-1 border-t bg-white p-4 shadow-lg md:static md:flex md:w-auto md:flex-row md:items-center md:border-0 md:p-0 md:shadow-none`}>
        <Link className="rounded-md px-4 py-3 font-semibold text-[#0B2A6F] hover:bg-[#E8F0FE]" href="/" onClick={() => setOpen(false)}>Home</Link>
        <Link className="rounded-md px-4 py-3 font-semibold text-[#0B2A6F] hover:bg-[#E8F0FE]" href="/about" onClick={() => setOpen(false)}>About</Link>
        <Link className="rounded-md px-4 py-3 font-semibold text-[#0B2A6F] hover:bg-[#E8F0FE]" href="/admission" onClick={() => setOpen(false)}>Admission</Link>
        <Link className="mt-2 rounded-lg bg-[#1D4ED8] px-5 py-3 text-center font-bold text-white md:ml-2 md:mt-0" href="/admission" onClick={() => setOpen(false)}>Apply Now</Link>
      </div>
    </nav>
  </header>;
}
