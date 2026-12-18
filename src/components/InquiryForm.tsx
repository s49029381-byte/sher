import { useState } from 'react';
import { CheckCircle2, Loader2, Send, AlertCircle } from 'lucide-react';
import { supabase } from '@/lib/supabase';
import { BUYING_METHODS, type BuyingMethod } from '@/lib/types';
import { SITE } from '@/lib/site';

interface Props {
  carId?: string | null;
  carLabel?: string;
  defaultMethod?: BuyingMethod;
  onDone?: () => void;
  compact?: boolean;
}

type Status = 'idle' | 'sending' | 'done' | 'error';

export default function InquiryForm({ carId, carLabel, defaultMethod = 'General', onDone, compact }: Props) {
  const [method, setMethod] = useState<BuyingMethod>(defaultMethod);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<Status>('idle');

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus('sending');
    const { error } = await supabase.from('inquiries').insert({
      car_id: carId ?? null,
      buying_method: method,
      name,
      phone,
      email: email || null,
      message: message || null,
    });
    if (error) {
      setStatus('error');
      return;
    }
    setStatus('done');
    setName(''); setPhone(''); setEmail(''); setMessage('');
  }

  if (status === 'done') {
    return (
      <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-8 text-center">
        <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
        <h3 className="text-xl font-bold text-emerald-900 mt-4">Request Received!</h3>
        <p className="text-emerald-800 mt-2">
          Thank you, our team will call you back shortly on {SITE.phoneDisplay}.
        </p>
        <button
          onClick={() => { setStatus('idle'); onDone?.(); }}
          className="mt-6 bg-emerald-600 text-white px-6 py-2.5 rounded-xl font-semibold hover:bg-emerald-500 transition-colors"
        >
          Done
        </button>
      </div>
    );
  }

  const inputCls = 'w-full border border-slate-300 rounded-xl px-4 py-2.5 text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-amber-400 focus:border-transparent transition';

  return (
    <form onSubmit={handleSubmit} className={compact ? 'space-y-4' : 'space-y-5'}>
      {carLabel && (
        <p className="text-sm font-semibold text-slate-700 bg-amber-50 border border-amber-200 rounded-xl px-4 py-2.5">
          Interested in: {carLabel}
        </p>
      )}

      <div>
        <label className="block text-sm font-medium text-slate-700 mb-2">I want to</label>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
          {BUYING_METHODS.map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => setMethod(m)}
              className={`text-sm px-3 py-2 rounded-xl border font-medium transition-colors ${
                method === m
                  ? 'bg-amber-400 border-amber-400 text-slate-900'
                  : 'bg-white border-slate-300 text-slate-600 hover:border-amber-400'
              }`}
            >
              {m}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Your Name *</label>
          <input required value={name} onChange={(e) => setName(e.target.value)} placeholder="Full name" className={inputCls} />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Phone Number *</label>
          <input
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value.replace(/[^\d+\s-]/g, ''))}
            placeholder="10-digit mobile number"
            inputMode="tel"
            className={inputCls}
          />
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-700 mb-1">Email (optional)</label>
        <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" className={inputCls} />
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-700 mb-1">Message (optional)</label>
        <textarea
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          rows={3}
          placeholder={
            method === 'Exchange Your Old Car'
              ? 'Tell us about your current car - make, model, year, km driven'
              : method === 'Car Loan / EMI'
              ? 'Down payment you prefer, monthly EMI budget, etc.'
              : 'Anything you want to ask us'
          }
          className={inputCls}
        />
      </div>

      {status === 'error' && (
        <p className="flex items-center gap-2 text-sm text-red-700 bg-red-50 border border-red-200 rounded-xl px-4 py-2.5">
          <AlertCircle className="w-4 h-4" />
          Something went wrong. Please call us directly at {SITE.phoneDisplay}.
        </p>
      )}

      <button
        type="submit"
        disabled={status === 'sending'}
        className="w-full bg-slate-900 text-white py-3 rounded-xl font-semibold hover:bg-slate-700 transition-colors disabled:opacity-60 flex items-center justify-center gap-2"
      >
        {status === 'sending'
          ? <Loader2 className="w-5 h-5 animate-spin" />
          : <Send className="w-4 h-4" />}
        {status === 'sending' ? 'Sending...' : 'Submit Request'}
      </button>
    </form>
  );
}
