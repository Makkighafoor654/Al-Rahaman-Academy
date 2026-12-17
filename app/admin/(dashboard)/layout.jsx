import Sidebar from '@/components/Sidebar';
import { getAdminSession } from '@/lib/auth';

export default async function DashboardLayout({ children }) {
  const session = await getAdminSession();
  return <div className="min-h-screen bg-slate-50 lg:flex"><Sidebar email={session?.email || 'Admin'} /><div className="min-w-0 flex-1 lg:w-[calc(100%-16rem)]"><div className="h-16 border-b bg-white px-4 pl-16 lg:pl-6"><div className="flex h-full items-center"><p className="font-extrabold text-[#0B2A6F]">Admin Panel</p></div></div><main className="p-4 md:p-6">{children}</main></div></div>;
}
