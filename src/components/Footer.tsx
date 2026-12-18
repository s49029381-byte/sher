import { Car as CarIcon, Mail, MapPin, Phone, Clock } from 'lucide-react';
import { SITE } from '@/lib/site';

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid grid-cols-1 md:grid-cols-3 gap-10">
        <div>
          <div className="flex items-center gap-3 mb-4">
            <div className="bg-amber-400 p-2 rounded-lg">
              <CarIcon className="w-6 h-6 text-slate-900" />
            </div>
            <p className="text-lg font-bold text-white">{SITE.name}</p>
          </div>
          <p className="text-sm leading-relaxed">
            Your trusted family-run dealership for certified pre-owned and new cars. Every car
            inspected, every paper clear, every deal honest.
          </p>
        </div>
        <div>
          <p className="font-semibold text-white mb-4">Quick Links</p>
          <ul className="space-y-2 text-sm">
            <li><a href="#cars" className="hover:text-amber-300 transition-colors">Cars for Sale</a></li>
            <li><a href="#buying" className="hover:text-amber-300 transition-colors">How to Buy</a></li>
            <li><a href="#exchange" className="hover:text-amber-300 transition-colors">Exchange Your Car</a></li>
            <li><a href="#loan" className="hover:text-amber-300 transition-colors">Car Loan &amp; EMI</a></li>
            <li><a href="#contact" className="hover:text-amber-300 transition-colors">Contact Us</a></li>
          </ul>
        </div>
        <div>
          <p className="font-semibold text-white mb-4">Contact</p>
          <ul className="space-y-3 text-sm">
            <li className="flex items-start gap-3">
              <Phone className="w-4 h-4 mt-0.5 text-amber-400" />
              <a href={`tel:${SITE.phone}`} className="hover:text-amber-300 transition-colors">{SITE.phoneDisplay}</a>
            </li>
            <li className="flex items-start gap-3">
              <Mail className="w-4 h-4 mt-0.5 text-amber-400" />
              <a href={`mailto:${SITE.email}`} className="hover:text-amber-300 transition-colors">{SITE.email}</a>
            </li>
            <li className="flex items-start gap-3">
              <MapPin className="w-4 h-4 mt-0.5 text-amber-400" />
              <span>{SITE.address}</span>
            </li>
            <li className="flex items-start gap-3">
              <Clock className="w-4 h-4 mt-0.5 text-amber-400" />
              <span>{SITE.hours}</span>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 text-xs text-slate-500 flex flex-col sm:flex-row justify-between gap-2">
          <p>&copy; {new Date().getFullYear()} {SITE.name}. All rights reserved.</p>
          <p>Cars shown are representative. Prices exclude RTO, insurance and handling.</p>
        </div>
      </div>
    </footer>
  );
}
