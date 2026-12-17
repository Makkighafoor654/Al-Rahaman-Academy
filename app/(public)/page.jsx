import Link from 'next/link';
import { ArrowRight, Award, BookOpenCheck, BriefcaseBusiness, CalendarDays, Check, Laptop, MonitorCheck, Phone, Users, UsersRound, WalletCards } from 'lucide-react';
import SectionHeading from '@/components/SectionHeading';

const cards = [
  ['Computer Basics', 'Build confidence by learning computers from zero.', Laptop],
  ['Internet & Digital Skills', 'Browse, communicate and work safely online.', MonitorCheck],
  ['Web Development', 'Create responsive websites with modern HTML, CSS and JavaScript.', BookOpenCheck],
  ['React & Node.js', 'Build modern interfaces and real backend applications.', Award],
  ['Database MongoDB', 'Understand data, collections and practical CRUD skills.', WalletCards],
  ['Freelancing & Earning', 'Prepare profiles and learn client hunting and online earning.', BriefcaseBusiness],
];
const courses = ['Computer Basics','Windows & Internet','MS Office (Word, Excel, PowerPoint)','HTML/CSS/JavaScript','React & Node.js','Database (MongoDB)','Web Development Projects','Freelancing (Fiverr & Upwork)','Client Hunting & Client Dealing','Online Earning Strategies'];
const features = ['70% hands-on practical training','Expert mentor with real experience','Small batches','Lifetime support & guidance','Project-based learning'];

export const metadata = { title: 'Home', description: 'Admissions open for digital skills and web development training in Kohla.' };

export default function HomePage() {
  return <>
    <section className="relative overflow-hidden bg-[linear-gradient(135deg,#0B2A6F_0%,#1D4ED8_100%)] text-white">
      <div className="section-shell grid min-h-[650px] items-center gap-10 py-16 md:grid-cols-[1.15fr_.85fr]">
        <div>
          <span className="inline-flex rounded-full bg-[#FACC15] px-4 py-2 text-sm font-extrabold text-[#0B2A6F]">Admissions Open Now!</span>
          <h1 className="mt-6 max-w-3xl text-4xl font-extrabold leading-tight md:text-6xl">Learn Today...<br/>Lead Tomorrow...</h1>
          <p className="mt-5 max-w-xl text-lg leading-8 text-blue-100">Tech & Solutions: Digital Skills &amp; Web Development Training Program</p>
          <p className="mt-3 flex items-center gap-2 font-bold"><CalendarDays size={20}/> Pre-classes already started</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/admission" className="rounded-lg bg-[#FACC15] px-6 py-3.5 font-extrabold text-[#0B2A6F]">Apply Now <ArrowRight className="ml-1 inline" size={18}/></Link>
            <a href="tel:+923464110855" className="rounded-lg border border-white/40 bg-white/10 px-6 py-3.5 font-bold"><Phone className="mr-2 inline" size={18}/>Call Now</a>
          </div>
        </div>
        <div className="relative mx-auto grid aspect-square w-full max-w-[430px] place-items-center">
          <div className="absolute inset-8 rotate-6 rounded-[2rem] border border-white/30 bg-white/10" />
          <div className="relative grid h-[70%] w-[70%] place-items-center rounded-full border-[12px] border-white/20 bg-white/15 text-center"><Laptop size={120}/><p className="absolute bottom-8 text-sm font-bold">From Our Village<br/>to the World</p></div>
        </div>
      </div>
    </section>

    <section className="bg-[#E8F0FE] py-5"><div className="section-shell flex flex-col items-center justify-between gap-3 text-center md:flex-row md:text-left"><div><p className="font-extrabold text-[#0B2A6F]">2nd &amp; 3rd January 2027</p><p className="text-sm text-slate-600">Saturday &amp; Sunday • Regular classes from January 2027</p></div><CalendarDays className="text-[#1D4ED8]"/></div></section>

    <section className="py-16"><div className="section-shell"><SectionHeading eyebrow="Training Program" title="What You Will Learn" subtitle="Practical, career-focused skills designed to move you from beginner to confident creator." center/><div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{cards.map(([title,text,Icon]) => <article key={title} className="card-shadow rounded-lg border border-[#E8F0FE] p-6 transition hover:-translate-y-1"><div className="grid h-12 w-12 place-items-center rounded-lg bg-[#E8F0FE] text-[#1D4ED8]"><Icon/></div><h3 className="mt-5 text-lg font-bold text-[#0B2A6F]">{title}</h3><p className="mt-2 text-sm leading-6 text-slate-600">{text}</p></article>)}</div></div></section>

    <section className="bg-slate-50 py-16"><div className="section-shell"><SectionHeading eyebrow="Complete Course List" title="Skills for Every Step"/><div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">{courses.map((course)=><div key={course} className="flex items-start gap-3 rounded-lg border border-slate-200 bg-white p-4"><span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-[#1D4ED8] text-white"><Check size={15}/></span><span className="font-semibold text-[#172033]">{course}</span></div>)}</div></div></section>

    <section className="py-16"><div className="section-shell"><SectionHeading eyebrow="Our Advantage" title="Special Features" center/><div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">{features.map((feature,index)=><article key={feature} className="rounded-lg bg-[#E8F0FE] p-5 text-center"><div className="mx-auto grid h-10 w-10 place-items-center rounded-full bg-[#0B2A6F] font-bold text-white">{index+1}</div><p className="mt-4 font-bold text-[#0B2A6F]">{feature}</p></article>)}</div></div></section>

    <section className="py-16"><div className="section-shell"><SectionHeading eyebrow="Separate & Comfortable" title="Choose Your Session" center/><div className="grid gap-6 md:grid-cols-2"><article className="rounded-lg bg-[#0B2A6F] p-8 text-white"><UsersRound size={38}/><h3 className="mt-5 text-2xl font-extrabold">Girls Session</h3><p className="mt-3 text-blue-100">A safe, respectful and comfortable learning environment.</p></article><article className="rounded-lg border-2 border-[#1D4ED8] p-8 text-[#0B2A6F]"><Users size={38}/><h3 className="mt-5 text-2xl font-extrabold">Boys Session</h3><p className="mt-3 text-slate-600">A focused environment with small batches and hands-on practice.</p></article></div></div></section>

    <section className="bg-slate-50 py-16"><div className="section-shell"><SectionHeading eyebrow="Why Join Us" title="A Better Future Starts Here" center/><div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">{['Start from Zero','Expert Mentorship','Practical Training','Real Projects','Better Future'].map((item)=><div key={item} className="rounded-lg border border-slate-200 bg-white p-5 text-center font-bold text-[#0B2A6F]">{item}</div>)}</div></div></section>

    <section className="py-12"><div className="section-shell rounded-lg bg-[#1D4ED8] px-6 py-10 text-center text-white md:px-12"><h2 className="text-2xl font-extrabold md:text-4xl">No Computer Knowledge? No Problem!</h2><p className="mt-3 text-lg text-blue-100">Start from zero and build your future!</p><Link href="/admission" className="mt-6 inline-block rounded-lg bg-[#FACC15] px-6 py-3 font-extrabold text-[#0B2A6F]">Apply for Admission</Link></div></section>

    <section className="py-16"><div className="section-shell"><SectionHeading eyebrow="Contact" title="Let's Learn, Build and Grow Together!" center/><div className="grid gap-5 md:grid-cols-3"><a href="tel:+923464110855" className="rounded-lg border p-6 text-center"><Phone className="mx-auto text-[#1D4ED8]"/><h3 className="mt-3 font-bold">Azad Sahib</h3><p>03464110855</p></a><a href="tel:+923126156370" className="rounded-lg border p-6 text-center"><Phone className="mx-auto text-[#1D4ED8]"/><h3 className="mt-3 font-bold">Muzammal Ali</h3><p>03126156370</p></a><div className="rounded-lg border p-6 text-center"><h3 className="font-bold text-[#0B2A6F]">Location</h3><p className="mt-2 text-slate-600">Kohla</p></div></div></div></section>
  </>;
}
