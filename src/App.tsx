import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Header, Footer, StickyCallBar } from './components/Layout';
import { services } from './data/services';
import { serviceAreas } from './data/serviceAreas';
import ScrollToTop from './components/ScrollToTop';
import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import ServiceAreas from './pages/ServiceAreas';
import ServiceDetail from './pages/ServiceDetail';
import AreaDetail from './pages/AreaDetail';
import Reviews from './pages/Reviews';
import Contact from './pages/Contact';
import PrivacyPolicy from './pages/PrivacyPolicy';
import Terms from './pages/Terms';
import SitemapPage from './pages/SitemapPage';
import NotFound from './pages/NotFound';

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col">
        <Header />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/services" element={<Services />} />
            <Route path="/service-areas" element={<ServiceAreas />} />
            {services.map((s) => (
              <Route key={s.slug} path={`/${s.slug}`} element={<ServiceDetail />} />
            ))}
            {serviceAreas.map((a) => (
              <Route key={a.slug} path={`/${a.slug}`} element={<AreaDetail />} />
            ))}
            <Route path="/reviews" element={<Reviews />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/privacy-policy" element={<PrivacyPolicy />} />
            <Route path="/terms-and-conditions" element={<Terms />} />
            <Route path="/sitemap.html" element={<SitemapPage />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
        <Footer />
        <StickyCallBar />
      </div>
    </BrowserRouter>
  );
}
