import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Phone, MapPin, Send, CheckCircle2 } from 'lucide-react';
import { PHONE_TEL, PHONE_DISPLAY, BUSINESS_ADDRESS, MAPS_SHARE_URL } from '../data/business';
import Seo, { breadcrumbSchema, webPageSchema, localBusinessSchema } from '../components/Seo';
import { PageHero, GoogleMap } from '../components/Shared';
import { serviceAreas } from '../data/serviceAreas';

export default function Contact() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [service, setService] = useState('');
  const [website, setWebsite] = useState('');
  const [sent, setSent] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim() || !message.trim()) {
      setError('Please fill in your name, phone number, and message.');
      return;
    }
    if (website) {
      setSent(true);
      return;
    }
    setError('');
    setSent(true);
  };

  const inputCls =
    'w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-700 text-white placeholder-slate-500 focus:border-yellow-400 focus:outline-none focus:ring-1 focus:ring-yellow-400 transition-colors';

  return (
    <>
      <Seo
        title="Contact Milton The Electrician | Los Angeles, CA | (424) 512-1540"
        description="Contact Milton The Electrician in Los Angeles, CA. Call (424) 512-1540 for professional electrical service, or reach us at 5151 W Pico Blvd #335, Los Angeles, CA 90019."
        canonical="/contact"
        schema={[
          localBusinessSchema(),
          webPageSchema('Contact Milton The Electrician', 'Contact Milton The Electrician in Los Angeles, CA — call (424) 512-1540.', '/contact'),
          breadcrumbSchema([
            { name: 'Home', url: '/' },
            { name: 'Contact', url: '/contact' },
          ]),
        ]}
      />
      <PageHero
        h1="Contact Milton The Electrician"
        sub="The fastest way to reach us is a phone call — you will talk directly with Milton about your electrical project, problem, or question."
        breadcrumbs={[{ name: 'Home', to: '/' }, { name: 'Contact' }]}
      >
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-2xl">
          <div className="p-5 rounded-2xl bg-slate-900/80 border border-slate-700">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-yellow-400 text-slate-950 flex items-center justify-center shrink-0">
                <Phone className="w-5 h-5 fill-slate-950" />
              </div>
              <div>
                <div className="text-xs uppercase tracking-wider text-slate-400 font-semibold">Call or Text</div>
                <a href={PHONE_TEL} className="text-xl font-black text-white hover:text-yellow-400 transition-colors">
                  {PHONE_DISPLAY}
                </a>
              </div>
            </div>
          </div>
          <div className="p-5 rounded-2xl bg-slate-900/80 border border-slate-700">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-xl bg-slate-800 border border-slate-600 text-yellow-400 flex items-center justify-center shrink-0">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <div className="text-xs uppercase tracking-wider text-slate-400 font-semibold">Business Address</div>
                <p className="text-sm text-white font-semibold leading-snug mt-0.5">{BUSINESS_ADDRESS}</p>
                <a href={MAPS_SHARE_URL} target="_blank" rel="noopener noreferrer" className="text-yellow-400 text-xs font-semibold hover:underline">
                  Get Directions →
                </a>
              </div>
            </div>
          </div>
        </div>
      </PageHero>

      <section className="py-16 sm:py-20 bg-slate-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-10">
          <div>
            <h2 className="text-2xl sm:text-3xl font-black text-white mb-3">Request Electrical Service</h2>
            <p className="text-slate-400 mb-6 leading-relaxed">
              Prefer to write? Fill out the form and describe what you need. For the fastest response, please include a
              phone number — most electrical questions are easiest to sort out with a quick call.
            </p>

            {sent ? (
              <div className="p-6 rounded-2xl bg-slate-900 border border-yellow-400/40">
                <div className="flex items-center gap-3 mb-3">
                  <CheckCircle2 className="w-6 h-6 text-yellow-400" />
                  <h3 className="font-bold text-white text-lg">Thanks, {name || 'neighbor'}!</h3>
                </div>
                <p className="text-slate-300 text-sm leading-relaxed">
                  Your request has been noted. Need service sooner? The fastest way to schedule is a direct call:
                </p>
                <a
                  href={PHONE_TEL}
                  className="mt-4 inline-flex items-center gap-2.5 px-6 py-3 rounded-xl bg-yellow-400 text-slate-950 font-extrabold hover:bg-yellow-300 transition-colors"
                >
                  <Phone className="w-4 h-4 fill-slate-950" />
                  Call {PHONE_DISPLAY}
                </a>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="name" className="block text-sm font-semibold text-slate-300 mb-1.5">Your Name *</label>
                    <input id="name" type="text" value={name} onChange={(e) => setName(e.target.value)} className={inputCls} placeholder="First and last name" required />
                  </div>
                  <div>
                    <label htmlFor="phone" className="block text-sm font-semibold text-slate-300 mb-1.5">Phone Number *</label>
                    <input id="phone" type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} className={inputCls} placeholder="() -" required />
                  </div>
                </div>
                <div>
                  <label htmlFor="service" className="block text-sm font-semibold text-slate-300 mb-1.5">Service Needed</label>
                  <select id="service" value={service} onChange={(e) => setService(e.target.value)} className={inputCls}>
                    <option value="">Select a service (optional)</option>
                    <option>Electrical Repair</option>
                    <option>Electrical Installation</option>
                    <option>Circuit Breaker Repair</option>
                    <option>Electrical Panel Upgrade</option>
                    <option>Outlet &amp; Switch Repair</option>
                    <option>Lighting Installation</option>
                    <option>Ceiling Fan Installation</option>
                    <option>EV Charger Installation</option>
                    <option>Electrical Wiring</option>
                    <option>Electrical Inspection</option>
                    <option>Something else</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="message" className="block text-sm font-semibold text-slate-300 mb-1.5">Tell Us About the Job *</label>
                  <textarea id="message" value={message} onChange={(e) => setMessage(e.target.value)} rows={5} className={inputCls} placeholder="For example: three outlets in the kitchen stopped working this morning..." required />
                </div>
                <div className="hidden" aria-hidden="true">
                  <label htmlFor="website">Website</label>
                  <input id="website" type="text" value={website} onChange={(e) => setWebsite(e.target.value)} tabIndex={-1} autoComplete="off" />
                </div>
                {error && <p className="text-red-400 text-sm font-semibold">{error}</p>}
                <button
                  type="submit"
                  className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-xl bg-yellow-400 text-slate-950 font-extrabold hover:bg-yellow-300 hover:scale-[1.01] active:scale-95 transition-all"
                >
                  <Send className="w-4 h-4" />
                  Send Service Request
                </button>
                <p className="text-slate-500 text-xs">
                  Prefer to talk now? Call{' '}
                  <a href={PHONE_TEL} className="text-yellow-400 font-semibold hover:underline">
                    {PHONE_DISPLAY}
                  </a>
                </p>
              </form>
            )}
          </div>

          <div>
            <h2 className="text-2xl sm:text-3xl font-black text-white mb-3">Find Us in Los Angeles</h2>
            <p className="text-slate-400 mb-6">
              We are located on W Pico Blvd in Los Angeles and serve homes and businesses throughout the city and
              nearby communities, including{' '}
              {serviceAreas.slice(0, 6).map((a, i) => (
                <span key={a.slug}>
                  <Link to={`/${a.slug}`} className="text-yellow-400 hover:underline">
                    {a.name}
                  </Link>
                  {i < 5 ? ', ' : ' and more.'}
                </span>
              ))}
            </p>
            <GoogleMap />
          </div>
        </div>
      </section>
    </>
  );
}
