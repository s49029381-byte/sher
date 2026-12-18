import { useEffect, useMemo, useState } from 'react';
import { Phone, Search, ShieldCheck, Banknote, Repeat, KeyRound, IndianRupee, Star, Car as CarIcon, MapPin, Loader2 } from 'lucide-react';
import { supabase } from '@/lib/supabase';
import { SITE } from '@/lib/site';
import { formatPrice, emiFor } from '@/lib/format';
import type { Car, BuyingMethod } from '@/lib/types';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import CarCard from '@/components/CarCard';
import CarDetailModal from '@/components/CarDetailModal';
import InquiryForm from '@/components/InquiryForm';
import FloatingContact from '@/components/FloatingContact';

const FUEL_FILTERS = ['All', 'Petrol', 'Diesel', 'CNG', 'Electric'] as const;
const SORT_OPTIONS = [
  { value: 'featured', label: 'Featured First' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'year-desc', label: 'Newest Model First' },
] as const;

export default function App() {
  const [cars, setCars] = useState<Car[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [selectedCar, setSelectedCar] = useState<Car | null>(null);
  const [search, setSearch] = useState('');
  const [fuel, setFuel] = useState<(typeof FUEL_FILTERS)[number]>('All');
  const [maxPrice, setMaxPrice] = useState(7000000);
  const [sort, setSort] = useState<(typeof SORT_OPTIONS)[number]['value']>('featured');

  useEffect(() => {
    supabase
      .from('cars')
      .select('*')
      .then(({ data, error }) => {
        if (error) setLoadError('Could not load cars. Please call us to see the latest stock.');
        else setCars(data ?? []);
        setLoading(false);
      });
  }, []);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    let list = cars.filter((c) => {
      const matchesQ = !q || `${c.brand} ${c.name} ${c.body_type}`.toLowerCase().includes(q);
      const matchesFuel = fuel === 'All' || c.fuel_type === fuel;
      const matchesPrice = c.price <= maxPrice;
      return matchesQ && matchesFuel && matchesPrice;
    });
    list = [...list].sort((a, b) => {
      if (sort === 'price-asc') return a.price - b.price;
      if (sort === 'price-desc') return b.price - a.price;
      if (sort === 'year-desc') return b.model_year - a.model_year;
      return Number(b.featured) - Number(a.featured);
    });
    return list;
  }, [cars, search, fuel, maxPrice, sort]);

  const featured = cars.filter((c) => c.featured);
  const cheapest = cars.length ? Math.min(...cars.map((c) => c.price)) : 0;
  const minEmi = cheapest ? emiFor(cheapest * 0.8, 9.5, 60) : 0;

  const inputCls = 'w-full border border-slate-300 rounded-xl px-4 py-2.5 text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-amber-400 focus:border-transparent transition';

  return (
    <div id="top" className="min-h-screen bg-slate-50 text-slate-900">
      <Header />

      {/* Hero */}
      <section className="relative bg-slate-900 text-white overflow-hidden">
        <img
          src="https://images.pexels.com/photos/18029637/pexels-photo-18029637.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
          alt="Row of premium cars at the dealership"
          className="absolute inset-0 w-full h-full object-cover opacity-30"
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 bg-amber-400/90 text-slate-900 text-sm font-semibold px-4 py-1.5 rounded-full">
              <Star className="w-4 h-4" /> Trusted by 5,000+ happy families
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mt-6">
              Find Your Perfect Car, <span className="text-amber-400">Your Way to Buy It.</span>
            </h1>
            <p className="text-slate-300 text-lg mt-5 leading-relaxed">
              Pay full, take an easy EMI loan, exchange your old car, or book a free test drive -
              every way of buying is right here. Call us anytime at
              <a href={`tel:${SITE.phone}`} className="text-amber-400 font-bold hover:underline"> {SITE.phoneDisplay}</a>
            </p>
            <div className="flex flex-wrap gap-4 mt-8">
              <a href="#cars" className="bg-amber-400 text-slate-900 px-7 py-3.5 rounded-xl font-semibold hover:bg-amber-300 transition-colors">
                Browse Cars
              </a>
              <a href={`tel:${SITE.phone}`} className="border border-white/40 text-white px-7 py-3.5 rounded-xl font-semibold hover:bg-white/10 transition-colors flex items-center gap-2">
                <Phone className="w-5 h-5" /> {SITE.phoneDisplay}
              </a>
            </div>
            <div className="grid grid-cols-3 gap-4 mt-12 max-w-md">
              <div><p className="text-2xl sm:text-3xl font-bold text-amber-400">{cars.length}+</p><p className="text-sm text-slate-300">Cars in Stock</p></div>
              <div><p className="text-2xl sm:text-3xl font-bold text-amber-400">EMI {minEmi ? `₹${minEmi.toLocaleString('en-IN')}` : '₹9,999'}+</p><p className="text-sm text-slate-300">Starting From</p></div>
              <div><p className="text-2xl sm:text-3xl font-bold text-amber-400">150+</p><p className="text-sm text-slate-300">Cars Exchanged</p></div>
            </div>
          </div>
        </div>
      </section>

      {/* Buying methods */}
      <section id="buying" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold">Every Way to Buy a Car</h2>
          <p className="text-slate-600 mt-3">Pick whatever suits you. We handle the paperwork for all of it.</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-10">
          {[
            { icon: Banknote, title: 'Full Payment', desc: 'Pay the complete amount by cash, cheque, UPI or bank transfer and drive home the same day. Instant RC transfer support.' },
            { icon: IndianRupee, title: 'Car Loan / EMI', desc: 'Tie-ups with all major banks. Up to 90% financing, rates from 9.5%, tenures up to 7 years. Loan approved in 48 hours.' },
            { icon: Repeat, title: 'Exchange Your Old Car', desc: 'Bring your current car for a free valuation and get its full value adjusted against your new purchase.' },
            { icon: KeyRound, title: 'Free Test Drive', desc: 'Book a test drive at the showroom or at your doorstep. Try the car before you decide anything.' },
          ].map(({ icon: Icon, title, desc }) => (
            <div key={title} className="bg-white border border-slate-200 rounded-2xl p-6 hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
              <div className="bg-amber-100 w-12 h-12 rounded-xl flex items-center justify-center">
                <Icon className="w-6 h-6 text-amber-600" />
              </div>
              <h3 className="font-bold text-lg mt-4">{title}</h3>
              <p className="text-sm text-slate-600 mt-2 leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Featured */}
      {featured.length > 0 && (
        <section className="bg-white border-y border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
            <h2 className="text-3xl font-bold">Featured Cars</h2>
            <p className="text-slate-600 mt-2">Hand-picked best deals this week.</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-8">
              {featured.slice(0, 4).map((car) => (
                <CarCard key={car.id} car={car} onView={setSelectedCar} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* All cars + filters */}
      <section id="cars" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="text-3xl font-bold">All Cars for Sale</h2>
        <div className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 mt-6 grid grid-cols-1 md:grid-cols-12 gap-4 items-end">
          <div className="md:col-span-5 relative">
            <Search className="w-5 h-5 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
            <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search brand, model..." className={`${inputCls} pl-12`} />
          </div>
          <div className="md:col-span-3">
            <div className="flex gap-1.5 flex-wrap">
              {FUEL_FILTERS.map((f) => (
                <button key={f} onClick={() => setFuel(f)} className={`px-3.5 py-2 rounded-xl text-sm font-medium transition-colors ${fuel === f ? 'bg-slate-900 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`}>
                  {f}
                </button>
              ))}
            </div>
          </div>
          <div className="md:col-span-2">
            <label className="block text-xs font-medium text-slate-500 mb-1">Budget up to {formatPrice(maxPrice)}</label>
            <input type="range" min={500000} max={7000000} step={100000} value={maxPrice} onChange={(e) => setMaxPrice(Number(e.target.value))} className="w-full accent-amber-500" />
          </div>
          <div className="md:col-span-2">
            <label className="block text-xs font-medium text-slate-500 mb-1">Sort by</label>
            <select value={sort} onChange={(e) => setSort(e.target.value as typeof sort)} className={inputCls}>
              {SORT_OPTIONS.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
            </select>
          </div>
        </div>

        {loading ? (
          <div className="flex justify-center py-20"><Loader2 className="w-8 h-8 animate-spin text-amber-500" /></div>
        ) : loadError ? (
          <div className="text-center py-16">
            <CarIcon className="w-12 h-12 text-slate-300 mx-auto" />
            <p className="text-slate-600 mt-4">{loadError}</p>
            <a href={`tel:${SITE.phone}`} className="text-amber-600 font-semibold mt-2 inline-block">Call {SITE.phoneDisplay}</a>
          </div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-16">
            <CarIcon className="w-12 h-12 text-slate-300 mx-auto" />
            <p className="text-slate-600 mt-4">No cars match your filters. Try widening the budget or call us - new stock arrives weekly.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mt-8">
            {filtered.map((car) => <CarCard key={car.id} car={car} onView={setSelectedCar} />)}
          </div>
        )}
      </section>

      {/* Exchange */}
      <section id="exchange" className="bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <span className="text-amber-400 font-semibold uppercase tracking-wide text-sm">Exchange Program</span>
            <h2 className="text-3xl sm:text-4xl font-bold mt-3">Old Car In, New Car Out</h2>
            <ul className="mt-6 space-y-4 text-slate-300">
              {[
                'Free 20-minute valuation at our showroom or at your home',
                'Instant quote valid for 7 days - no obligation to buy',
                'Full value adjusted as down payment, or reduce your EMI',
                'We handle RC transfer, NOC and all RTO paperwork',
              ].map((point) => (
                <li key={point} className="flex items-start gap-3">
                  <ShieldCheck className="w-5 h-5 text-amber-400 mt-0.5 shrink-0" /> {point}
                </li>
              ))}
            </ul>
            <a href={`tel:${SITE.phone}`} className="inline-flex items-center gap-2 bg-amber-400 text-slate-900 px-6 py-3 rounded-xl font-semibold mt-8 hover:bg-amber-300 transition-colors">
              <Phone className="w-5 h-5" /> Get Free Valuation - {SITE.phoneDisplay}
            </a>
          </div>
          <div className="bg-white rounded-2xl p-6 sm:p-8 text-slate-900 shadow-2xl">
            <h3 className="font-bold text-xl mb-5">Tell Us About Your Old Car</h3>
            <InquiryForm defaultMethod="Exchange Your Old Car" compact />
          </div>
        </div>
      </section>

      {/* Loan / EMI banner + contact */}
      <section id="loan" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
        <div>
          <span className="text-amber-600 font-semibold uppercase tracking-wide text-sm">Finance Desk</span>
          <h2 className="text-3xl sm:text-4xl font-bold mt-3">Easy Car Loans, Zero Hassle</h2>
          <p className="text-slate-600 mt-4 leading-relaxed">
            We work with HDFC, ICICI, SBI, Axis and Bajaj Finserv so you get the best rate without
            running from bank to bank. Most loans are approved within 48 hours with just your
            Aadhaar, PAN and bank statement.
          </p>
          <div className="grid grid-cols-2 gap-4 mt-8">
            {[
              { k: '90%', v: 'Maximum financing of car value' },
              { k: '9.5%', v: 'Interest rates starting from' },
              { k: '7 yrs', v: 'Longest tenure available' },
              { k: '48 hrs', v: 'Typical approval time' },
            ].map(({ k, v }) => (
              <div key={k} className="bg-white border border-slate-200 rounded-2xl p-5">
                <p className="text-2xl font-bold text-amber-600">{k}</p>
                <p className="text-sm text-slate-600 mt-1">{v}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8">
          <h3 className="font-bold text-xl mb-5">Request a Callback About Finance</h3>
          <InquiryForm defaultMethod="Car Loan / EMI" compact />
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="bg-white border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div>
            <h2 className="text-3xl font-bold">Visit or Call Us</h2>
            <p className="text-slate-600 mt-3">Walk in any day of the week - the chai is on us.</p>
            <div className="mt-8 space-y-5">
              <a href={`tel:${SITE.phone}`} className="flex items-center gap-4 bg-amber-50 border border-amber-200 rounded-2xl p-5 hover:bg-amber-100 transition-colors">
                <div className="bg-amber-400 p-3 rounded-xl"><Phone className="w-6 h-6 text-slate-900" /></div>
                <div>
                  <p className="text-xs font-semibold text-amber-700 uppercase">Call or WhatsApp</p>
                  <p className="text-xl font-bold">{SITE.phoneDisplay}</p>
                </div>
              </a>
              <div className="flex items-start gap-4 border border-slate-200 rounded-2xl p-5">
                <div className="bg-slate-100 p-3 rounded-xl"><MapPin className="w-6 h-6 text-slate-700" /></div>
                <div>
                  <p className="text-xs font-semibold text-slate-500 uppercase">Showroom Address</p>
                  <p className="font-medium mt-1">{SITE.address}</p>
                  <p className="text-sm text-slate-500 mt-1">{SITE.hours}</p>
                </div>
              </div>
            </div>
          </div>
          <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 sm:p-8">
            <h3 className="font-bold text-xl mb-5">Send Us a Message</h3>
            <InquiryForm compact />
          </div>
        </div>
      </section>

      <Footer />
      {selectedCar && <CarDetailModal car={selectedCar} onClose={() => setSelectedCar(null)} />}
      <FloatingContact />
    </div>
  );
}
