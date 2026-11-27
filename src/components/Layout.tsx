import { Link } from 'react-router-dom';
import { Phone, Zap, MapPin, Clock, ChevronDown } from 'lucide-react';
import { useState } from 'react';
import { PHONE_DISPLAY, PHONE_TEL, BUSINESS_ADDRESS } from '../data/business';
import { services } from '../data/services';
import { serviceAreas } from '../data/serviceAreas';

function Logo() {
  return (
    <Link to="/" className="flex items-center gap-2.5 group shrink-0" aria-label="Milton The Electrician — Home">
      <div className="w-9 h-9 rounded-lg bg-yellow-400 text-slate-950 flex items-center justify-center font-black shadow-md shadow-yellow-400/20 group-hover:scale-105 transition-transform">
        <Zap className="w-5 h-5 fill-slate-950" />
      </div>
      <div className="leading-none">
        <span className="text-lg sm:text-xl font-black tracking-tight text-white block">
          Milton <span className="text-yellow-400">The Electrician</span>
        </span>
        <span className="text-[10px] uppercase tracking-widest text-slate-400 font-semibold block mt-0.5">
          Los Angeles, CA
        </span>
      </div>
    </Link>
  );
}

function Dropdown({ label, to, children }: { label: string; to: string; children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  return (
    <div
      className="relative"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <Link
        to={to}
        className="flex items-center gap-1 text-sm font-semibold text-slate-200 hover:text-yellow-400 py-2 transition-colors"
        onFocus={() => setOpen(true)}
        onBlur={() => setOpen(false)}
      >
        {label}
        <ChevronDown className={`w-3.5 h-3.5 transition-transform ${open ? 'rotate-180' : ''}`} />
      </Link>
      {open && (
        <div className="absolute left-1/2 -translate-x-1/2 top-full pt-1 z-50">
          <div className="w-72 max-h-[70vh] overflow-y-auto rounded-xl bg-slate-900 border border-slate-700 shadow-2xl shadow-black/50 py-2">
            {children}
          </div>
        </div>
      )}
    </div>
  );
}

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);

  return (
    <header className="sticky top-0 z-50 bg-slate-950/95 backdrop-blur-md border-b border-slate-800 shadow-lg shadow-black/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20 gap-4">
          <Logo />

          <nav className="hidden lg:flex items-center gap-6" aria-label="Primary">
            <Link to="/" className="text-sm font-semibold text-slate-200 hover:text-yellow-400 py-2 transition-colors">Home</Link>
            <Link to="/about" className="text-sm font-semibold text-slate-200 hover:text-yellow-400 py-2 transition-colors">About</Link>
            <Dropdown label="Services" to="/services">
              <Link to="/services" className="block px-4 py-2.5 text-sm font-bold text-yellow-400 hover:bg-slate-800 border-b border-slate-800 mb-1">
                All Electrical Services
              </Link>
              {services.map((s) => (
                <Link
                  key={s.slug}
                  to={`/${s.slug}`}
                  className="block px-4 py-2 text-sm text-slate-200 hover:bg-slate-800 hover:text-yellow-400 transition-colors"
                >
                  {s.name}
                </Link>
              ))}
            </Dropdown>
            <Dropdown label="Service Areas" to="/service-areas">
              <Link to="/service-areas" className="block px-4 py-2.5 text-sm font-bold text-yellow-400 hover:bg-slate-800 border-b border-slate-800 mb-1">
                All Service Areas
              </Link>
              {serviceAreas.map((a) => (
                <Link
                  key={a.slug}
                  to={`/${a.slug}`}
                  className="block px-4 py-2 text-sm text-slate-200 hover:bg-slate-800 hover:text-yellow-400 transition-colors"
                >
                  Electrician in {a.name}
                </Link>
              ))}
            </Dropdown>
            <Link to="/reviews" className="text-sm font-semibold text-slate-200 hover:text-yellow-400 py-2 transition-colors">Reviews</Link>
            <Link to="/contact" className="text-sm font-semibold text-slate-200 hover:text-yellow-400 py-2 transition-colors">Contact</Link>
          </nav>

          <div className="flex items-center gap-2 sm:gap-3">
            <a
              href={PHONE_TEL}
              className="hidden sm:inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-yellow-400 text-slate-950 font-extrabold text-sm tracking-tight shadow-md shadow-yellow-400/25 hover:bg-yellow-300 hover:scale-[1.02] active:scale-95 transition-all"
            >
              <Phone className="w-4 h-4 fill-slate-950" />
              Call Now
            </a>
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden p-2 rounded-lg bg-slate-900 border border-slate-700 text-slate-200"
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24"><path strokeLinecap="round" d="M6 18L18 6M6 6l12 12" /></svg>
              ) : (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24"><path strokeLinecap="round" d="M4 7h16M4 12h16M4 17h16" /></svg>
              )}
            </button>
          </div>
        </div>
      </div>

      {mobileOpen && (
        <div className="lg:hidden bg-slate-950 border-t border-slate-800 px-4 py-4 max-h-[75vh] overflow-y-auto shadow-2xl">
          <nav className="flex flex-col" aria-label="Mobile">
            <Link to="/" onClick={() => setMobileOpen(false)} className="py-3 text-base font-semibold text-slate-100 border-b border-slate-800/60">Home</Link>
            <Link to="/about" onClick={() => setMobileOpen(false)} className="py-3 text-base font-semibold text-slate-100 border-b border-slate-800/60">About</Link>

            <button
              onClick={() => setMobileExpanded(mobileExpanded === 'services' ? null : 'services')}
              className="flex items-center justify-between py-3 text-base font-semibold text-slate-100 border-b border-slate-800/60"
            >
              Services
              <ChevronDown className={`w-4 h-4 transition-transform ${mobileExpanded === 'services' ? 'rotate-180' : ''}`} />
            </button>
            {mobileExpanded === 'services' && (
              <div className="pl-4 pb-2 flex flex-col">
                <Link to="/services" onClick={() => setMobileOpen(false)} className="py-2.5 text-sm font-bold text-yellow-400">All Electrical Services</Link>
                {services.map((s) => (
                  <Link key={s.slug} to={`/${s.slug}`} onClick={() => setMobileOpen(false)} className="py-2.5 text-sm text-slate-300">
                    {s.name}
                  </Link>
                ))}
              </div>
            )}

            <button
              onClick={() => setMobileExpanded(mobileExpanded === 'areas' ? null : 'areas')}
              className="flex items-center justify-between py-3 text-base font-semibold text-slate-100 border-b border-slate-800/60"
            >
              Service Areas
              <ChevronDown className={`w-4 h-4 transition-transform ${mobileExpanded === 'areas' ? 'rotate-180' : ''}`} />
            </button>
            {mobileExpanded === 'areas' && (
              <div className="pl-4 pb-2 flex flex-col">
                <Link to="/service-areas" onClick={() => setMobileOpen(false)} className="py-2.5 text-sm font-bold text-yellow-400">All Service Areas</Link>
                {serviceAreas.map((a) => (
                  <Link key={a.slug} to={`/${a.slug}`} onClick={() => setMobileOpen(false)} className="py-2.5 text-sm text-slate-300">
                    Electrician in {a.name}
                  </Link>
                ))}
              </div>
            )}

            <Link to="/reviews" onClick={() => setMobileOpen(false)} className="py-3 text-base font-semibold text-slate-100 border-b border-slate-800/60">Reviews</Link>
            <Link to="/contact" onClick={() => setMobileOpen(false)} className="py-3 text-base font-semibold text-slate-100 border-b border-slate-800/60">Contact</Link>

            <a
              href={PHONE_TEL}
              className="mt-4 mb-2 flex items-center justify-center gap-2.5 py-3.5 rounded-xl bg-yellow-400 text-slate-950 font-extrabold text-base shadow-lg"
            >
              <Phone className="w-5 h-5 fill-slate-950" />
              Call Now: {PHONE_DISPLAY}
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}

export function Footer() {
  return (
    <footer className="bg-slate-950 border-t border-slate-800 pt-14 pb-24 sm:pb-14 text-slate-400 text-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 pb-10 border-b border-slate-800/70">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-yellow-400 text-slate-950 flex items-center justify-center">
                <Zap className="w-5 h-5 fill-slate-950" />
              </div>
              <span className="text-lg font-black text-white tracking-tight">
                Milton <span className="text-yellow-400">The Electrician</span>
              </span>
            </div>
            <p className="leading-relaxed mb-4">
              Professional electrical repair, panel upgrades, lighting installation, wiring, and inspections for homes and businesses in Los Angeles, California.
            </p>
            <a href={PHONE_TEL} className="inline-flex items-center gap-2 text-yellow-400 font-bold hover:text-yellow-300 text-base">
              <Phone className="w-4 h-4 fill-yellow-400" />
              {PHONE_DISPLAY}
            </a>
          </div>

          <div>
            <h3 className="text-white font-bold text-sm uppercase tracking-wider mb-4">Electrical Services</h3>
            <ul className="space-y-2.5">
              {services.map((s) => (
                <li key={s.slug}>
                  <Link to={`/${s.slug}`} className="hover:text-yellow-400 transition-colors">
                    {s.name} — Los Angeles
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-white font-bold text-sm uppercase tracking-wider mb-4">Service Areas</h3>
            <ul className="space-y-2.5">
              {serviceAreas.map((a) => (
                <li key={a.slug}>
                  <Link to={`/${a.slug}`} className="hover:text-yellow-400 transition-colors">
                    Electrician in {a.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-white font-bold text-sm uppercase tracking-wider mb-4">Business Info</h3>
            <div className="space-y-3">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-yellow-400 shrink-0 mt-0.5" />
                <span>{BUSINESS_ADDRESS}</span>
              </div>
              <div className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-yellow-400 shrink-0 mt-0.5" />
                <a href={PHONE_TEL} className="text-white font-semibold hover:text-yellow-400">
                  {PHONE_DISPLAY}
                </a>
              </div>
              <div className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-yellow-400 shrink-0 mt-0.5" />
                <span>Call to confirm current availability and hours.</span>
              </div>
            </div>
            <h3 className="text-white font-bold text-sm uppercase tracking-wider mt-6 mb-3">Company</h3>
            <ul className="space-y-2.5">
              <li><Link to="/about" className="hover:text-yellow-400 transition-colors">About Us</Link></li>
              <li><Link to="/contact" className="hover:text-yellow-400 transition-colors">Contact Us</Link></li>
              <li><Link to="/reviews" className="hover:text-yellow-400 transition-colors">Reviews</Link></li>
              <li><Link to="/privacy-policy" className="hover:text-yellow-400 transition-colors">Privacy Policy</Link></li>
              <li><Link to="/terms-and-conditions" className="hover:text-yellow-400 transition-colors">Terms and Conditions</Link></li>
              <li><Link to="/sitemap.html" className="hover:text-yellow-400 transition-colors">HTML Sitemap</Link></li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
          <div>&copy; {new Date().getFullYear()} Milton The Electrician. All rights reserved.</div>
          <div className="flex items-center gap-4">
            <span>5151 W Pico Blvd #335, Los Angeles, CA 90019</span>
            <a href={PHONE_TEL} className="hover:text-yellow-400 font-semibold">{PHONE_DISPLAY}</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export function StickyCallBar() {
  return (
    <div className="sm:hidden fixed bottom-0 left-0 right-0 z-40 p-3 bg-slate-950/95 backdrop-blur border-t border-slate-800">
      <a
        href={PHONE_TEL}
        className="flex items-center justify-center gap-2.5 w-full py-3.5 rounded-xl bg-yellow-400 text-slate-950 font-extrabold text-base shadow-xl active:scale-[0.98] transition-transform"
      >
        <Phone className="w-5 h-5 fill-slate-950" />
        Call Now: {PHONE_DISPLAY}
      </a>
    </div>
  );
}

export function Breadcrumbs({ items }: { items: { name: string; to?: string }[] }) {
  return (
    <nav aria-label="Breadcrumb" className="mb-6">
      <ol className="flex flex-wrap items-center gap-1.5 text-xs sm:text-sm">
        {items.map((item, i) => (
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
  );
}
