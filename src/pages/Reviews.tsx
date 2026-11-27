import { Link } from 'react-router-dom';
import { Star, MapPin, ExternalLink } from 'lucide-react';
import { PHONE_TEL, PHONE_DISPLAY, RATING, REVIEW_COUNT, MAPS_SHARE_URL } from '../data/business';
import Seo, { breadcrumbSchema, webPageSchema } from '../components/Seo';
import { PageHero, CallCta } from '../components/Shared';

export default function Reviews() {
  return (
    <>
      <Seo
        title="Reviews | Milton The Electrician — Los Angeles Electrician"
        description="Read verified Google reviews for Milton The Electrician — 5.0-star rated electrical services in Los Angeles, CA. Call (424) 512-1540."
        canonical="/reviews"
        schema={[
          webPageSchema('Reviews — Milton The Electrician', 'Verified Google reviews for Milton The Electrician in Los Angeles, CA.', '/reviews'),
          breadcrumbSchema([
            { name: 'Home', url: '/' },
            { name: 'Reviews', url: '/reviews' },
          ]),
        ]}
      />
      <PageHero
        h1="Customer Reviews"
        sub="We keep every promise we make about electrical work — and our customers say it better than we can. Read verified reviews on our Google Business Profile."
        breadcrumbs={[{ name: 'Home', to: '/' }, { name: 'Reviews' }]}
      />

      <section className="py-16 sm:py-20 bg-slate-950">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="p-8 rounded-2xl bg-slate-900/70 border border-slate-800 text-center mb-10">
            <div className="flex justify-center gap-1 mb-4">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-8 h-8 fill-yellow-400 text-yellow-400" />
              ))}
            </div>
            <div className="text-5xl font-black text-white mb-2">{RATING.toFixed(1)}</div>
            <p className="text-slate-400 mb-6">
              Based on {REVIEW_COUNT} verified Google reviews
            </p>
            <a
              href={MAPS_SHARE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-yellow-400 text-slate-950 font-extrabold hover:bg-yellow-300 transition-colors"
            >
              <MapPin className="w-4 h-4" />
              Read All Reviews on Google <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>

          <div className="p-6 rounded-2xl bg-slate-900/70 border border-slate-800">
            <h2 className="font-bold text-white mb-3">Why we link out to Google</h2>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              Anyone can type nice words onto their own website. We would rather show you exactly what real customers
              said on Google — unedited and verifiable. Every review there is tied to a real job we did in Los Angeles.
            </p>
          </div>

          <div className="mt-10 text-center">
            <h2 className="text-xl sm:text-2xl font-black text-white mb-3">Had Work Done by Milton?</h2>
            <p className="text-slate-400 mb-5">
              We appreciate every honest review — it helps your neighbors find an electrician they can trust.
            </p>
            <a
              href={MAPS_SHARE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-slate-900 border border-slate-700 text-white font-bold hover:border-yellow-400/50 hover:text-yellow-400 transition-colors"
            >
              Leave a Review on Google
            </a>
          </div>

          <div className="mt-10 text-center">
            <p className="text-slate-400">
              Need an electrician you can trust? Call{' '}
              <a href={PHONE_TEL} className="text-yellow-400 font-bold hover:underline">
                {PHONE_DISPLAY}
              </a>{' '}
              or explore our{' '}
              <Link to="/services" className="text-yellow-400 font-bold hover:underline">
                electrical services in Los Angeles
              </Link>
              .
            </p>
          </div>
        </div>
      </section>

      <CallCta />
    </>
  );
}
