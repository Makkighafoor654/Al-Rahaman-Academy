'use client';
import { useEffect, useState } from 'react';
const emptySettings = { azadPhone: '03464110855', muzammalPhone: '03126156370', classStartText: '', announcement: '' };

export default function SettingsPage() {
	const [data, setData] = useState(emptySettings);
	const [adminEmail, setAdminEmail] = useState('');
	const [newPassword, setNewPassword] = useState('');
	const [saved, setSaved] = useState(false);
	const [error, setError] = useState('');
	const [saving, setSaving] = useState(false);

	useEffect(() => {
		fetch('/api/admin/settings')
			.then(async (response) => {
				if (!response.ok) throw new Error('Unable to load settings');
				return response.json();
			})
			.then((result) => {
				setData({ ...emptySettings, ...result.siteSettings });
				setAdminEmail(result.adminEmail || '');
			})
			.catch((loadError) => setError(loadError.message));
	}, []);

	async function submit(event) {
		event.preventDefault();
		setSaving(true);
		setSaved(false);
		setError('');
		try {
			const response = await fetch('/api/admin/settings', {
				method: 'PUT',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify({ ...data, adminEmail, newPassword }),
			});
			const result = await response.json();
			if (!response.ok) throw new Error(result.error || 'Unable to save settings');
			setAdminEmail(result.adminEmail);
			setNewPassword('');
			setSaved(true);
		} catch (saveError) {
			setError(saveError.message);
		} finally {
			setSaving(false);
		}
	}

	const inputClass = 'w-full rounded-lg border border-slate-300 px-4 py-3';

	return <>
		<h1 className="mb-6 text-2xl font-extrabold text-[#0B2A6F]">Settings</h1>
		<form onSubmit={submit} className="max-w-2xl space-y-8 rounded-lg border bg-white p-6 card-shadow">
			<section className="grid gap-5">
				<h2 className="text-lg font-bold text-[#0B2A6F]">Academy Details</h2>
				<label><span className="mb-2 block text-sm font-bold">Announcement Banner</span><input value={data.announcement || ''} onChange={(event) => setData({ ...data, announcement: event.target.value })} className={inputClass} /></label>
				<label><span className="mb-2 block text-sm font-bold">Azad Sahib Phone</span><input value={data.azadPhone || ''} onChange={(event) => setData({ ...data, azadPhone: event.target.value })} className={inputClass} /></label>
				<label><span className="mb-2 block text-sm font-bold">Muzammal Ali Phone</span><input value={data.muzammalPhone || ''} onChange={(event) => setData({ ...data, muzammalPhone: event.target.value })} className={inputClass} /></label>
				<label><span className="mb-2 block text-sm font-bold">Class Start Text</span><textarea rows="3" value={data.classStartText || ''} onChange={(event) => setData({ ...data, classStartText: event.target.value })} className={inputClass} /></label>
			</section>
			<section className="grid gap-5 border-t pt-6">
				<div><h2 className="text-lg font-bold text-[#0B2A6F]">Admin Login</h2><p className="mt-1 text-sm text-slate-500">The password is stored as a secure hash and cannot be viewed here.</p></div>
				<label><span className="mb-2 block text-sm font-bold">Admin Email</span><input type="email" required value={adminEmail} onChange={(event) => setAdminEmail(event.target.value)} className={inputClass} /></label>
				<label><span className="mb-2 block text-sm font-bold">New Password</span><input type="password" autoComplete="new-password" minLength={12} value={newPassword} onChange={(event) => setNewPassword(event.target.value)} placeholder="Leave blank to keep current password" className={inputClass} /><span className="mt-1 block text-xs text-slate-500">Use at least 12 characters. Leave blank to keep the current password.</span></label>
			</section>
			{error && <p role="alert" className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p>}
			{saved && <p role="status" className="text-sm font-bold text-[#1D4ED8]">Settings saved.</p>}
			<button disabled={saving} className="rounded-lg bg-[#1D4ED8] px-5 py-3 font-bold text-white disabled:opacity-60">{saving ? 'Saving...' : 'Save Settings'}</button>
		</form>
	</>;
}
