import { Link } from 'react-router-dom';
import { PhoneCall, ShieldCheck, Award, ThumbsUp, SearchCheck, MapPin, Star } from 'lucide-react';
import { PHONE_TEL, PHONE_DISPLAY, BUSINESS_ADDRESS, MAPS_SHARE_URL } from '../data/business';
import { services } from '../data/services';
import { serviceAreas } from '../data/serviceAreas';
import { customerReviews } from '../data/reviews';
import Seo, { localBusinessSchema, websiteSchema, breadcrumbSchema } from '../components/Seo';
import { SectionHeading, CallCta, FaqAccordion, GoogleMap, RatingBadge, ServiceCard, AreaCard } from '../components/Shared';

const homeFaqs = [
  {
    q: 'What areas does Milton The Electrician serve?',
    a: 'Milton The Electrician is based in Los Angeles, CA and provides professional electrical services across the city and nearby communities. Call (424) 512-1540 to confirm service availability for your address.',
  },
  {
    q: 'What electrical services do you offer?',
    a: 'We handle electrical repair, installation, circuit breaker repair, panel upgrades, outlet and switch repair, lighting installation, ceiling fans, EV chargers, wiring projects, and electrical inspections.',
  },
  {
    q: 'Are you licensed and insured?',
    a: 'Yes — Milton The Electrician is a licensed electrical contractor. Current license details are available on request when you call.',
  },
  {
    q: 'How much does an electrician cost in Los Angeles?',
    a: 'Cost depends on the scope of work. The most accurate way to get pricing for your specific job is to call (424) 512-1540 and describe what you need.',
  },
  {
    q: 'Do you work on both homes and businesses?',
    a: 'Yes. We provide residential and commercial electrical services across Los Angeles, from single-family homes to offices and retail spaces.',
  },
  {
    q: 'How do I schedule electrical service?',
    a: 'Just call (424) 512-1540. You will speak directly with us about your project, and we will find a time that works for you.',
  },
];

const whyChoose = [
  {
    icon: ShieldCheck,
    title: 'Safety-First Workmanship',
    desc: 'Every job is done to code with proper materials and tested before we leave — electrical work is one trade where shortcuts are never acceptable.',
  },
  {
    icon: SearchCheck,
    title: 'Accurate Diagnosis',
    desc: 'We find the real cause of electrical problems instead of treating symptoms, so the same issue does not keep coming back.',
  },
  {
    icon: Award,
    title: 'Quality You Can See',
    desc: 'Clean wiring runs, tight connections, labeled panels, and tidy work areas — the details that separate professional work from the rest.',
  },
  {
    icon: ThumbsUp,
    title: 'Straightforward Communication',
    desc: 'You talk directly with Milton, get clear explanations in plain language, and know the price before work begins.',
  },
];

const processSteps = [
  {
    step: '1',
    title: 'Call and Describe the Job',
    desc: 'Call (424) 512-1540 and tell us what is happening — a dead outlet, a remodeling project, a new EV, or anything electrical in between.',
  },
  {
    step: '2',
    title: 'On-Site Evaluation',
    desc: 'We come out, evaluate the actual conditions, and diagnose the problem or plan the installation with you.',
  },
  {
    step: '3',
    title: 'Clear, Upfront Pricing',
    desc: 'You get a straightforward explanation of what is needed and what it costs before any work begins. No surprises.',
  },
  {
    step: '4',
    title: 'Professional Completion',
    desc: 'We complete the work to code, test everything under real conditions, and leave your space clean.',
  },
];

export default function Home() {
  return (
    <>
      <Seo
        title="Electrician Los Angeles CA | Milton The Electrician | (424) 512-1540"
        description="Milton The Electrician — professional electrical services in Los Angeles, CA. Electrical repair, panel upgrades, lighting installation, EV chargers, and more. 5.0-star rated. Call (424) 512-1540."
        canonical="/"
        schema={[localBusinessSchema(), websiteSchema(), breadcrumbSchema([{ name: 'Home', url: '/' }])]}
      />

      {/* Hero */}
      <section className="relative bg-slate-950 overflow-hidden">
        <div
          className="absolute inset-0 opacity-[0.08] pointer-events-none"
          style={{
            backgroundImage: 'radial-gradient(circle at 1px 1px, #facc15 1px, transparent 0)',
            backgroundSize: '40px 40px',
          }}
        />
        <div className="absolute -top-32 -right-20 w-[500px] h-[500px] bg-yellow-400/10 rounded-full blur-[140px] pointer-events-none" />
        <div className="absolute top-1/3 -left-32 w-[400px] h-[400px] bg-sky-500/5 rounded-full blur-[120px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28 lg:py-32 relative z-10">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900/80 border border-yellow-400/30 text-yellow-300 text-xs sm:text-sm font-semibold mb-6">
              <span className="flex h-2 w-2 rounded-full bg-yellow-400 animate-pulse" />
              Licensed Electrician — Los Angeles, CA
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-6xl font-black text-white tracking-tight leading-[1.08] mb-6">
              Professional Electrical Services in{' '}
              <span className="text-yellow-400">Los Angeles, CA</span>
            </h1>

            <p className="text-lg sm:text-xl text-slate-300 leading-relaxed mb-8 max-w-2xl">
              From tripping breakers and dead outlets to panel upgrades, lighting, and EV chargers — Milton The Electrician delivers safe, code-compliant electrical work for homes and businesses across Los Angeles.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-9">
              <a
                href={PHONE_TEL}
                className="inline-flex items-center justify-center gap-3 px-8 py-4 sm:py-5 rounded-2xl bg-yellow-400 text-slate-950 font-black text-lg sm:text-xl shadow-2xl shadow-yellow-400/25 hover:bg-yellow-300 hover:scale-[1.02] active:scale-[0.98] transition-all group"
              >
                <PhoneCall className="w-6 h-6 fill-slate-950 group-hover:rotate-12 transition-transform" />
                Call ({PHONE_DISPLAY.slice(1, 4)}) {PHONE_DISPLAY.slice(5, 8)}-{PHONE_DISPLAY.slice(9)}
              </a>
              <Link
                to="/services"
                className="inline-flex items-center justify-center gap-2.5 px-8 py-4 sm:py-5 rounded-2xl bg-slate-900 border-2 border-slate-700 text-white font-bold text-lg hover:border-yellow-400/60 hover:text-yellow-400 transition-colors"
              >
                Explore Electrical Services
              </Link>
            </div>

            <RatingBadge />
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-yellow-400/50 to-transparent" />
      </section>

      {/* Popular Services */}
      <section className="py-20 sm:py-24 bg-slate-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="What We Do"
            title="Popular Electrical Services"
            sub="Professional electrical work for homes and businesses across Los Angeles — every job done safely, cleanly, and to code."
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-5">
            {services.map((s) => (
              <ServiceCard key={s.slug} service={s} />
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose */}
      <section className="py-20 sm:py-24 bg-slate-900/40 border-y border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Why Choose Us"
            title="Why Choose Milton The Electrician?"
            sub="Electrical work is one trade where quality really matters. Here is what you can expect on every call."
          />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 max-w-5xl mx-auto">
            {whyChoose.map((item) => (
              <div
                key={item.title}
                className="p-6 sm:p-7 rounded-2xl bg-slate-950 border border-slate-800 hover:border-yellow-400/40 transition-colors flex items-start gap-5"
              >
                <div className="w-12 h-12 rounded-xl bg-yellow-400/10 border border-yellow-400/40 text-yellow-400 flex items-center justify-center shrink-0">
                  <item.icon className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white mb-1.5">{item.title}</h3>
                  <p className="text-slate-400 text-sm sm:text-base leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-20 sm:py-24 bg-slate-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="How It Works"
            title="Our Electrical Service Process"
            sub="Simple, transparent, and built around clear communication from the first call to the finished job."
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {processSteps.map((s) => (
              <div key={s.step} className="relative p-6 rounded-2xl bg-slate-900/70 border border-slate-800">
                <div className="w-11 h-11 rounded-xl bg-yellow-400 text-slate-950 font-black text-lg flex items-center justify-center mb-4">
                  {s.step}
                </div>
                <h3 className="font-bold text-white mb-2">{s.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Service Areas */}
      <section className="py-20 sm:py-24 bg-slate-900/40 border-y border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Where We Work"
            title="Electrical Service Areas"
            sub="Based in Los Angeles and serving homes and businesses across the city and nearby communities."
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {serviceAreas.map((a) => (
              <AreaCard key={a.slug} area={a} />
            ))}
          </div>
          <div className="text-center mt-8">
            <Link to="/service-areas" className="text-yellow-400 font-bold hover:text-yellow-300 transition-colors">
              View All Service Areas →
            </Link>
          </div>
        </div>
      </section>

      {/* Reviews */}
      <section className="py-20 sm:py-24 bg-slate-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Customer Reviews"
            title="5.0 Stars on Google"
            sub="Real ratings from real customers. Read verified reviews on our Google Business Profile."
          />
          
          {/* Top Score Banner */}
          <div className="max-w-xl mx-auto text-center mb-12 p-6 rounded-2xl bg-slate-900/60 border border-slate-800">
            <div className="flex justify-center gap-1 mb-3">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-6 h-6 fill-yellow-400 text-yellow-400" />
              ))}
            </div>
            <div className="text-4xl font-black text-white mb-1">5.0 / 5.0</div>
            <p className="text-slate-400 text-sm mb-4">Based on 4 verified Google reviews</p>
            <div className="flex justify-center gap-3">
              <a
                href={MAPS_SHARE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-yellow-400 text-slate-950 font-bold text-sm hover:bg-yellow-300 transition-colors"
              >
                <MapPin className="w-4 h-4" />
                Google Reviews
              </a>
              <Link
                to="/reviews"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-slate-800 border border-slate-700 text-white font-bold text-sm hover:border-yellow-400/40 hover:text-yellow-400 transition-colors"
              >
                All Reviews Page →
              </Link>
            </div>
          </div>

          {/* Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {customerReviews.map((rev) => (
              <div
                key={rev.id}
                className="p-6 rounded-2xl bg-slate-900/50 border border-slate-800 hover:border-yellow-400/30 transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-3">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-yellow-400/10 text-yellow-400 font-bold flex items-center justify-center text-sm border border-yellow-400/30">
                        {rev.author.charAt(0)}
                      </div>
                      <div>
                        <div className="font-bold text-white text-sm">{rev.author}</div>
                        <div className="text-xs text-slate-400">{rev.date}</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-0.5">
                      {[...Array(rev.rating)].map((_, i) => (
                        <Star key={i} className="w-3.5 h-3.5 fill-yellow-400 text-yellow-400" />
                      ))}
                    </div>
                  </div>
                  <p className="text-slate-300 text-sm leading-relaxed italic">
                    "{rev.content}"
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-slate-800/80 text-xs text-yellow-400/90 font-medium">
                  Verified Google Review
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 sm:py-24 bg-slate-900/40 border-y border-slate-800">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="FAQ" title="Frequently Asked Questions" />
          <FaqAccordion faqs={homeFaqs} />
        </div>
      </section>

      {/* Map */}
      <section className="py-20 sm:py-24 bg-slate-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Find Us"
            title="Milton The Electrician — Los Angeles"
            sub={BUSINESS_ADDRESS}
          />
          <GoogleMap />
        </div>
      </section>

      <CallCta />
    </>
  );
}
