import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Phone,
  PhoneCall,
  Zap,
  Wrench,
  Lightbulb,
  ToggleLeft,
  Plug,
  PanelTop,
  Fan,
  BatteryCharging,
  Cable,
  SearchCheck,
  MapPin,
  ChevronDown,
  Star,
  ExternalLink,
} from 'lucide-react';
import { PHONE_DISPLAY, PHONE_TEL, MAPS_SHARE_URL, MAPS_EMBED_URL, BUSINESS_ADDRESS, RATING, REVIEW_COUNT } from '../data/business';
import type { Service, Faq } from '../data/services';
import type { ServiceArea } from '../data/serviceAreas';

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  wrench: Wrench,
  zap: Zap,
  toggle: ToggleLeft,
  panel: PanelTop,
  plug: Plug,
  lightbulb: Lightbulb,
  fan: Fan,
  ev: BatteryCharging,
  wires: Cable,
  inspect: SearchCheck,
};

export function ServiceIcon({ icon, className = 'w-6 h-6' }: { icon: string; className?: string }) {
  const Icon = iconMap[icon] ?? Zap;
  return <Icon className={className} />;
}

export function SectionHeading({
  eyebrow,
  title,
  sub,
  center = true,
}: {
  eyebrow?: string;
  title: string;
  sub?: string;
  center?: boolean;
}) {
  return (
    <div className={`max-w-3xl ${center ? 'mx-auto text-center' : ''} mb-12`}>
      {eyebrow && (
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-yellow-400/10 border border-yellow-400/30 text-yellow-400 text-xs font-bold tracking-wide uppercase mb-3">
          <Zap className="w-3.5 h-3.5 fill-yellow-400" />
          {eyebrow}
        </div>
      )}
      <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight leading-tight mb-4">{title}</h2>
      {sub && <p className="text-slate-400 text-base sm:text-lg leading-relaxed">{sub}</p>}
    </div>
  );
}

export function CallCta({
  heading = 'Need Electrical Help? Let\u2019s Talk.',
  sub = 'Call Milton The Electrician today to discuss your electrical service needs.',
}: {
  heading?: string;
  sub?: string;
}) {
  return (
    <section className="py-16 sm:py-20 relative overflow-hidden border-t border-slate-800/80">
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-[600px] h-[300px] bg-yellow-400/10 rounded-full blur-[140px]" />
      </div>
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight leading-tight mb-5">
          {heading.split('Let\u2019s Talk.')[0]}
          <span className="text-yellow-400">{'Let\u2019s Talk.'}</span>
        </h2>
        <p className="text-slate-300 text-lg sm:text-xl max-w-2xl mx-auto mb-9 leading-relaxed">{sub}</p>
        <a
          href={PHONE_TEL}
          className="inline-flex items-center justify-center gap-3 px-9 py-4.5 sm:px-10 sm:py-5 rounded-2xl bg-yellow-400 text-slate-950 font-black text-lg sm:text-2xl tracking-tight shadow-2xl shadow-yellow-400/20 hover:bg-yellow-300 hover:scale-[1.03] active:scale-95 transition-all group"
        >
          <PhoneCall className="w-6 h-6 sm:w-7 sm:h-7 fill-slate-950 group-hover:rotate-12 transition-transform" />
          Call (424) 512-1540
        </a>
        <p className="text-slate-400 text-xs sm:text-sm mt-5">
          Speak directly with Milton about your electrical project in Los Angeles.
        </p>
      </div>
    </section>
  );
}

export function FaqAccordion({ faqs }: { faqs: Faq[] }) {
  const [openIdx, setOpenIdx] = useState<number | null>(0);
  return (
    <div className="space-y-3">
      {faqs.map((faq, i) => (
        <div
          key={i}
          className="rounded-xl bg-slate-900/80 border border-slate-800 overflow-hidden hover:border-yellow-400/30 transition-colors"
        >
          <button
            onClick={() => setOpenIdx(openIdx === i ? null : i)}
            className="w-full flex items-center justify-between gap-4 px-5 sm:px-6 py-4 text-left"
            aria-expanded={openIdx === i}
          >
            <span className="font-bold text-white text-sm sm:text-base">{faq.q}</span>
            <ChevronDown
              className={`w-5 h-5 text-yellow-400 shrink-0 transition-transform ${openIdx === i ? 'rotate-180' : ''}`}
            />
          </button>
          {openIdx === i && (
            <div className="px-5 sm:px-6 pb-5 text-slate-300 text-sm sm:text-base leading-relaxed">{faq.a}</div>
          )}
        </div>
      ))}
    </div>
  );
}

export function GoogleMap() {
  return (
    <div className="rounded-2xl overflow-hidden border border-slate-800 shadow-xl">
      <iframe
        title="Milton The Electrician — 5151 W Pico Blvd #335, Los Angeles, CA 90019"
        src={MAPS_EMBED_URL}
        width="100%"
        height="380"
        style={{ border: 0 }}
        loading="lazy"
        allowFullScreen
        referrerPolicy="no-referrer-when-downgrade"
      />
      <div className="bg-slate-900 px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-start gap-2.5">
          <MapPin className="w-4 h-4 text-yellow-400 shrink-0 mt-0.5" />
          <span className="text-slate-300 text-sm">{BUSINESS_ADDRESS}</span>
        </div>
        <a
          href={MAPS_SHARE_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-sm font-bold text-yellow-400 hover:text-yellow-300 shrink-0"
        >
          Get Directions <ExternalLink className="w-3.5 h-3.5" />
        </a>
      </div>
    </div>
  );
}

export function RatingBadge() {
  return (
    <div className="flex flex-wrap items-center gap-x-6 gap-y-3 justify-center">
      <div className="flex items-center gap-2.5 px-4 py-2.5 rounded-xl bg-slate-900/80 border border-slate-700">
        <div className="flex" aria-label={`${RATING} out of 5 stars`}>
          {[...Array(5)].map((_, i) => (
            <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
          ))}
        </div>
        <div className="text-sm">
          <span className="text-white font-black">{RATING.toFixed(1)}</span>
          <span className="text-slate-400"> Google Rating</span>
        </div>
      </div>
      <div className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900/80 border border-slate-700 text-sm">
        <span className="text-white font-black">{REVIEW_COUNT}</span>
        <span className="text-slate-400">Google Reviews</span>
      </div>
      <div className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900/80 border border-slate-700 text-sm">
        <MapPin className="w-4 h-4 text-yellow-400" />
        <span className="text-slate-400">Los Angeles, CA</span>
      </div>
    </div>
  );
}

export function ServiceCard({ service }: { service: Service }) {
  return (
    <Link
      to={`/${service.slug}`}
      className="group relative bg-slate-900/80 rounded-2xl overflow-hidden border border-slate-800 hover:border-yellow-400/50 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-yellow-400/5 flex flex-col p-6"
    >
      <div className="w-12 h-12 rounded-xl bg-slate-950 border border-yellow-400/40 text-yellow-400 flex items-center justify-center mb-4 group-hover:bg-yellow-400 group-hover:text-slate-950 transition-colors">
        <ServiceIcon icon={service.icon} />
      </div>
      <h3 className="text-lg font-bold text-white mb-2 group-hover:text-yellow-400 transition-colors">{service.name}</h3>
      <p className="text-slate-400 text-sm leading-relaxed mb-4 flex-1">
        {service.intro.split('.')[0]}.
      </p>
      <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-yellow-400">
        {service.shortName} in Los Angeles
      </span>
    </Link>
  );
}

export function AreaCard({ area }: { area: ServiceArea }) {
  return (
    <Link
      to={`/${area.slug}`}
      className="group bg-slate-900/80 rounded-2xl border border-slate-800 hover:border-yellow-400/50 transition-all duration-300 hover:-translate-y-1 p-6 flex items-center gap-4"
    >
      <div className="w-11 h-11 rounded-xl bg-slate-950 border border-yellow-400/40 text-yellow-400 flex items-center justify-center shrink-0 group-hover:bg-yellow-400 group-hover:text-slate-950 transition-colors">
        <MapPin className="w-5 h-5" />
      </div>
      <div>
        <h3 className="font-bold text-white group-hover:text-yellow-400 transition-colors">Electrician in {area.name}</h3>
        <p className="text-slate-400 text-sm">Professional electrical services in {area.name}, CA</p>
      </div>
    </Link>
  );
}

export function PageHero({
  h1,
  sub,
  breadcrumbs,
  children,
}: {
  h1: string;
  sub?: string;
  breadcrumbs: { name: string; to?: string }[];
  children?: React.ReactNode;
}) {
  return (
    <section className="relative bg-slate-950 border-b border-slate-800 overflow-hidden">
      <div
        className="absolute inset-0 opacity-[0.07] pointer-events-none"
        style={{
          backgroundImage: 'radial-gradient(circle at 1px 1px, #facc15 1px, transparent 0)',
          backgroundSize: '36px 36px',
        }}
      />
      <div className="absolute -top-24 right-0 w-96 h-96 bg-yellow-400/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 relative z-10">
        <nav aria-label="Breadcrumb" className="mb-6">
          <ol className="flex flex-wrap items-center gap-1.5 text-xs sm:text-sm">
            {breadcrumbs.map((item, i) => (
              <li key={i} className="flex items-center gap-1.5">
                {i > 0 && <span className="text-slate-600">/</span>}
                {item.to ? (
                  <Link to={item.to} className="text-slate-400 hover:text-yellow-400 transition-colors">
                    {item.name}
                  </Link>
                ) : (
                  <span className="text-yellow-400 font-semibold">{item.name}</span>
                )}
              </li>
            ))}
          </ol>
        </nav>
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-white tracking-tight leading-tight max-w-4xl mb-4">
          {h1}
        </h1>
        {sub && <p className="text-slate-300 text-base sm:text-lg leading-relaxed max-w-3xl">{sub}</p>}
        {children}
        <div className="mt-8 flex flex-col sm:flex-row gap-3">
          <a
            href={PHONE_TEL}
            className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-xl bg-yellow-400 text-slate-950 font-extrabold text-base shadow-lg shadow-yellow-400/20 hover:bg-yellow-300 hover:scale-[1.02] active:scale-95 transition-all"
          >
            <Phone className="w-5 h-5 fill-slate-950" />
            Call ({PHONE_DISPLAY.slice(1, 4)}) {PHONE_DISPLAY.slice(5, 8)}-{PHONE_DISPLAY.slice(9)}
          </a>
          <Link
            to="/contact"
            className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-xl bg-slate-900 border border-slate-700 text-white font-bold text-base hover:border-yellow-400/50 hover:text-yellow-400 transition-colors"
          >
            Schedule Electrical Service
          </Link>
        </div>
      </div>
    </section>
  );
}
