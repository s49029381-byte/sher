import { Phone, MessageCircle } from 'lucide-react';
import { SITE } from '@/lib/site';

export default function FloatingContact() {
  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col gap-3">
      <a
        href={`https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent('Hi, I saw your car website and want to know more about buying a car.')}`}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat on WhatsApp"
        className="bg-emerald-500 hover:bg-emerald-400 text-white p-3.5 rounded-full shadow-lg transition-colors"
      >
        <MessageCircle className="w-6 h-6" />
      </a>
      <a
        href={`tel:${SITE.phone}`}
        aria-label={`Call ${SITE.phoneDisplay}`}
        className="bg-amber-400 hover:bg-amber-300 text-slate-900 p-3.5 rounded-full shadow-lg transition-colors animate-pulse"
      >
        <Phone className="w-6 h-6" />
      </a>
    </div>
  );
}
