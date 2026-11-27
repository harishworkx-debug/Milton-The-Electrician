import { Link, useParams } from 'react-router-dom';
import { Phone, MapPin, CheckCircle2, ChevronRight } from 'lucide-react';
import { PHONE_TEL, PHONE_DISPLAY, MAPS_DIRECTIONS_URL, BUSINESS_ADDRESS } from '../data/business';
import { serviceAreas } from '../data/serviceAreas';
import { services } from '../data/services';
import Seo, { breadcrumbSchema, webPageSchema } from '../components/Seo';
import { PageHero, CallCta, FaqAccordion, ServiceIcon, SectionHeading, GoogleMap } from '../components/Shared';
import NotFound from './NotFound';

export default function AreaDetail() {
  const { slug } = useParams<{ slug: string }>();
  const area = serviceAreas.find((a) => a.slug === slug);
  if (!area) return <NotFound />;

  const otherAreas = serviceAreas.filter((a) => a.slug !== area.slug);

  return (
    <>
      <Seo
        title={area.title}
        description={area.description}
        canonical={`/${area.slug}`}
        ogType="article"
        schema={[
          webPageSchema(area.h1, area.description, `/${area.slug}`),
          breadcrumbSchema([
            { name: 'Home', url: '/' },
            { name: 'Service Areas', url: '/service-areas' },
            { name: area.name, url: `/${area.slug}` },
          ]),
        ]}
      />
      <PageHero
        h1={area.h1}
        sub={area.intro}
        breadcrumbs={[{ name: 'Home', to: '/' }, { name: 'Service Areas', to: '/service-areas' }, { name: area.name }]}
      >
        <div className="mt-6 flex items-start gap-3 text-slate-300 text-sm max-w-2xl">
          <MapPin className="w-5 h-5 text-yellow-400 shrink-0 mt-0.5" />
          <span>{area.neighborhoods}</span>
        </div>
      </PageHero>

      <section className="py-16 sm:py-20 bg-slate-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2">
            <h2 className="text-2xl sm:text-3xl font-black text-white mb-6">
              Electrical Services Available in {area.name}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
              {services.map((s) => (
                <Link
                  key={s.slug}
                  to={`/${s.slug}`}
                  className="group flex items-center gap-3.5 p-4 rounded-xl bg-slate-900/70 border border-slate-800 hover:border-yellow-400/50 transition-colors"
                >
                  <div className="w-10 h-10 rounded-lg bg-yellow-400/10 border border-yellow-400/40 text-yellow-400 flex items-center justify-center shrink-0 group-hover:bg-yellow-400 group-hover:text-slate-950 transition-colors">
                    <ServiceIcon icon={s.icon} className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="font-bold text-white text-sm group-hover:text-yellow-400 transition-colors">{s.name}</div>
                    <div className="text-slate-500 text-xs">In {area.name}, CA</div>
                  </div>
                </Link>
              ))}
            </div>
            <p className="text-slate-400 text-sm mb-14">
              Looking for a specific service in {area.name}? Explore{' '}
              <Link to="/services" className="text-yellow-400 font-semibold hover:underline">all electrical services</Link>{' '}
              or call ({PHONE_DISPLAY.slice(1, 4)}) {PHONE_DISPLAY.slice(5, 8)}-{PHONE_DISPLAY.slice(9)}.
            </p>

            <h2 className="text-2xl sm:text-3xl font-black text-white mb-6">Local Electrical Notes for {area.name}</h2>
            <ul className="space-y-3 mb-14">
              {area.localNotes.map((note) => (
                <li key={note} className="flex items-start gap-3 text-slate-300">
                  <CheckCircle2 className="w-5 h-5 text-yellow-400 shrink-0 mt-0.5" />
                  <span>{note}</span>
                </li>
              ))}
            </ul>

            <div className="p-6 sm:p-7 rounded-2xl bg-slate-900/70 border border-yellow-400/30 mb-14 flex flex-col sm:flex-row items-center justify-between gap-5">
              <div>
                <h3 className="text-lg sm:text-xl font-black text-white">Call an Electrician in {area.name}</h3>
                <p className="text-slate-400 text-sm mt-1">Direct line to Milton The Electrician — clear answers, clear pricing.</p>
              </div>
              <a
                href={PHONE_TEL}
                className="shrink-0 inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-yellow-400 text-slate-950 font-extrabold hover:bg-yellow-300 hover:scale-[1.02] active:scale-95 transition-all"
              >
                <Phone className="w-5 h-5 fill-slate-950" />
                ({PHONE_DISPLAY.slice(1, 4)}) {PHONE_DISPLAY.slice(5, 8)}-{PHONE_DISPLAY.slice(9)}
              </a>
            </div>

            <h2 className="text-2xl sm:text-3xl font-black text-white mb-6">{area.name} — Frequently Asked Questions</h2>
            <FaqAccordion faqs={area.faqs} />
          </div>

          <aside className="lg:col-span-1">
            <div className="lg:sticky lg:top-28 space-y-8">
              <div className="p-6 rounded-2xl bg-slate-900/70 border border-slate-800">
                <h3 className="font-bold text-white mb-4">Business Information</h3>
                <div className="space-y-3 text-sm">
                  <div className="flex items-start gap-2.5">
                    <MapPin className="w-4 h-4 text-yellow-400 shrink-0 mt-0.5" />
                    <span className="text-slate-300">{BUSINESS_ADDRESS}</span>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <Phone className="w-4 h-4 text-yellow-400 shrink-0 mt-0.5" />
                    <a href={PHONE_TEL} className="text-white font-bold hover:text-yellow-400">{PHONE_DISPLAY}</a>
                  </div>
                </div>
                <a
                  href={MAPS_DIRECTIONS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-yellow-400 hover:text-yellow-300"
                >
                  Get Directions <ChevronRight className="w-3.5 h-3.5" />
                </a>
              </div>

              <div className="p-6 rounded-2xl bg-slate-900/70 border border-slate-800">
                <h3 className="font-bold text-white mb-4">Other Service Areas</h3>
                <ul className="space-y-1">
                  {otherAreas.map((a) => (
                    <li key={a.slug}>
                      <Link
                        to={`/${a.slug}`}
                        className="block py-2 px-3 rounded-lg text-sm text-slate-300 hover:bg-slate-800 hover:text-yellow-400 transition-colors"
                      >
                        Electrician in {a.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </aside>
        </div>
      </section>

      <section className="py-16 sm:py-20 bg-slate-900/40 border-y border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="Our Base" title="Milton The Electrician — Los Angeles" />
          <div className="max-w-4xl mx-auto">
            <GoogleMap />
          </div>
        </div>
      </section>

      <CallCta
        heading={`Need an Electrician in ${area.name}? Let\u2019s Talk.`}
        sub={`Call Milton The Electrician for professional electrical service in ${area.name} and throughout Los Angeles.`}
      />
    </>
  );
}
