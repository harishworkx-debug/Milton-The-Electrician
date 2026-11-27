import { Link } from 'react-router-dom';
import { PHONE_TEL } from '../data/business';
import { serviceAreas } from '../data/serviceAreas';
import Seo, { breadcrumbSchema, webPageSchema } from '../components/Seo';
import { PageHero, CallCta, AreaCard } from '../components/Shared';
import { services } from '../data/services';

export default function ServiceAreas() {
  return (
    <>
      <Seo
        title="Electrical Service Areas — Los Angeles & Nearby | Milton The Electrician"
        description="Milton The Electrician serves Los Angeles, CA and nearby communities including Beverly Hills, Santa Monica, Culver City, West Hollywood, Koreatown, and more. Call (424) 512-1540."
        canonical="/service-areas"
        schema={[
          webPageSchema('Electrical Service Areas', 'Electrical service areas for Milton The Electrician — Los Angeles and nearby communities.', '/service-areas'),
          breadcrumbSchema([
            { name: 'Home', url: '/' },
            { name: 'Service Areas', url: '/service-areas' },
          ]),
        ]}
      />
      <PageHero
        h1="Electrical Service Areas"
        sub="Milton The Electrician is based in Los Angeles, CA and provides professional electrical services across the city and nearby communities. Call (424) 512-1540 to confirm availability for your address."
        breadcrumbs={[{ name: 'Home', to: '/' }, { name: 'Service Areas' }]}
      />

      <section className="py-16 sm:py-20 bg-slate-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {serviceAreas.map((a) => (
              <AreaCard key={a.slug} area={a} />
            ))}
          </div>

          <div className="mt-12 p-6 sm:p-8 rounded-2xl bg-slate-900/70 border border-slate-800">
            <h2 className="text-xl sm:text-2xl font-black text-white mb-3">Every Service, Every Area</h2>
            <p className="text-slate-400 mb-6 leading-relaxed">
              Wherever you are in our service area, you get the same professional electrical work — repair, panel
              upgrades, lighting installation, EV chargers, wiring, and inspections.
            </p>
            <div className="flex flex-wrap gap-2">
              {services.map((s) => (
                <Link
                  key={s.slug}
                  to={`/${s.slug}`}
                  className="px-4 py-2 rounded-lg bg-slate-950 border border-slate-700 text-sm font-semibold text-slate-200 hover:border-yellow-400/50 hover:text-yellow-400 transition-colors"
                >
                  {s.name}
                </Link>
              ))}
            </div>
          </div>

          <div className="mt-10 text-center">
            <p className="text-slate-400 mb-4">
              Do not see your neighborhood? Call and ask — we will confirm whether we can serve your address.
            </p>
            <a
              href={PHONE_TEL}
              className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-xl bg-yellow-400 text-slate-950 font-extrabold hover:bg-yellow-300 transition-colors"
            >
              Call (424) 512-1540
            </a>
          </div>
        </div>
      </section>

      <CallCta />
    </>
  );
}
