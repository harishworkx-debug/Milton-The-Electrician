import { Link } from 'react-router-dom';
import { services } from '../data/services';
import { serviceAreas } from '../data/serviceAreas';
import Seo from '../components/Seo';
import { PHONE_TEL, PHONE_DISPLAY } from '../data/business';

function Section({ title, links }: { title: string; links: { to: string; name: string }[] }) {
  return (
    <div className="mb-10">
      <h2 className="text-xl font-black text-white mb-4 pb-2 border-b border-slate-800">{title}</h2>
      <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-2.5">
        {links.map((l) => (
          <li key={l.to}>
            <Link to={l.to} className="text-slate-300 hover:text-yellow-400 transition-colors">
              {l.name}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function SitemapPage() {
  return (
    <>
      <Seo
        title="HTML Sitemap | Milton The Electrician"
        description="Complete page listing for the Milton The Electrician website — all electrical service pages, service areas, and company information for Los Angeles, CA."
        canonical="/sitemap.html"
      />
      <section className="py-16 sm:py-20 bg-slate-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl sm:text-4xl font-black text-white tracking-tight mb-3">Sitemap</h1>
          <p className="text-slate-400 mb-10">
            Every page on the Milton The Electrician website. Need electrical help right away? Call{' '}
            <a href={PHONE_TEL} className="text-yellow-400 font-bold hover:underline">{PHONE_DISPLAY}</a>.
          </p>

          <Section
            title="Main Pages"
            links={[
              { to: '/', name: 'Home — Electrician Los Angeles, CA' },
              { to: '/about', name: 'About Us' },
              { to: '/services', name: 'All Electrical Services' },
              { to: '/service-areas', name: 'All Service Areas' },
              { to: '/reviews', name: 'Customer Reviews' },
              { to: '/contact', name: 'Contact Us' },
            ]}
          />
          <Section
            title="Electrical Services in Los Angeles, CA"
            links={services.map((s) => ({ to: `/${s.slug}`, name: s.name }))}
          />
          <Section
            title="Service Areas"
            links={serviceAreas.map((a) => ({ to: `/${a.slug}`, name: `Electrician in ${a.name}` }))}
          />
          <Section
            title="Legal & Policies"
            links={[
              { to: '/privacy-policy', name: 'Privacy Policy' },
              { to: '/terms-and-conditions', name: 'Terms and Conditions' },
            ]}
          />
        </div>
      </section>
    </>
  );
}
