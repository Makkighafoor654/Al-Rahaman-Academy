import Link from 'next/link';
import { MapPin, Phone } from 'lucide-react';
import Logo from './Logo';

export default function Footer() {
  return <footer className="bg-[#0B2A6F] text-white">
    <div className="section-shell grid gap-8 py-10 md:grid-cols-3">
      <div><Logo light /><p className="mt-4 max-w-xs text-sm text-blue-100">Tech & Solutions: Digital Skills & Web Development Training Program</p></div>
      <div><h2 className="font-bold">Quick Links</h2><div className="mt-3 flex flex-col gap-2 text-sm"><Link href="/">Home</Link><Link href="/about">About</Link><Link href="/admission">Admission</Link></div></div>
      <div><h2 className="font-bold">Contact</h2><a className="mt-3 flex items-center gap-2 text-sm" href="tel:+923464110855"><Phone size={16}/> Azad Sahib: 03464110855</a><a className="mt-2 flex items-center gap-2 text-sm" href="tel:+923126156370"><Phone size={16}/> Muzammal Ali: 03126156370</a><p className="mt-2 flex items-center gap-2 text-sm"><MapPin size={16}/> Kohla</p></div>
    </div>
    <div className="border-t border-white/15 py-5 text-center text-xs text-blue-100">© {new Date().getFullYear()} Al Rehman Education Academy, Kohla</div>
  </footer>;
}
