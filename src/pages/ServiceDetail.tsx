import { Link, useParams } from 'react-router-dom';
import { Phone, CheckCircle2, MapPin, ChevronRight } from 'lucide-react';
import { PHONE_TEL, PHONE_DISPLAY } from '../data/business';
import { services } from '../data/services';
import { serviceAreas } from '../data/serviceAreas';
import Seo, { breadcrumbSchema, serviceSchema } from '../components/Seo';
import { PageHero, CallCta, FaqAccordion, ServiceIcon, SectionHeading } from '../components/Shared';
import NotFound from './NotFound';

export default function ServiceDetail() {
  const { slug } = useParams<{ slug: string }>();
  const service = services.find((s) => s.slug === slug);
  if (!service) return <NotFound />;

  const related = services.filter((s) => s.slug !== service.slug).slice(0, 3);
  const nearbyAreas = serviceAreas.slice(0, 4);

  return (
    <>
      <Seo
        title={service.title}
        description={service.description}
        canonical={`/${service.slug}`}
        ogType="article"
        schema={[
          serviceSchema(service.name, service.description, `/${service.slug}`),
          breadcrumbSchema([
            { name: 'Home', url: '/' },
            { name: 'Services', url: '/services' },
            { name: service.name, url: `/${service.slug}` },
          ]),
        ]}
      />
      <PageHero
        h1={service.h1}
        sub={service.intro}
        breadcrumbs={[{ name: 'Home', to: '/' }, { name: 'Electrical Services', to: '/services' }, { name: service.name }]}
      >
        <div className="mt-6 flex items-center gap-3 text-slate-300 text-sm">
          <div className="w-10 h-10 rounded-xl bg-yellow-400/10 border border-yellow-400/40 text-yellow-400 flex items-center justify-center">
            <ServiceIcon icon={service.icon} className="w-5 h-5" />
          </div>
          <span>
            Professional <strong className="text-white">{service.name.toLowerCase()}</strong> throughout Los Angeles, CA
          </span>
        </div>
      </PageHero>

      <section className="py-16 sm:py-20 bg-slate-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Main content */}
          <div className="lg:col-span-2">
            <h2 className="text-2xl sm:text-3xl font-black text-white mb-6">
              Common Problems We Solve
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-14">
              {service.problems.map((p) => (
                <div key={p.h3} className="p-6 rounded-2xl bg-slate-900/70 border border-slate-800 hover:border-yellow-400/40 transition-colors">
                  <h3 className="font-bold text-white mb-2">{p.h3}</h3>
                  <p className="text-slate-400 text-sm leading-relaxed">{p.body}</p>
                </div>
              ))}
            </div>

            <h2 className="text-2xl sm:text-3xl font-black text-white mb-6">
              Benefits of Professional {service.name}
            </h2>
            <ul className="space-y-3 mb-14">
              {service.benefits.map((b) => (
                <li key={b} className="flex items-start gap-3 text-slate-300">
                  <CheckCircle2 className="w-5 h-5 text-yellow-400 shrink-0 mt-0.5" />
                  <span>{b}</span>
                </li>
              ))}
            </ul>

            <h2 className="text-2xl sm:text-3xl font-black text-white mb-6">What to Expect</h2>
            <ol className="space-y-4 mb-14">
              {service.expect.map((step, i) => (
                <li key={i} className="flex items-start gap-4">
                  <span className="w-8 h-8 rounded-lg bg-yellow-400 text-slate-950 font-black text-sm flex items-center justify-center shrink-0">
                    {i + 1}
                  </span>
                  <span className="text-slate-300 pt-1">{step}</span>
                </li>
              ))}
            </ol>

            <div className="p-6 sm:p-7 rounded-2xl bg-slate-900/70 border border-yellow-400/30 mb-14 flex flex-col sm:flex-row items-center justify-between gap-5">
              <div>
                <h3 className="text-lg sm:text-xl font-black text-white">
                  Call for {service.name} in Los Angeles
                </h3>
                <p className="text-slate-400 text-sm mt-1">Straight answers and clear pricing, directly from Milton.</p>
              </div>
              <a
                href={PHONE_TEL}
                className="shrink-0 inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-yellow-400 text-slate-950 font-extrabold hover:bg-yellow-300 hover:scale-[1.02] active:scale-95 transition-all"
              >
                <Phone className="w-5 h-5 fill-slate-950" />
                ({PHONE_DISPLAY.slice(1, 4)}) {PHONE_DISPLAY.slice(5, 8)}-{PHONE_DISPLAY.slice(9)}
              </a>
            </div>

            <h2 className="text-2xl sm:text-3xl font-black text-white mb-6">
              {service.name} — Frequently Asked Questions
            </h2>
            <FaqAccordion faqs={service.faqs} />
          </div>

          {/* Sidebar */}
          <aside className="lg:col-span-1">
            <div className="lg:sticky lg:top-28 space-y-8">
              <div className="p-6 rounded-2xl bg-slate-900/70 border border-slate-800">
                <h3 className="font-bold text-white mb-4">All Electrical Services</h3>
                <ul className="space-y-1">
                  {services.map((s) => (
                    <li key={s.slug}>
                      <Link
                        to={`/${s.slug}`}
                        className={`flex items-center justify-between py-2 px-3 rounded-lg text-sm transition-colors ${
                          s.slug === service.slug
                            ? 'bg-yellow-400/10 text-yellow-400 font-bold'
                            : 'text-slate-300 hover:bg-slate-800 hover:text-yellow-400'
                        }`}
                      >
                        {s.name}
                        {s.slug !== service.slug && <ChevronRight className="w-3.5 h-3.5 opacity-50" />}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-6 rounded-2xl bg-slate-900/70 border border-slate-800">
                <h3 className="font-bold text-white mb-4 flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-yellow-400" />
                  Areas We Serve
                </h3>
                <ul className="space-y-1">
                  {serviceAreas.map((a) => (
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

              <div className="p-6 rounded-2xl bg-gradient-to-br from-slate-900 to-slate-900/40 border border-yellow-400/40 text-center">
                <h3 className="font-black text-white mb-2">Need an Electrician Now?</h3>
                <p className="text-slate-400 text-sm mb-4">Call and talk directly with Milton about your project.</p>
                <a
                  href={PHONE_TEL}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-yellow-400 text-slate-950 font-extrabold text-sm hover:bg-yellow-300 transition-colors"
                >
                  <Phone className="w-4 h-4 fill-slate-950" />
                  {PHONE_DISPLAY}
                </a>
              </div>
            </div>
          </aside>
        </div>
      </section>

      {/* Related services */}
      <section className="py-16 sm:py-20 bg-slate-900/40 border-y border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="Related Services" title="More Electrical Services in Los Angeles" />
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            {related.map((s) => (
              <Link
                key={s.slug}
                to={`/${s.slug}`}
                className="group p-6 rounded-2xl bg-slate-950 border border-slate-800 hover:border-yellow-400/50 transition-all hover:-translate-y-1"
              >
                <div className="w-11 h-11 rounded-xl bg-yellow-400/10 border border-yellow-400/40 text-yellow-400 flex items-center justify-center mb-4 group-hover:bg-yellow-400 group-hover:text-slate-950 transition-colors">
                  <ServiceIcon icon={s.icon} className="w-5 h-5" />
                </div>
                <h3 className="font-bold text-white mb-1.5 group-hover:text-yellow-400 transition-colors">{s.name}</h3>
                <p className="text-slate-400 text-sm">{s.shortName} in Los Angeles, CA</p>
              </Link>
            ))}
          </div>
          <div className="text-center mt-8 text-slate-400 text-sm">
            Serving {nearbyAreas.map((a, i) => (
              <span key={a.slug}>
                <Link to={`/${a.slug}`} className="text-yellow-400 hover:underline">{a.name}</Link>
                {i < nearbyAreas.length - 1 ? ', ' : ''}
              </span>
            ))}{' '}and throughout Los Angeles.
          </div>
        </div>
      </section>

      <CallCta
        heading={`Need ${service.name}? Let\u2019s Talk.`}
        sub={`Call Milton The Electrician to discuss your ${service.name.toLowerCase()} project in Los Angeles.`}
      />
    </>
  );
}
