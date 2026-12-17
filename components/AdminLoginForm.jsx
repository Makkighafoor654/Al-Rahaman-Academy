'use client';
import { useState } from 'react';

export default function AdminLoginForm() {
 const [error,setError]=useState(''); const [loading,setLoading]=useState(false);
 async function submit(e){ e.preventDefault(); setLoading(true); setError(''); const fd=new FormData(e.currentTarget); try { const r=await fetch('/api/admin/login',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({email:fd.get('email'),password:fd.get('password')})}); if(!r.ok) throw new Error('Invalid email or password'); window.location.assign('/admin'); } catch(err){setError(err.message);} finally {setLoading(false);} }
 return <form onSubmit={submit} className="space-y-5"><div><label className="mb-2 block text-sm font-bold" htmlFor="email">Email</label><input id="email" name="email" type="email" required className="focus-ring w-full rounded-lg border border-slate-300 px-4 py-3"/></div><div><label className="mb-2 block text-sm font-bold" htmlFor="password">Password</label><input id="password" name="password" type="password" required className="focus-ring w-full rounded-lg border border-slate-300 px-4 py-3"/></div>{error&&<p role="alert" className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p>}<button disabled={loading} className="w-full rounded-lg bg-[#1D4ED8] px-5 py-3 font-bold text-white disabled:opacity-60">{loading?'Signing in...':'Sign in'}</button></form>
}
