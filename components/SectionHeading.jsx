export default function SectionHeading({ eyebrow, title, subtitle, center = false }) {
  return <div className={`mb-8 ${center ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'}`}>
    {eyebrow && <p className="mb-2 text-sm font-bold uppercase text-[#1D4ED8]">{eyebrow}</p>}
    <h2 className="text-2xl font-extrabold text-[#0B2A6F] md:text-4xl">{title}</h2>
    {subtitle && <p className="mt-3 text-base leading-7 text-slate-600">{subtitle}</p>}
  </div>;
}
