import { Link } from 'react-router-dom';
import { PHONE_TEL } from '../data/business';
import { services } from '../data/services';
import Seo, { breadcrumbSchema, webPageSchema } from '../components/Seo';
import { PageHero, CallCta, ServiceIcon } from '../components/Shared';
import { serviceAreas } from '../data/serviceAreas';

export default function Services() {
  return (
    <>
      <Seo
        title="Electrical Services in Los Angeles, CA | Milton The Electrician"
        description="All electrical services from Milton The Electrician in Los Angeles, CA — repair, installation, panel upgrades, breaker repair, lighting, EV chargers, wiring, and inspections. Call (424) 437-1333."
        canonical="/services"
        schema={[
          webPageSchema('Electrical Services in Los Angeles, CA', 'All electrical services from Milton The Electrician in Los Angeles, CA.', '/services'),
          breadcrumbSchema([
            { name: 'Home', url: '/' },
            { name: 'Services', url: '/services' },
          ]),
        ]}
      />
      <PageHero
        h1="Electrical Services in Los Angeles, CA"
        sub="From a single faulty outlet to a full panel upgrade, Milton The Electrician handles the electrical work Los Angeles homes and businesses rely on every day. Explore each service below, or just call and tell us what you need."
        breadcrumbs={[{ name: 'Home', to: '/' }, { name: 'Electrical Services' }]}
      />

      <section className="py-16 sm:py-20 bg-slate-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {services.map((s) => (
              <Link
                key={s.slug}
                to={`/${s.slug}`}
                className="group p-7 rounded-2xl bg-slate-900/70 border border-slate-800 hover:border-yellow-400/50 hover:-translate-y-1 transition-all duration-300 flex flex-col"
              >
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-13 h-13 p-3 rounded-xl bg-yellow-400/10 border border-yellow-400/40 text-yellow-400 flex items-center justify-center shrink-0 group-hover:bg-yellow-400 group-hover:text-slate-950 transition-colors">
                    <ServiceIcon icon={s.icon} className="w-7 h-7" />
                  </div>
                  <h2 className="text-xl sm:text-2xl font-black text-white group-hover:text-yellow-400 transition-colors">
                    {s.name}
                  </h2>
                </div>
                <p className="text-slate-400 leading-relaxed text-sm sm:text-base mb-5 flex-1">
                  {s.intro.split('.').slice(0, 2).join('.')}.
                </p>
                <span className="text-yellow-400 font-bold text-sm">{s.name} in Los Angeles →</span>
              </Link>
            ))}
          </div>

          <div className="mt-12 p-6 sm:p-8 rounded-2xl bg-slate-900/70 border border-slate-800 text-center">
            <h2 className="text-xl sm:text-2xl font-black text-white mb-2">
              Not sure which service you need?
            </h2>
            <p className="text-slate-400 mb-5">
              Describe the problem or project and we will point you in the right direction.
            </p>
            <a
              href={PHONE_TEL}
              className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-xl bg-yellow-400 text-slate-950 font-extrabold hover:bg-yellow-300 transition-colors"
            >
              Call an Electrician: (424) 437-1333
            </a>
          </div>

          <div className="mt-12">
            <h2 className="text-xl font-black text-white mb-4">Electrical Services Near You</h2>
            <p className="text-slate-400 mb-4">
              We provide these electrical services across Los Angeles and nearby communities, including{' '}
              {serviceAreas.slice(0, 5).map((a, i) => (
                <span key={a.slug}>
                  <Link to={`/${a.slug}`} className="text-yellow-400 hover:underline">
                    {a.name}
                  </Link>
                  {i < 4 ? ', ' : ''}
                </span>
              ))}{' '}
              and more.
            </p>
          </div>
        </div>
      </section>

      <CallCta />
    </>
  );
}
