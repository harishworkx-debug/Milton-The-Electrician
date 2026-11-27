import { Link } from 'react-router-dom';
import { Star, MapPin, ExternalLink, ThumbsUp, CheckCircle, Quote } from 'lucide-react';
import { PHONE_TEL, PHONE_DISPLAY, RATING, REVIEW_COUNT, MAPS_SHARE_URL } from '../data/business';
import { customerReviews } from '../data/reviews';
import Seo, { breadcrumbSchema, webPageSchema } from '../components/Seo';
import { PageHero, CallCta } from '../components/Shared';

export default function Reviews() {
  return (
    <>
      <Seo
        title="Reviews | Milton The Electrician — Los Angeles Electrician"
        description="Read verified 5.0-star Google reviews for Milton The Electrician in Los Angeles, CA. Prompt, professional, and meticulous electrical work. Call (424) 512-1540."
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
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Rating Summary Box */}
          <div className="p-8 sm:p-10 rounded-3xl bg-slate-900/80 border border-slate-800 text-center mb-12 shadow-xl">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-yellow-400/10 border border-yellow-400/30 text-yellow-400 text-xs font-bold uppercase tracking-wider mb-4">
              <CheckCircle className="w-3.5 h-3.5" /> 100% Verified Customer Feedback
            </div>
            <div className="flex justify-center gap-1.5 mb-3">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-9 h-9 fill-yellow-400 text-yellow-400" />
              ))}
            </div>
            <div className="text-5xl sm:text-6xl font-black text-white mb-2 tracking-tight">
              {RATING.toFixed(1)}
            </div>
            <p className="text-slate-300 font-medium text-base sm:text-lg mb-6">
              Flawless 5.0 Rating based on {REVIEW_COUNT} Google reviews
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <a
                href={MAPS_SHARE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-yellow-400 text-slate-950 font-black text-sm hover:bg-yellow-300 transition-colors shadow-lg shadow-yellow-400/20"
              >
                <MapPin className="w-4 h-4" />
                Read & Verify on Google <ExternalLink className="w-4 h-4" />
              </a>
              <a
                href={MAPS_SHARE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-slate-800/90 border border-slate-700 text-white font-bold text-sm hover:border-yellow-400/50 hover:text-yellow-400 transition-colors"
              >
                Write a Review
              </a>
            </div>
          </div>

          {/* All Customer Reviews List */}
          <div className="mb-14">
            <div className="flex items-center justify-between mb-8 pb-4 border-b border-slate-800">
              <h2 className="text-2xl font-black text-white tracking-tight">
                All Verified Reviews ({customerReviews.length})
              </h2>
              <span className="text-xs font-semibold text-slate-400 bg-slate-900 px-3 py-1.5 rounded-lg border border-slate-800">
                Sorted by Most Recent
              </span>
            </div>

            <div className="space-y-6">
              {customerReviews.map((rev) => (
                <div
                  key={rev.id}
                  className="p-6 sm:p-7 rounded-2xl bg-slate-900/60 border border-slate-800 hover:border-yellow-400/40 transition-all duration-300 shadow-md relative group"
                >
                  <Quote className="absolute top-6 right-6 w-10 h-10 text-slate-800/60 pointer-events-none group-hover:text-yellow-400/10 transition-colors" />

                  <div className="flex items-start justify-between gap-4 mb-4">
                    <div className="flex items-center gap-3.5">
                      <div className="w-11 h-11 rounded-full bg-yellow-400/10 border border-yellow-400/30 text-yellow-400 font-black flex items-center justify-center text-lg">
                        {rev.author.charAt(0)}
                      </div>
                      <div>
                        <div className="font-bold text-white text-base sm:text-lg flex items-center gap-2">
                          <span>{rev.author}</span>
                          {rev.badge && (
                            <span className="text-[10px] font-bold uppercase tracking-wider bg-yellow-400/20 text-yellow-400 px-2 py-0.5 rounded">
                              {rev.badge}
                            </span>
                          )}
                        </div>
                        <div className="text-xs text-slate-400 flex items-center gap-2 mt-0.5">
                          {rev.reviewCountInfo && <span>{rev.reviewCountInfo}</span>}
                          {rev.reviewCountInfo && <span>•</span>}
                          <span>{rev.date}</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-1 shrink-0">
                      {[...Array(rev.rating)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      ))}
                    </div>
                  </div>

                  <p className="text-slate-300 text-sm sm:text-base leading-relaxed relative z-10 pl-1">
                    "{rev.content}"
                  </p>

                  <div className="mt-5 pt-4 border-t border-slate-800/80 flex items-center justify-between text-xs text-slate-400">
                    <div className="flex items-center gap-1.5 text-yellow-400/90 font-medium">
                      <CheckCircle className="w-3.5 h-3.5" />
                      <span>Verified Google Review</span>
                    </div>
                    <div className="flex items-center gap-4">
                      <button className="hover:text-yellow-400 transition-colors flex items-center gap-1">
                        <ThumbsUp className="w-3.5 h-3.5" /> Like
                      </button>
                      <a
                        href={MAPS_SHARE_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-yellow-400 transition-colors flex items-center gap-1"
                      >
                        Share
                      </a>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Why We Link Out To Google */}
          <div className="p-7 rounded-2xl bg-slate-900/40 border border-slate-800 mb-10">
            <h2 className="font-bold text-white mb-2 text-base sm:text-lg">Why verified reviews matter</h2>
            <p className="text-slate-400 text-sm leading-relaxed">
              Anyone can paste unverified claims on a website. Every review above is directly from a verified Google Business Profile review for our electrical work performed in Los Angeles. We take pride in our meticulousness, safety, and respect for our customers' homes.
            </p>
          </div>

          {/* Call Link Box */}
          <div className="text-center p-8 rounded-2xl bg-gradient-to-r from-slate-900 via-slate-800/50 to-slate-900 border border-slate-800">
            <p className="text-slate-300 text-base sm:text-lg mb-3">
              Need prompt, expert electrical help in Los Angeles?
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href={PHONE_TEL}
                className="text-yellow-400 font-black text-xl sm:text-2xl hover:underline"
              >
                Call {PHONE_DISPLAY}
              </a>
              <span className="hidden sm:inline text-slate-500">•</span>
              <Link to="/services" className="text-white hover:text-yellow-400 font-semibold text-sm">
                View All Electrical Services →
              </Link>
            </div>
          </div>

        </div>
      </section>

      <CallCta />
    </>
  );
}
