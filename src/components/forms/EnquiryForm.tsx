'use client';
import { useRef, useState } from 'react';
import { enquirySchema } from '@/lib/enquiry-schema';
import { publishedJourneys } from '@/data/journeys';

interface Defaults { journey?: string; message?: string }
type Errors = Partial<Record<string, string>>;
const uid = () => (globalThis.crypto?.randomUUID?.() ?? `${Date.now()}-${Math.random().toString(36).slice(2)}`);

export function EnquiryForm({ defaults = {} }: { defaults?: Defaults }) {
  const [vals, setVals] = useState({
    name: '', email: '', contactMethod: 'email', phone: '', travelWhen: '', adults: '2', children: '0',
    journey: defaults.journey ?? '', budget: '', message: defaults.message ?? '', consent: false, website: '',
  });
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<'idle' | 'sending' | 'done' | 'error'>('idle');
  const [serverMsg, setServerMsg] = useState('');
  const startedAt = useRef(Date.now());
  const submissionId = useRef(uid());
  const set = (k: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setVals((v) => ({ ...v, [k]: e.target.type === 'checkbox' ? (e.target as HTMLInputElement).checked : e.target.value }));

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (status === 'sending') return; // duplicate-submit guard
    const payload = { ...vals, startedAt: startedAt.current, submissionId: submissionId.current };
    const parsed = enquirySchema.safeParse(payload);
    if (!parsed.success) {
      const f: Errors = {}; parsed.error.issues.forEach((i) => { f[String(i.path[0])] ??= i.message; });
      setErrors(f); setStatus('idle');
      document.getElementById(`f-${Object.keys(f)[0]}`)?.focus();
      return;
    }
    setErrors({}); setStatus('sending'); setServerMsg('');
    try {
      const res = await fetch('/api/enquiry', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(parsed.data) });
      const json = await res.json().catch(() => ({}));
      if (res.ok && json.ok) { setStatus('done'); submissionId.current = uid(); return; }
      if (json.fields) setErrors(Object.fromEntries(Object.entries(json.fields).map(([k, v]) => [k, (v as string[])[0]])));
      setServerMsg(json.error ?? 'Something went wrong.'); setStatus('error');
    } catch {
      setServerMsg('We could not reach the server. Your details are still here, so please try again.'); setStatus('error');
    }
  }

  if (status === 'done') return (
    <div className="form success" role="status">
      <h3 className="h3">Your journey begins here.</h3>
      <p>Thank you for sharing your travel plans. Your enquiry has been received, and a travel designer will be in touch.</p>
    </div>
  );

  const F = ({ id, label, children }: { id: string; label: string; children: React.ReactNode }) => (
    <div className="field" data-error={!!errors[id]}>
      <label htmlFor={`f-${id}`}>{label}</label>{children}
      {errors[id] && <span className="err" id={`e-${id}`} role="alert">{errors[id]}</span>}
    </div>
  );
  const a = (id: string) => ({ id: `f-${id}`, 'aria-invalid': !!errors[id], 'aria-describedby': errors[id] ? `e-${id}` : undefined });

  return (
    <form className="form" onSubmit={submit} noValidate aria-label="Private travel enquiry">
      {status === 'error' && <div className="banner" role="alert">{serverMsg}</div>}
      <F id="name" label="Full name"><input {...a('name')} autoComplete="name" value={vals.name} onChange={set('name')} /></F>
      <div className="form__row">
        <F id="email" label="Email address"><input {...a('email')} type="email" autoComplete="email" value={vals.email} onChange={set('email')} /></F>
        <F id="contactMethod" label="Preferred contact">
          <select {...a('contactMethod')} value={vals.contactMethod} onChange={set('contactMethod')}>
            <option value="email">Email</option><option value="phone">Phone call</option><option value="whatsapp">WhatsApp</option>
          </select>
        </F>
      </div>
      {vals.contactMethod !== 'email' && <F id="phone" label="Phone or WhatsApp number"><input {...a('phone')} type="tel" autoComplete="tel" value={vals.phone} onChange={set('phone')} /></F>}
      <F id="travelWhen" label="Travel dates or approximate month"><input {...a('travelWhen')} value={vals.travelWhen} onChange={set('travelWhen')} placeholder="e.g. February, flexible" /></F>
      <div className="form__row">
        <F id="adults" label="Adults"><input {...a('adults')} type="number" min={1} max={30} inputMode="numeric" value={vals.adults} onChange={set('adults')} /></F>
        <F id="children" label="Children"><input {...a('children')} type="number" min={0} max={20} inputMode="numeric" value={vals.children} onChange={set('children')} /></F>
      </div>
      <F id="journey" label="Preferred journey">
        <select {...a('journey')} value={vals.journey} onChange={set('journey')}>
          <option value="">Not sure yet</option>
          {publishedJourneys.map((j) => <option key={j.id} value={j.id}>{j.name}</option>)}
          <option value="bespoke">Something entirely bespoke</option>
        </select>
      </F>
      <F id="budget" label="Approximate budget per person (optional)"><input {...a('budget')} value={vals.budget} onChange={set('budget')} placeholder="Or: I'd like your recommendation" /></F>
      <F id="message" label="Special requests"><textarea {...a('message')} value={vals.message} onChange={set('message')} /></F>
      <div className="hp" aria-hidden="true"><label>Website<input tabIndex={-1} autoComplete="off" value={vals.website} onChange={set('website')} /></label></div>
      <div className="field" data-error={!!errors.consent}>
        <label className="check" style={{ textTransform: 'none', letterSpacing: 0, fontWeight: 400, color: 'var(--text-secondary)', fontSize: '.88rem' }}>
          <input id="f-consent" type="checkbox" checked={vals.consent} onChange={set('consent')} aria-describedby={errors.consent ? 'e-consent' : undefined} />
          I agree that Zeylanique may use these details to reply to my enquiry.
        </label>
        {errors.consent && <span className="err" id="e-consent" role="alert">{errors.consent}</span>}
      </div>
      <button type="submit" className="btn btn--primary" disabled={status === 'sending'} aria-busy={status === 'sending'}>
        {status === 'sending' ? 'Sending…' : 'Request My Journey'}
      </button>
      <p className="note">No obligation. A travel designer will reply personally.</p>
    </form>
  );
}
