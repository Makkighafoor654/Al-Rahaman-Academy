'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { admissionSchema } from '@/lib/validation';
import { Camera, Check, X } from 'lucide-react';

const courseOptions = ['Computer Basics','MS Office','Web Development (HTML, CSS, JavaScript)','React Development','Node.js & Express','Database (MongoDB)','Full Stack Development','Freelancing Skills (Fiverr & Upwork)'];

export default function AdmissionForm() {
  const [photo, setPhoto] = useState(null);
  const [photoPreview, setPhotoPreview] = useState('');
  const [photoError, setPhotoError] = useState('');
  const [result, setResult] = useState(null);
  const [serverError, setServerError] = useState('');
  const today = new Date().toISOString().slice(0, 10);
  const { register, handleSubmit, watch, setValue, formState: { errors, isSubmitting } } = useForm({ resolver: zodResolver(admissionSchema), defaultValues: { education: 'matric', gender: 'male', courses: [], session: 'boys', interests: [], declarationAccepted: false, declarationDate: today, website: '' } });
  const education = watch('education');
  const interests = watch('interests') || [];

  function selectPhoto(file) {
    setPhotoError('');
    if (!file) return;
    if (!['image/jpeg','image/png','image/webp'].includes(file.type)) return setPhotoError('Only JPG, PNG or WebP is allowed');
    if (file.size > 2 * 1024 * 1024) return setPhotoError('Photo must be smaller than 2MB');
    setPhoto(file); setPhotoPreview(URL.createObjectURL(file));
  }
  function removePhoto() { setPhoto(null); setPhotoPreview(''); }

  async function onSubmit(values) {
    setServerError('');
    const formData = new FormData();
    Object.entries(values).forEach(([key, value]) => {
      if (Array.isArray(value)) value.forEach((item) => formData.append(`${key}[]`, item));
      else if (value !== undefined) formData.append(key, String(value));
    });
    if (photo) formData.append('photo', photo);
    try {
      const response = await fetch('/api/admission', { method: 'POST', body: formData });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || 'Submission failed');
      setResult(data);
    } catch (error) { setServerError(error.message); }
  }

  if (result) return <div className="mx-auto max-w-2xl rounded-lg bg-white p-8 text-center card-shadow"><div className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-[#E8F0FE] text-[#1D4ED8]"><Check size={32}/></div><h2 className="mt-5 text-2xl font-extrabold text-[#0B2A6F]">Thank you!</h2><p className="mt-3 text-slate-600">Your admission request has been received. We will contact you soon.</p><p className="mt-5 rounded-lg bg-[#E8F0FE] py-3 font-extrabold text-[#0B2A6F]">Registration ID: {result.registrationId}</p><div className="mt-6 flex flex-wrap justify-center gap-3"><a className="rounded-lg bg-[#1D4ED8] px-5 py-3 font-bold text-white" href="tel:+923464110855">Call Now</a><a className="rounded-lg border border-[#1D4ED8] px-5 py-3 font-bold text-[#1D4ED8]" href="https://wa.me/923464110855" target="_blank">WhatsApp</a></div></div>;

  const label = 'mb-2 block text-sm font-bold text-[#172033]';
  const input = 'focus-ring min-h-12 w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-[#1D4ED8]';

  return <form onSubmit={handleSubmit(onSubmit)} className="mx-auto max-w-4xl space-y-6" noValidate>
    <input type="text" {...register('website')} tabIndex="-1" autoComplete="off" className="absolute h-0 w-0 overflow-hidden opacity-0" aria-hidden="true" />
    {serverError && <div role="alert" className="rounded-lg border border-red-300 bg-red-50 px-4 py-3 text-sm text-red-700">{serverError}</div>}

    <fieldset className="rounded-lg bg-white p-5 card-shadow md:p-8"><legend className="px-2 text-lg font-extrabold text-[#0B2A6F]">Personal Details</legend><div className="grid gap-5 md:grid-cols-2">
      {[['studentName','Student Name *'],['fatherName',"Father's Name *"],['contactNumber','Contact Number *'],['whatsappNumber','WhatsApp Number *']].map(([name,text]) => <div key={name}><label className={label} htmlFor={name}>{text}</label><input id={name} className={input} {...register(name)} />{errors[name] && <p className="mt-1 text-sm text-red-600">{errors[name].message}</p>}</div>)}
      <div className="md:col-span-2"><label className={label} htmlFor="address">Address *</label><textarea id="address" rows="3" className={input} {...register('address')} />{errors.address && <p className="mt-1 text-sm text-red-600">{errors.address.message}</p>}</div>
      <div className="md:col-span-2"><span className={label}>Photo (optional)</span><div className="flex flex-wrap items-center gap-4">{photoPreview ? <div className="relative"><img src={photoPreview} alt="Photo preview" className="h-28 w-28 rounded-lg object-cover"/><button type="button" onClick={removePhoto} className="absolute -right-2 -top-2 grid h-8 w-8 place-items-center rounded-full bg-white shadow"><X size={16}/></button></div> : <label className="grid h-28 w-28 cursor-pointer place-items-center rounded-lg border-2 border-dashed border-slate-300 text-[#1D4ED8]"><Camera/><input type="file" accept="image/jpeg,image/png,image/webp" className="hidden" onChange={(e) => selectPhoto(e.target.files?.[0])}/></label>}<p className="text-sm text-slate-500">JPG, PNG or WebP<br/>Maximum 2MB</p></div>{photoError && <p className="mt-2 text-sm text-red-600">{photoError}</p>}</div>
    </div></fieldset>

    <fieldset className="rounded-lg bg-white p-5 card-shadow md:p-8"><legend className="px-2 text-lg font-extrabold text-[#0B2A6F]">Education & Age</legend><div className="grid gap-5 md:grid-cols-2"><div><span className={label}>Educational Background *</span><div className="grid gap-2 sm:grid-cols-2">{[['below-matric','Below Matric'],['matric','Matric'],['intermediate','Intermediate'],['other','Other']].map(([value,text]) => <label key={value} className="flex items-center gap-2 rounded-lg border p-3"><input type="radio" value={value} {...register('education')}/>{text}</label>)}</div>{education === 'other' && <div className="mt-3"><input className={input} placeholder="Specify education" {...register('educationOther')}/>{errors.educationOther && <p className="mt-1 text-sm text-red-600">{errors.educationOther.message}</p>}</div>}</div><div><label className={label} htmlFor="age">Age *</label><input id="age" type="number" min="5" max="60" className={input} {...register('age')}/>{errors.age && <p className="mt-1 text-sm text-red-600">{errors.age.message}</p>}<span className={`${label} mt-5`}>Gender *</span><div className="flex gap-3"><label className="flex items-center gap-2 rounded-lg border p-3"><input type="radio" value="male" {...register('gender')}/>Male</label><label className="flex items-center gap-2 rounded-lg border p-3"><input type="radio" value="female" {...register('gender')}/>Female</label></div></div></div></fieldset>

    <fieldset className="rounded-lg bg-white p-5 card-shadow md:p-8"><legend className="px-2 text-lg font-extrabold text-[#0B2A6F]">Course Selection *</legend><div className="grid gap-3 sm:grid-cols-2">{courseOptions.map((course) => <label key={course} className="flex cursor-pointer items-start gap-3 rounded-lg border p-4 has-[:checked]:border-[#1D4ED8] has-[:checked]:bg-[#E8F0FE]"><input type="checkbox" value={course} {...register('courses')} className="mt-1"/><span className="font-semibold text-[#172033]">{course}</span></label>)}</div>{errors.courses && <p className="mt-2 text-sm text-red-600">{errors.courses.message}</p>}</fieldset>

    <fieldset className="rounded-lg bg-white p-5 card-shadow md:p-8"><legend className="px-2 text-lg font-extrabold text-[#0B2A6F]">Session & Interest</legend><span className={label}>Preferred Session *</span><div className="grid gap-3 md:grid-cols-2">{[['girls','Girls Session'],['boys','Boys Session']].map(([value,text]) => <label key={value} className="rounded-lg border p-4 has-[:checked]:border-[#1D4ED8] has-[:checked]:bg-[#E8F0FE]"><input type="radio" value={value} {...register('session')}/> <strong className="ml-2">{text}</strong></label>)}</div><p className="mt-2 text-xs text-slate-500">Girls and boys sessions are separate for a safe environment.</p><span className={`${label} mt-6`}>Special Interest</span><div className="grid gap-3 sm:grid-cols-2">{['Web Development','App Development','Online Earning','Other'].map((item) => <label key={item} className="flex items-center gap-2 rounded-lg border p-3"><input type="checkbox" value={item} {...register('interests')}/>{item}</label>)}</div>{interests.includes('Other') && <div className="mt-3"><input className={input} placeholder="Specify other interest" {...register('interestOther')}/>{errors.interestOther && <p className="mt-1 text-sm text-red-600">{errors.interestOther.message}</p>}</div>}</fieldset>

    <fieldset className="rounded-lg bg-white p-5 card-shadow md:p-8"><legend className="px-2 text-lg font-extrabold text-[#0B2A6F]">Declaration & Signature</legend><label className="flex items-start gap-3"><input type="checkbox" {...register('declarationAccepted')} className="mt-1"/><span>I declare that the information provided is true and correct</span></label>{errors.declarationAccepted && <p className="mt-2 text-sm text-red-600">{errors.declarationAccepted.message}</p>}<div className="mt-5 grid gap-5 md:grid-cols-3"><div><label className={label} htmlFor="studentSignatureName">Student Name (signature) *</label><input id="studentSignatureName" className={input} {...register('studentSignatureName')}/>{errors.studentSignatureName && <p className="mt-1 text-sm text-red-600">{errors.studentSignatureName.message}</p>}</div><div><label className={label} htmlFor="parentSignatureName">Parent/Guardian Name *</label><input id="parentSignatureName" className={input} {...register('parentSignatureName')}/>{errors.parentSignatureName && <p className="mt-1 text-sm text-red-600">{errors.parentSignatureName.message}</p>}</div><div><label className={label} htmlFor="declarationDate">Date</label><input id="declarationDate" type="date" className={input} {...register('declarationDate')}/></div></div></fieldset>

    <button type="submit" disabled={isSubmitting} className="w-full rounded-lg bg-[#1D4ED8] px-6 py-4 font-extrabold text-white disabled:opacity-60">{isSubmitting ? 'Submitting...' : 'Submit Admission Request'}</button>
  </form>;
}
