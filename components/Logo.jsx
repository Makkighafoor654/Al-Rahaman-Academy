import { BookOpen, GraduationCap } from 'lucide-react';

export default function Logo({ compact = false, light = false }) {
  return (
    <div className="flex items-center gap-2">
      <div className="relative grid h-10 w-10 place-items-center rounded-lg bg-white text-[#0B2A6F]">
        <BookOpen size={23} />
        <GraduationCap size={15} className="absolute -top-2 right-0 rounded-full bg-[#FACC15] p-[2px]" />
      </div>
      {!compact && <div className={light ? 'text-white' : 'text-[#0B2A6F]'}>
        <p className="text-sm font-extrabold leading-tight">Al Rehman</p>
        <p className="text-[11px] font-semibold leading-tight">Education Academy, Kohla</p>
      </div>}
    </div>
  );
}
