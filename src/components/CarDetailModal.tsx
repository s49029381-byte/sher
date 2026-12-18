import { useMemo, useState } from 'react';
import { X, Fuel, Gauge, Settings2, Users, CalendarDays, Calculator } from 'lucide-react';
import type { Car, BuyingMethod } from '@/lib/types';
import { formatKm, formatPrice, emiFor } from '@/lib/format';
import InquiryForm from './InquiryForm';

interface Props {
  car: Car;
  onClose: () => void;
}

export default function CarDetailModal({ car, onClose }: Props) {
  const [tab, setTab] = useState<'buy' | 'specs'>('buy');

  const [downPct, setDownPct] = useState(20);
  const [months, setMonths] = useState(60);
  const emi = useMemo(() => emiFor(car.price * (1 - downPct / 100), 9.5, months), [car.price, downPct, months]);

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-start sm:items-center justify-center p-4 overflow-y-auto" onClick={onClose}>
      <div className="bg-white rounded-2xl max-w-3xl w-full my-8 shadow-2xl" onClick={(e) => e.stopPropagation()}>
        <div className="relative">
          <img src={car.image_url} alt={`${car.brand} ${car.name}`} className="w-full h-64 sm:h-80 object-cover rounded-t-2xl" />
          <button onClick={onClose} aria-label="Close" className="absolute top-4 right-4 bg-white/90 hover:bg-white p-2 rounded-full shadow transition-colors">
            <X className="w-5 h-5 text-slate-900" />
          </button>
          <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-slate-900/90 to-transparent p-6 rounded-b-2xl">
            <p className="text-amber-300 text-sm font-semibold uppercase tracking-wide">{car.brand}</p>
            <h2 className="text-2xl sm:text-3xl font-bold text-white">{car.name} <span className="font-normal">{car.model_year}</span></h2>
            <p className="text-amber-300 text-xl font-bold mt-1">{formatPrice(car.price)}</p>
          </div>
        </div>

        <div className="p-6 sm:p-8">
          {car.description && <p className="text-slate-600 leading-relaxed">{car.description}</p>}

          <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 mt-6">
            {[
              { icon: Fuel, label: car.fuel_type },
              { icon: Settings2, label: car.transmission },
              { icon: Gauge, label: formatKm(car.km_driven) },
              { icon: Users, label: `${car.seats} Seater` },
              { icon: CalendarDays, label: car.model_year + ' Model' },
            ].map(({ icon: Icon, label }) => (
              <div key={label} className="bg-slate-50 border border-slate-200 rounded-xl px-3 py-3 text-center">
                <Icon className="w-5 h-5 text-amber-600 mx-auto" />
                <p className="text-xs font-medium text-slate-700 mt-1.5">{label}</p>
              </div>
            ))}
          </div>

          <div className="flex gap-2 mt-6 border-b border-slate-200">
            <button onClick={() => setTab('buy')} className={`px-4 py-2.5 text-sm font-semibold border-b-2 -mb-px transition-colors ${tab === 'buy' ? 'border-amber-500 text-slate-900' : 'border-transparent text-slate-500 hover:text-slate-800'}`}>
              Ways to Buy This Car
            </button>
            <button onClick={() => setTab('specs')} className={`px-4 py-2.5 text-sm font-semibold border-b-2 -mb-px transition-colors flex items-center gap-1.5 ${tab === 'specs' ? 'border-amber-500 text-slate-900' : 'border-transparent text-slate-500 hover:text-slate-800'}`}>
              <Calculator className="w-4 h-4" /> EMI Calculator
            </button>
          </div>

          <div className="mt-6">
            {tab === 'buy' ? (
              <InquiryForm carId={car.id} carLabel={`${car.brand} ${car.name} ${car.model_year}`} compact />
            ) : (
              <div className="space-y-6">
                <div className="bg-slate-50 border border-slate-200 rounded-2xl p-5 grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">Down Payment: {downPct}% ({formatPrice(Math.round(car.price * downPct / 100))})</label>
                    <input type="range" min={10} max={80} step={5} value={downPct} onChange={(e) => setDownPct(Number(e.target.value))} className="w-full accent-amber-500" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">Loan Tenure: {months / 12} years</label>
                    <input type="range" min={12} max={84} step={12} value={months} onChange={(e) => setMonths(Number(e.target.value))} className="w-full accent-amber-500" />
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-3 text-center">
                  <div className="bg-slate-900 text-white rounded-xl py-4">
                    <p className="text-xs text-slate-400">Loan Amount</p>
                    <p className="text-lg font-bold mt-1">{formatPrice(Math.round(car.price * (1 - downPct / 100)))}</p>
                  </div>
                  <div className="bg-amber-400 text-slate-900 rounded-xl py-4">
                    <p className="text-xs font-medium">Monthly EMI</p>
                    <p className="text-2xl font-bold mt-1">₹{emi.toLocaleString('en-IN')}</p>
                  </div>
                  <div className="bg-slate-100 text-slate-900 rounded-xl py-4">
                    <p className="text-xs text-slate-500">Interest Rate</p>
                    <p className="text-lg font-bold mt-1">9.5% p.a.</p>
                  </div>
                </div>
                <p className="text-xs text-slate-500">Indicative only. Final rate depends on your bank and credit profile. Call us and we will arrange finance for you.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
