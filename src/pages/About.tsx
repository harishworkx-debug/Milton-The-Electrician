import { Link } from 'react-router-dom';
import { Phone, MapPin, CheckCircle2, Zap, ShieldCheck, Award } from 'lucide-react';
import { PHONE_TEL, PHONE_DISPLAY, BUSINESS_ADDRESS, MAPS_SHARE_URL } from '../data/business';
import Seo, { breadcrumbSchema, webPageSchema } from '../components/Seo';
import { PageHero, CallCta, RatingBadge } from '../components/Shared';

const values = [
  {
    icon: ShieldCheck,
    title: 'Safety Before Everything',
    desc: 'Electrical work protects people and property. Every job is done to code with proper materials and tested before we consider it finished.',
  },
  {
    icon: Award,
    title: 'Craftsmanship That Lasts',
    desc: 'Clean wiring runs, tight terminations, and labeled panels — work we are proud to sign, built to hold up for decades.',
  },
  {
    icon: Zap,
    title: 'Real Local Service',
    desc: 'Based on W Pico Blvd in Los Angeles, we serve our own community. When you call, you talk to Milton — not a call center.',
  },
];

export default function About() {
  return (
    <>
      <Seo
        title="About Milton The Electrician | Los Angeles Electrician"
        description="Learn about Milton The Electrician — a professional electrical contractor based in Los Angeles, CA, providing repairs, panel upgrades, lighting, and wiring services. Call (424) 512-1540."
        canonical="/about"
        schema={[
          webPageSchema('About Milton The Electrician', 'About Milton The Electrician — professional electrical contractor in Los Angeles, CA.', '/about'),
          breadcrumbSchema([
            { name: 'Home', url: '/' },
            { name: 'About', url: '/about' },
          ]),
        ]}
      />
      <PageHero
        h1="About Milton The Electrician"
        sub="A Los Angeles electrical contractor built on safe workmanship, straight answers, and genuine local service."
        breadcrumbs={[{ name: 'Home', to: '/' }, { name: 'About' }]}
      />

      <section className="py-16 sm:py-20 bg-slate-950">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-5 text-slate-300 text-base sm:text-lg leading-relaxed">
            <p>
              <strong className="text-white">Milton The Electrician</strong> provides dependable, professional
              electrical services for homeowners, property managers, and businesses throughout Los Angeles, California.
              From routine repairs and lighting installations to panel upgrades and complete wiring projects, the focus
              is always the same: safe, precise, lasting work.
            </p>
            <p>
              Electrical problems are rarely just inconvenient — they can be warnings. A breaker that keeps tripping, an
              outlet that stopped working, lights that flicker when the AC starts: these are signs something deserves
              real attention. That is why every call starts with proper diagnosis, not guesswork. We find the actual
              cause, explain it in plain language, and fix it right.
            </p>
            <p>
              We are based on Pico Boulevard in the heart of Los Angeles, and most of our work comes from this community
              — neighbors, repeat customers, and their referrals. That only happens when work is done honestly: clear
              pricing before the job starts, quality materials, and a clean work area when we leave.
            </p>
          </div>

          <div className="my-12">
            <RatingBadge />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 my-12">
            {values.map((v) => (
              <div key={v.title} className="p-6 rounded-2xl bg-slate-900/70 border border-slate-800">
                <div className="w-11 h-11 rounded-xl bg-yellow-400/10 border border-yellow-400/40 text-yellow-400 flex items-center justify-center mb-4">
                  <v.icon className="w-6 h-6" />
                </div>
                <h2 className="font-bold text-white mb-2">{v.title}</h2>
                <p className="text-slate-400 text-sm leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>

          <div className="p-6 sm:p-8 rounded-2xl bg-slate-900/70 border border-slate-800">
            <h2 className="text-xl sm:text-2xl font-black text-white mb-4">What We Stand Behind</h2>
            <ul className="space-y-3 text-slate-300">
              {[
                'Code-compliant electrical work on every job, every time',
                'Straightforward pricing discussed before work begins',
                'Licensed, professional electrical contracting',
                'Respect for your home, your time, and your questions',
                'Local, accountable service — we live and work here too',
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-5 h-5 text-yellow-400 shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div className="p-6 rounded-2xl bg-slate-900/70 border border-slate-800">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-yellow-400 shrink-0 mt-1" />
                <div>
                  <h2 className="font-bold text-white mb-1">Our Address</h2>
                  <p className="text-slate-400 text-sm">{BUSINESS_ADDRESS}</p>
                  <a
                    href={MAPS_SHARE_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-yellow-400 text-sm font-semibold hover:underline inline-block mt-2"
                  >
                    Find us on Google Maps →
                  </a>
                </div>
              </div>
            </div>
            <div className="p-6 rounded-2xl bg-slate-900/70 border border-slate-800">
              <div className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-yellow-400 shrink-0 mt-1" />
                <div>
                  <h2 className="font-bold text-white mb-1">Talk to Milton</h2>
                  <a href={PHONE_TEL} className="text-yellow-400 font-black text-lg hover:underline">
                    {PHONE_DISPLAY}
                  </a>
                  <p className="text-slate-400 text-sm mt-1">Call to discuss your electrical project or problem.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-12 text-center">
            <h2 className="text-xl sm:text-2xl font-black text-white mb-3">Ready to Work Together?</h2>
            <p className="text-slate-400 mb-5">
              Explore our <Link to="/services" className="text-yellow-400 font-semibold hover:underline">electrical services in Los Angeles</Link> or just call and tell us what you need.
            </p>
          </div>
        </div>
      </section>

      <CallCta />
    </>
  );
}
