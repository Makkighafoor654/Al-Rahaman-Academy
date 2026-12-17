import AdmissionForm from '@/components/AdmissionForm';

export const metadata = { title: 'Admission', description: 'Apply for admission to Al Rehman Education Academy, Kohla.' };

export default function AdmissionPage() {
  return <section className="bg-slate-50 py-10 md:py-16"><div className="section-shell"><div className="mx-auto mb-8 max-w-3xl text-center"><p className="font-bold text-[#1D4ED8]">Admissions Open</p><h1 className="mt-2 text-3xl font-extrabold text-[#0B2A6F] md:text-5xl">Admission Form</h1><p className="mt-3 text-slate-600">Complete the form below. Our team will contact you soon.</p></div><AdmissionForm /></div></section>;
}
