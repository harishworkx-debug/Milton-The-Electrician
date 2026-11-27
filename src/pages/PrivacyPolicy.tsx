import Seo, { breadcrumbSchema, webPageSchema } from '../components/Seo';
import { PageHero } from '../components/Shared';

export default function PrivacyPolicy() {
  return (
    <>
      <Seo
        title="Privacy Policy | Milton The Electrician"
        description="Privacy policy for Milton The Electrician — how we handle information collected through our website. Call (424) 512-1540 for electrical services in Los Angeles, CA."
        canonical="/privacy-policy"
        schema={[
          webPageSchema('Privacy Policy', 'Privacy policy for Milton The Electrician.', '/privacy-policy'),
          breadcrumbSchema([
            { name: 'Home', url: '/' },
            { name: 'Privacy Policy', url: '/privacy-policy' },
          ]),
        ]}
      />
      <PageHero h1="Privacy Policy" breadcrumbs={[{ name: 'Home', to: '/' }, { name: 'Privacy Policy' }]} />

      <section className="py-16 sm:py-20 bg-slate-950">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6 text-slate-300 leading-relaxed">
          <p className="text-slate-400 text-sm">Last updated: November 2026</p>
          <p>
            Milton The Electrician (&ldquo;we,&rdquo; &ldquo;us,&rdquo; or &ldquo;our&rdquo;) respects your privacy.
            This policy explains what information we collect through this website and how we use it.
          </p>
          <div>
            <h2 className="text-xl font-bold text-white mb-2">Information We Collect</h2>
            <p>
              When you contact us through our website form, we collect the information you choose to provide: your
              name, phone number, and details about your electrical project. When you call us, your phone number is
              visible through standard caller ID. We do not collect payment information through this website.
            </p>
          </div>
          <div>
            <h2 className="text-xl font-bold text-white mb-2">How We Use Information</h2>
            <p>
              We use the information you provide solely to respond to your inquiry, schedule electrical service, and
              communicate with you about your project. We do not sell, rent, or share your personal information with
              third parties for marketing purposes.
            </p>
          </div>
          <div>
            <h2 className="text-xl font-bold text-white mb-2">Cookies and Analytics</h2>
            <p>
              This website may use basic analytics to understand how visitors use the site, which helps us improve it.
              Analytics data is aggregated and is not used to personally identify you.
            </p>
          </div>
          <div>
            <h2 className="text-xl font-bold text-white mb-2">Third-Party Content</h2>
            <p>
              This website embeds Google Maps, which is subject to Google&rsquo;s own privacy policy. We recommend
              reviewing Google&rsquo;s privacy terms for details on how Google handles data.
            </p>
          </div>
          <div>
            <h2 className="text-xl font-bold text-white mb-2">Data Retention</h2>
            <p>
              We keep inquiry information only as long as needed to serve you and to meet any legal or record-keeping
              obligations.
            </p>
          </div>
          <div>
            <h2 className="text-xl font-bold text-white mb-2">Your Choices</h2>
            <p>
              You may request that we delete the contact information you provided by calling us at (424) 512-1540.
            </p>
          </div>
          <div>
            <h2 className="text-xl font-bold text-white mb-2">Contact</h2>
            <p>
              Questions about this policy? Call (424) 512-1540 or write to Milton The Electrician, 5151 W Pico Blvd
              #335, Los Angeles, CA 90019, United States.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
