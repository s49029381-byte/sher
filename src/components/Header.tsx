import { Car as CarIcon, Mail, MapPin, Phone, Clock } from 'lucide-react';
import { SITE } from '@/lib/site';

export default function Header() {
  return (
    <header className="bg-slate-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-2 py-3 text-sm">
        <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-6">
          <a href={`tel:${SITE.phone}`} className="flex items-center gap-2 hover:text-amber-300 transition-colors">
            <Phone className="w-4 h-4" />
            <span className="font-semibold">{SITE.phoneDisplay}</span>
          </a>
          <a href={`mailto:${SITE.email}`} className="hidden md:flex items-center gap-2 hover:text-amber-300 transition-colors">
            <Mail className="w-4 h-4" />
            {SITE.email}
          </a>
        </div>
        <div className="flex items-center gap-2 text-slate-300">
          <Clock className="w-4 h-4" />
          <span>{SITE.hours}</span>
        </div>
      </div>
      <nav className="border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <a href="#top" className="flex items-center gap-3">
            <div className="bg-amber-400 p-2 rounded-lg">
              <CarIcon className="w-6 h-6 text-slate-900" />
            </div>
            <div>
              <p className="text-lg font-bold leading-tight">{SITE.name}</p>
              <p className="text-xs text-slate-400">{SITE.tagline}</p>
            </div>
          </a>
          <div className="hidden md:flex items-center gap-8 text-sm font-medium">
            <a href="#cars" className="hover:text-amber-300 transition-colors">Cars for Sale</a>
            <a href="#buying" className="hover:text-amber-300 transition-colors">How to Buy</a>
            <a href="#exchange" className="hover:text-amber-300 transition-colors">Exchange</a>
            <a href="#contact" className="hover:text-amber-300 transition-colors">Contact</a>
          </div>
          <a
            href={`tel:${SITE.phone}`}
            className="bg-amber-400 text-slate-900 px-4 py-2 rounded-lg font-semibold text-sm hover:bg-amber-300 transition-colors"
          >
            Call Now
          </a>
        </div>
      </nav>
    </header>
  );
}
