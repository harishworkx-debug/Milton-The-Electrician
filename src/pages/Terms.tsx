import Seo, { breadcrumbSchema, webPageSchema } from '../components/Seo';
import { PageHero } from '../components/Shared';

export default function Terms() {
  return (
    <>
      <Seo
        title="Terms and Conditions | Milton The Electrician"
        description="Terms and conditions for the Milton The Electrician website and electrical services in Los Angeles, CA. Call (424) 437-1333."
        canonical="/terms-and-conditions"
        schema={[
          webPageSchema('Terms and Conditions', 'Terms and conditions for Milton The Electrician.', '/terms-and-conditions'),
          breadcrumbSchema([
            { name: 'Home', url: '/' },
            { name: 'Terms and Conditions', url: '/terms-and-conditions' },
          ]),
        ]}
      />
      <PageHero h1="Terms and Conditions" breadcrumbs={[{ name: 'Home', to: '/' }, { name: 'Terms and Conditions' }]} />

      <section className="py-16 sm:py-20 bg-slate-950">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6 text-slate-300 leading-relaxed">
          <p className="text-slate-400 text-sm">Last updated: November 2026</p>
          <p>
            These terms govern your use of the Milton The Electrician website. By using this site, you accept these
            terms.
          </p>
          <div>
            <h2 className="text-xl font-bold text-white mb-2">Website Content</h2>
            <p>
              The content on this website is provided for general information about our electrical services. Service
              descriptions are illustrative; the specific scope, materials, and pricing for your project are defined in
              the estimate and agreement discussed before any work begins.
            </p>
          </div>
          <div>
            <h2 className="text-xl font-bold text-white mb-2">No Electrical Advice</h2>
            <p>
              Content on this website is not a substitute for professional electrical assessment. Electrical work is
              hazardous and should only be performed by qualified professionals. Do not attempt electrical repairs
              based on website content.
            </p>
          </div>
          <div>
            <h2 className="text-xl font-bold text-white mb-2">Service Availability</h2>
            <p>
              Service availability varies by location and schedule. Listing a community on this website does not
              guarantee service to every address in that community. Call (424) 437-1333 to confirm availability for
              your address.
            </p>
          </div>
          <div>
            <h2 className="text-xl font-bold text-white mb-2">Estimates and Pricing</h2>
            <p>
              Any pricing discussion through this website or by phone is an estimate until a specific scope of work is
              agreed upon. Final pricing is provided before work begins.
            </p>
          </div>
          <div>
            <h2 className="text-xl font-bold text-white mb-2">Intellectual Property</h2>
            <p>
              All text, design, and branding on this website belongs to Milton The Electrician and may not be
              reproduced without permission.
            </p>
          </div>
          <div>
            <h2 className="text-xl font-bold text-white mb-2">Limitation of Liability</h2>
            <p>
              To the fullest extent permitted by law, Milton The Electrician is not liable for indirect or
              consequential damages arising from use of this website.
            </p>
          </div>
          <div>
            <h2 className="text-xl font-bold text-white mb-2">Contact</h2>
            <p>
              Questions about these terms? Call (424) 437-1333 or write to Milton The Electrician, 5151 W Pico Blvd
              #335, Los Angeles, CA 90019, United States.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
