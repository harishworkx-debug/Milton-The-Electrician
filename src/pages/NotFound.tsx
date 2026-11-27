import { Link } from 'react-router-dom';
import { PHONE_TEL, PHONE_DISPLAY } from '../data/business';
import Seo from '../components/Seo';

export default function NotFound() {
  return (
    <>
      <Seo title="Page Not Found | Milton The Electrician" description="The page you were looking for was not found." canonical="/404" />
      <section className="py-24 sm:py-32 bg-slate-950">
        <div className="max-w-2xl mx-auto px-4 text-center">
          <div className="text-7xl font-black text-yellow-400 mb-4">404</div>
          <h1 className="text-2xl sm:text-3xl font-black text-white mb-4">This Page Could Not Be Found</h1>
          <p className="text-slate-400 mb-8">
            The page may have moved. Try our homepage, our electrical services, or just call us.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link
              to="/"
              className="px-6 py-3 rounded-xl bg-slate-900 border border-slate-700 text-white font-bold hover:border-yellow-400/50 hover:text-yellow-400 transition-colors"
            >
              Back to Home
            </Link>
            <a
              href={PHONE_TEL}
              className="px-6 py-3 rounded-xl bg-yellow-400 text-slate-950 font-extrabold hover:bg-yellow-300 transition-colors"
            >
              Call {PHONE_DISPLAY}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
