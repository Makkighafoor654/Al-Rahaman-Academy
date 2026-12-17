import AdminLoginForm from '@/components/AdminLoginForm';

export const metadata = { title: 'Admin Login', robots: { index: false, follow: false } };

export default function AdminLoginPage() {
  return <main className="grid min-h-screen place-items-center bg-[#E8F0FE] px-4"><div className="w-full max-w-md rounded-lg bg-white p-6 card-shadow md:p-8"><div className="mb-7 text-center"><h1 className="text-2xl font-extrabold text-[#0B2A6F]">Admin Login</h1><p className="mt-2 text-sm text-slate-500">Al Rehman Education Academy</p></div><AdminLoginForm /></div></main>;
}
