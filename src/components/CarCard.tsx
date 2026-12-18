import { Fuel, Gauge, Calendar, Settings2, Users } from 'lucide-react';
import { formatKm, formatPrice } from '@/lib/format';
import type { Car } from '@/lib/types';

interface Props {
  car: Car;
  onView: (car: Car) => void;
}

export default function CarCard({ car, onView }: Props) {
  return (
    <div className="bg-white rounded-2xl overflow-hidden shadow-sm border border-slate-200 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col">
      <div className="relative h-52 overflow-hidden bg-slate-100">
        <img
          src={car.image_url}
          alt={`${car.brand} ${car.name}`}
          loading="lazy"
          className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
        />
        {car.condition === 'New' && (
          <span className="absolute top-3 left-3 bg-emerald-600 text-white text-xs font-semibold px-3 py-1 rounded-full">
            NEW
          </span>
        )}
        <span className="absolute top-3 right-3 bg-slate-900/80 backdrop-blur text-white text-sm font-bold px-3 py-1 rounded-full">
          {formatPrice(car.price)}
        </span>
      </div>
      <div className="p-5 flex flex-col flex-1">
        <p className="text-xs font-semibold text-amber-600 uppercase tracking-wide">{car.brand}</p>
        <h3 className="text-lg font-bold text-slate-900 mt-1">
          {car.name} <span className="font-normal text-slate-500">{car.model_year}</span>
        </h3>
        <div className="grid grid-cols-2 gap-x-4 gap-y-2 mt-4 text-sm text-slate-600">
          <span className="flex items-center gap-2"><Fuel className="w-4 h-4 text-slate-400" />{car.fuel_type}</span>
          <span className="flex items-center gap-2"><Settings2 className="w-4 h-4 text-slate-400" />{car.transmission}</span>
          <span className="flex items-center gap-2"><Gauge className="w-4 h-4 text-slate-400" />{formatKm(car.km_driven)}</span>
          <span className="flex items-center gap-2"><Users className="w-4 h-4 text-slate-400" />{car.seats} Seater</span>
        </div>
        <button
          onClick={() => onView(car)}
          className="mt-5 w-full bg-slate-900 text-white py-2.5 rounded-xl font-semibold hover:bg-slate-700 transition-colors flex items-center justify-center gap-2"
        >
          <Calendar className="w-4 h-4" />
          View &amp; Buy
        </button>
      </div>
    </div>
  );
}
