import { useState, useEffect } from 'react';
import {
  Phone,
  Zap,
  Wrench,
  Lightbulb,
  AlertTriangle,
  Home,
  Building2,
  Cpu,
  ShieldCheck,
  CheckCircle2,
  Award,
  ThumbsUp,
  MapPin,
  ChevronRight,
  Menu,
  X,
  Sparkles,
  PhoneCall,
  SearchCheck,
  Check
} from 'lucide-react';

const PHONE_NUMBER = "(424) 512-1540";
const PHONE_TEL = "tel:+14245121540";
const BUSINESS_ADDRESS = "5151 W Pico Blvd #335, Los Angeles, CA 90019, United States";

export default function App() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Services', href: '#services' },
    { name: 'Why Choose Us', href: '#why-choose-us' },
    { name: 'About Us', href: '#about' },
  ];

  const services = [
    {
      title: 'Electrical Repairs',
      desc: 'Fast, dependable repairs for faulty circuits, broken outlets, tripped breakers, and everyday electrical glitches.',
      icon: Wrench,
      image: 'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=800&q=80',
    },
    {
      title: 'Electrical Installation',
      desc: 'Expert installation of dedicated wiring, outlets, switches, modern appliances, and heavy-duty electric systems.',
      icon: Zap,
      image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=800&q=80',
    },
    {
      title: 'Lighting Installation',
      desc: 'Interior and exterior lighting solutions, energy-efficient LED upgrades, chandeliers, recessed lights, and fixtures.',
      icon: Lightbulb,
      image: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=800&q=80',
    },
    {
      title: 'Electrical Troubleshooting',
      desc: 'Accurate diagnostics to locate hidden wiring hazards, intermittent power failures, and voltage anomalies.',
      icon: AlertTriangle,
      image: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=800&q=80',
    },
    {
      title: 'Residential Electrical Services',
      desc: 'Comprehensive electrical care tailored for homes, apartments, and residential properties across Los Angeles.',
      icon: Home,
      image: 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=800&q=80',
    },
    {
      title: 'Commercial Electrical Services',
      desc: 'Specialized electrical service for retail shops, offices, and commercial spaces needing reliable power.',
      icon: Building2,
      image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80',
    },
    {
      title: 'Electrical Panel Services',
      desc: 'Service panel inspections, breaker box upgrades, subpanel setups, and capacity expansion for modern loads.',
      icon: Cpu,
      image: 'https://images.unsplash.com/photo-1608613304899-ea8098577e38?auto=format&fit=crop&w=800&q=80',
    },
    {
      title: 'Electrical Maintenance',
      desc: 'Routine safety check-ups, preventative maintenance, and code compliance inspections to preserve safety.',
      icon: ShieldCheck,
      image: 'https://images.unsplash.com/photo-1581092335397-9583fe92d232?auto=format&fit=crop&w=800&q=80',
    },
  ];

  const highlights = [
    {
      title: 'Professional Electrical Services',
      desc: 'Dedicated to industry-standard electrical workmanship with prompt and respectful service on every call.',
      icon: Zap,
    },
    {
      title: 'Reliable Solutions',
      desc: 'Practical, safe, and dependable electrical fixes that address the root cause of electrical issues.',
      icon: CheckCircle2,
    },
    {
      title: 'Quality Workmanship',
      desc: 'Clean, code-compliant, and durable installations built to withstand daily demand with total safety.',
      icon: Award,
    },
    {
      title: 'Customer Satisfaction',
      desc: 'Clear communication, transparent service, and a friendly approach focused on client peace of mind.',
      icon: ThumbsUp,
    },
    {
      title: 'Attention to Detail',
      desc: 'Thorough inspection, clean wiring runs, and precision safety protocols on every single electrical task.',
      icon: SearchCheck,
    },
  ];

  return (
    <div className="min-h-screen bg-[#070b14] text-slate-100 flex flex-col font-sans selection:bg-amber-400 selection:text-slate-950">
      
      {/* 1. TOP BAR & STICKY HEADER */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'bg-[#0a0f1d]/95 backdrop-blur-md shadow-xl shadow-black/40 border-b border-slate-800/80 py-3.5'
            : 'bg-gradient-to-b from-[#070b14]/95 via-[#070b14]/70 to-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            
            {/* Logo */}
            <a href="#" className="flex items-center gap-3 group focus:outline-none">
              <div className="w-10 h-10 rounded-xl bg-amber-400 text-slate-950 flex items-center justify-center font-black shadow-lg shadow-amber-400/25 group-hover:bg-amber-300 transition-colors">
                <Zap className="w-6 h-6 fill-slate-950" />
              </div>
              <div>
                <span className="text-xl sm:text-2xl font-black tracking-tight text-white block leading-none">
                  Milton <span className="text-amber-400 font-extrabold">The Electrician</span>
                </span>
                <span className="text-[11px] uppercase tracking-wider text-slate-400 font-semibold block mt-1">
                  Los Angeles Electrical Services
                </span>
              </div>
            </a>

            {/* Desktop Navigation Links */}
            <nav className="hidden md:flex items-center gap-8">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="text-sm font-semibold text-slate-300 hover:text-amber-400 transition-colors tracking-wide"
                >
                  {link.name}
                </a>
              ))}
            </nav>

            {/* Header CTA Button */}
            <div className="hidden sm:flex items-center gap-4">
              <a
                href={PHONE_TEL}
                className="inline-flex items-center gap-2.5 px-5 py-2.5 rounded-xl bg-amber-400 text-slate-950 font-bold text-sm tracking-wide shadow-md shadow-amber-400/30 hover:bg-amber-300 hover:scale-[1.02] active:scale-[0.98] transition-all"
              >
                <Phone className="w-4 h-4 fill-slate-950 animate-bounce" />
                <span>Call Now: {PHONE_NUMBER}</span>
              </a>
            </div>

            {/* Mobile Hamburger Button */}
            <div className="flex md:hidden items-center gap-3">
              <a
                href={PHONE_TEL}
                className="p-2.5 rounded-lg bg-amber-400 text-slate-950 font-bold shadow-md shadow-amber-400/20"
                aria-label="Call Now"
              >
                <Phone className="w-5 h-5 fill-slate-950" />
              </a>
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 rounded-lg bg-slate-800/80 text-slate-200 border border-slate-700/60 focus:outline-none"
                aria-label="Toggle Menu"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-[#0c1222] border-b border-slate-800 px-6 py-5 shadow-2xl transition-all">
            <nav className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-base font-semibold text-slate-200 hover:text-amber-400 py-1 transition-colors"
                >
                  {link.name}
                </a>
              ))}
              <div className="pt-2 border-t border-slate-800 flex flex-col gap-3">
                <div className="text-xs text-slate-400 flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-amber-400" /> Los Angeles, CA
                </div>
                <a
                  href={PHONE_TEL}
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center justify-center gap-2.5 py-3 rounded-xl bg-amber-400 text-slate-950 font-extrabold text-sm shadow-lg shadow-amber-400/25"
                >
                  <Phone className="w-4 h-4 fill-slate-950" />
                  <span>Call Now: {PHONE_NUMBER}</span>
                </a>
              </div>
            </nav>
          </div>
        )}
      </header>

      {/* 2. HERO SECTION */}
      <section className="relative pt-36 pb-24 md:pt-48 md:pb-36 lg:pt-52 lg:pb-40 overflow-hidden flex items-center min-h-[85vh]">
        {/* Background Electrical Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=2000&q=85"
            alt="Professional Electrician at work in Los Angeles"
            className="w-full h-full object-cover object-center scale-105 filter brightness-95"
          />
          {/* Deep Navy/Charcoal Gradient Overlays */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#070b14] via-[#070b14]/92 to-[#0a1226]/80" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#070b14] via-transparent to-[#070b14]/60" />
          
          {/* Tech Grid Effect for Modern Electrical Feel */}
          <div 
            className="absolute inset-0 opacity-10 pointer-events-none" 
            style={{
              backgroundImage: 'radial-gradient(circle at 1px 1px, #facc15 1px, transparent 0)',
              backgroundSize: '40px 40px'
            }}
          />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="max-w-3xl">
            
            {/* Trust Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900/80 border border-amber-400/30 text-amber-300 text-xs sm:text-sm font-semibold mb-6 backdrop-blur-sm shadow-md">
              <span className="flex h-2 w-2 rounded-full bg-amber-400 animate-ping" />
              <span>Prompt & Reliable Electrical Service in Los Angeles</span>
            </div>

            {/* Headline */}
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black text-white tracking-tight leading-[1.08] mb-6">
              Professional <br className="hidden sm:inline" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-amber-300 to-yellow-200">
                Electrical Services
              </span> <br />
              You Can Trust
            </h1>

            {/* Subheadline */}
            <p className="text-lg sm:text-xl md:text-2xl text-slate-300 font-normal leading-relaxed mb-8 max-w-2xl">
              Looking for a dependable electrician? Milton The Electrician is here to help with professional electrical solutions.
            </p>

            {/* CTA Group */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 mb-8">
              <a
                href={PHONE_TEL}
                className="glow-amber inline-flex items-center justify-center gap-3 px-8 py-4 sm:py-5 rounded-2xl bg-amber-400 text-slate-950 font-black text-lg sm:text-xl tracking-tight shadow-2xl hover:bg-amber-300 hover:scale-[1.02] active:scale-[0.98] transition-all group"
              >
                <PhoneCall className="w-6 h-6 fill-slate-950 group-hover:rotate-12 transition-transform" />
                <span>CALL NOW – {PHONE_NUMBER}</span>
              </a>
            </div>

            {/* Prominent Phone & Trust Attributes */}
            <div className="pt-4 border-t border-slate-800/80 flex flex-wrap items-center gap-y-3 gap-x-6 text-sm text-slate-300">
              <div className="flex items-center gap-2">
                <Check className="w-4 h-4 text-amber-400 stroke-[3]" />
                <span className="font-medium">Direct Line:</span>
                <a href={PHONE_TEL} className="text-amber-400 font-bold hover:underline">
                  (424) 512-1540
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Check className="w-4 h-4 text-amber-400 stroke-[3]" />
                <span>Prompt Troubleshooting</span>
              </div>
              <div className="flex items-center gap-2">
                <Check className="w-4 h-4 text-amber-400 stroke-[3]" />
                <span>Residential & Commercial</span>
              </div>
            </div>

          </div>
        </div>

        {/* Ambient bottom glow line */}
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-amber-400/50 to-transparent" />
      </section>

      {/* QUICK STATS / TRUST BANNER */}
      <section className="bg-[#0b1224] border-y border-slate-800/80 py-6 sm:py-8 relative z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            <div className="p-3">
              <div className="text-amber-400 font-black text-2xl sm:text-3xl">Los Angeles</div>
              <div className="text-xs sm:text-sm text-slate-400 mt-1 font-medium">Local & Dependable</div>
            </div>
            <div className="p-3">
              <div className="text-amber-400 font-black text-2xl sm:text-3xl">Safe & Clean</div>
              <div className="text-xs sm:text-sm text-slate-400 mt-1 font-medium">Strict Quality Standards</div>
            </div>
            <div className="p-3">
              <div className="text-amber-400 font-black text-2xl sm:text-3xl">Prompt Care</div>
              <div className="text-xs sm:text-sm text-slate-400 mt-1 font-medium">Reliable Scheduling</div>
            </div>
            <div className="p-3">
              <div className="text-amber-400 font-black text-2xl sm:text-3xl">Transparent</div>
              <div className="text-xs sm:text-sm text-slate-400 mt-1 font-medium">Direct Phone Estimates</div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. OUR ELECTRICAL SERVICES SECTION */}
      <section id="services" className="py-20 sm:py-28 bg-[#070b14] relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Section Header */}
          <div className="text-center max-w-3xl mx-auto mb-16 sm:mb-20">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-400/10 border border-amber-400/30 text-amber-400 text-xs sm:text-sm font-semibold tracking-wide uppercase mb-3">
              <Sparkles className="w-3.5 h-3.5" /> What We Do
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white tracking-tight mb-4">
              Our Electrical Services
            </h2>
            <p className="text-slate-400 text-base sm:text-lg">
              Dependable, high-grade electrical solutions for homes and businesses. We handle every project with precision and dedicated care.
            </p>
          </div>

          {/* Service Cards Grid (8 Services) */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            {services.map((service, index) => {
              const IconComp = service.icon;
              return (
                <div
                  key={index}
                  className="group relative bg-[#0d1424] rounded-2xl overflow-hidden border border-slate-800 hover:border-amber-400/50 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl hover:shadow-amber-400/5 flex flex-col justify-between"
                >
                  {/* Card Image with dark gradient */}
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={service.image}
                      alt={service.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500 filter brightness-80 group-hover:brightness-95"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0d1424] via-[#0d1424]/40 to-transparent" />
                    
                    {/* Icon Badge */}
                    <div className="absolute top-4 left-4 w-12 h-12 rounded-xl bg-slate-900/90 border border-amber-400/40 text-amber-400 flex items-center justify-center backdrop-blur-md shadow-lg group-hover:bg-amber-400 group-hover:text-slate-950 transition-colors">
                      <IconComp className="w-6 h-6" />
                    </div>
                  </div>

                  {/* Card Content */}
                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <div>
                      <h3 className="text-xl font-bold text-white mb-2.5 group-hover:text-amber-400 transition-colors">
                        {service.title}
                      </h3>
                      <p className="text-slate-400 text-sm leading-relaxed mb-6">
                        {service.desc}
                      </p>
                    </div>

                    <a
                      href={PHONE_TEL}
                      className="inline-flex items-center justify-between w-full pt-4 border-t border-slate-800/80 text-xs font-bold uppercase tracking-wider text-amber-400 group-hover:text-amber-300"
                    >
                      <span>Inquire Today</span>
                      <ChevronRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
                    </a>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Quick Call Out */}
          <div className="mt-14 p-6 sm:p-8 rounded-2xl bg-gradient-to-r from-[#0d1424] via-[#111b33] to-[#0d1424] border border-amber-400/30 text-center flex flex-col sm:flex-row items-center justify-between gap-6 shadow-xl">
            <div className="text-left">
              <h4 className="text-xl sm:text-2xl font-black text-white">Have a specific electrical job in mind?</h4>
              <p className="text-slate-400 text-sm sm:text-base mt-1">Talk directly with Milton The Electrician to discuss your project.</p>
            </div>
            <a
              href={PHONE_TEL}
              className="whitespace-nowrap inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-amber-400 text-slate-950 font-black text-sm tracking-wide shadow-lg hover:bg-amber-300 hover:scale-105 active:scale-95 transition-all"
            >
              <Phone className="w-4 h-4 fill-slate-950" />
              <span>Call Now: {PHONE_NUMBER}</span>
            </a>
          </div>

        </div>
      </section>

      {/* 4. WHY CHOOSE US SECTION */}
      <section id="why-choose-us" className="py-20 sm:py-28 bg-[#0a0f1d] relative overflow-hidden">
        {/* Decorative electric glow in the corner */}
        <div className="absolute top-1/2 left-0 -translate-y-1/2 w-96 h-96 bg-amber-400/5 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            
            {/* Left Header / Narrative Column */}
            <div className="lg:col-span-5">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-400/10 border border-amber-400/30 text-amber-400 text-xs sm:text-sm font-semibold tracking-wide uppercase mb-3">
                <ShieldCheck className="w-4 h-4" /> Why Choose Us
              </div>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white tracking-tight leading-tight mb-6">
                Committed to Safety, Reliability & Exceptional Craft
              </h2>
              <p className="text-slate-300 text-base sm:text-lg leading-relaxed mb-8">
                Electrical issues demand precision and dependability. When you work with Milton The Electrician, you get direct communication, thoughtful problem-solving, and quality-driven electrical execution.
              </p>

              {/* Direct Call Box */}
              <div className="p-6 rounded-2xl bg-[#0e162a] border border-slate-800 shadow-xl">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-amber-400 text-slate-950 flex items-center justify-center font-bold">
                    <Phone className="w-6 h-6 fill-slate-950" />
                  </div>
                  <div>
                    <span className="text-xs uppercase tracking-wider text-slate-400 font-semibold block">Need Quick Advice?</span>
                    <a href={PHONE_TEL} className="text-xl sm:text-2xl font-black text-white hover:text-amber-400 transition-colors">
                      {PHONE_NUMBER}
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Highlights Column (5 Highlights requested) */}
            <div className="lg:col-span-7 flex flex-col gap-4">
              {highlights.map((item, idx) => {
                const ItemIcon = item.icon;
                return (
                  <div
                    key={idx}
                    className="p-6 rounded-2xl bg-[#0e162a] border border-slate-800/90 hover:border-amber-400/40 hover:bg-[#121c35] transition-all duration-300 flex items-start gap-5 shadow-lg group"
                  >
                    <div className="w-12 h-12 rounded-xl bg-slate-900 border border-slate-700/60 flex items-center justify-center text-amber-400 shrink-0 group-hover:bg-amber-400 group-hover:text-slate-950 transition-colors">
                      <ItemIcon className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="text-lg sm:text-xl font-bold text-white mb-1.5 group-hover:text-amber-400 transition-colors">
                        {item.title}
                      </h3>
                      <p className="text-slate-300 text-sm leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

          </div>

        </div>
      </section>

      {/* 5. ABOUT US SECTION */}
      <section id="about" className="py-20 sm:py-28 bg-[#070b14] relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="bg-gradient-to-br from-[#0c1324] to-[#090d19] border border-slate-800 rounded-3xl p-8 sm:p-12 lg:p-16 shadow-2xl relative overflow-hidden">
            {/* Background Accent Lines */}
            <div className="absolute -right-20 -bottom-20 w-80 h-80 bg-amber-400/10 rounded-full blur-3xl pointer-events-none" />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              
              <div className="lg:col-span-7">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-400/10 border border-amber-400/30 text-amber-400 text-xs sm:text-sm font-semibold tracking-wide uppercase mb-4">
                  <Home className="w-4 h-4" /> About Us
                </div>
                
                {/* Required Headline */}
                <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white tracking-tight mb-6">
                  Your Trusted Local Electrician
                </h2>

                {/* Professional Introduction strictly adhering to instructions */}
                <div className="space-y-4 text-slate-300 text-base sm:text-lg leading-relaxed">
                  <p>
                    Welcome to <strong className="text-white">Milton The Electrician</strong>. We are committed to providing dependable, professional electrical services for homeowners, property managers, and businesses throughout Los Angeles, California.
                  </p>
                  <p>
                    From routine electrical maintenance and lighting installations to intricate troubleshooting and service panel upgrades, our focus is always on safety, precision, and delivering lasting solutions.
                  </p>
                  <p>
                    Conveniently based on Pico Boulevard in Los Angeles, we take pride in serving our local community with prompt communication, honest assessments, and high-quality workmanship on every job.
                  </p>
                </div>

                {/* Location & Contact detail snippet */}
                <div className="mt-8 pt-8 border-t border-slate-800 flex flex-col sm:flex-row items-start sm:items-center gap-6">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-amber-400 shrink-0 mt-1" />
                    <div>
                      <div className="text-white font-bold text-sm">Service Location</div>
                      <div className="text-slate-400 text-xs sm:text-sm">{BUSINESS_ADDRESS}</div>
                    </div>
                  </div>
                </div>

              </div>

              {/* Visual Showcase Card */}
              <div className="lg:col-span-5 relative">
                <div className="relative rounded-2xl overflow-hidden border-2 border-slate-700/80 shadow-2xl group">
                  <img
                    src="https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=1000&q=80"
                    alt="Milton The Electrician Quality Service"
                    className="w-full h-80 sm:h-96 object-cover object-center group-hover:scale-105 transition-transform duration-500 filter brightness-90"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#070b14] via-transparent to-transparent opacity-90" />
                  
                  <div className="absolute bottom-6 left-6 right-6 p-4 rounded-xl bg-slate-900/90 backdrop-blur-md border border-slate-700/80">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-amber-400 text-slate-950 flex items-center justify-center font-bold">
                        <Zap className="w-5 h-5 fill-slate-950" />
                      </div>
                      <div>
                        <div className="text-white font-bold text-sm">Milton The Electrician</div>
                        <a href={PHONE_TEL} className="text-amber-400 text-xs font-semibold hover:underline">
                          Direct: (424) 512-1540
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

            </div>

          </div>

        </div>
      </section>

      {/* 6. STRONG CALL-TO-ACTION SECTION */}
      <section className="py-20 sm:py-28 bg-[#060911] relative overflow-hidden border-t border-slate-800/80">
        {/* Electric yellow background glow */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="w-[600px] h-[300px] bg-amber-400/10 rounded-full blur-[140px]" />
        </div>

        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-400/15 border border-amber-400/40 text-amber-300 text-xs sm:text-sm font-bold tracking-wide uppercase mb-6 shadow-inner">
            <Zap className="w-4 h-4 fill-amber-300" /> Ready to Get Started?
          </div>

          {/* Headline */}
          <h2 className="text-3xl sm:text-5xl md:text-6xl font-black text-white tracking-tight leading-tight mb-6">
            Need Electrical Help? <span className="text-amber-400">Let's Talk!</span>
          </h2>

          {/* Description */}
          <p className="text-slate-300 text-lg sm:text-xl md:text-2xl max-w-2xl mx-auto mb-10 leading-relaxed font-normal">
            Call Milton The Electrician today to discuss your electrical service needs.
          </p>

          {/* Large CTA Button */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href={PHONE_TEL}
              className="glow-amber inline-flex items-center justify-center gap-3.5 px-10 py-5 sm:py-6 rounded-2xl bg-amber-400 text-slate-950 font-black text-xl sm:text-2xl tracking-tight shadow-2xl hover:bg-amber-300 hover:scale-105 active:scale-95 transition-all group"
            >
              <PhoneCall className="w-7 h-7 fill-slate-950 group-hover:rotate-12 transition-transform" />
              <span>CALL NOW – {PHONE_NUMBER}</span>
            </a>
          </div>

          <p className="text-slate-400 text-xs sm:text-sm mt-6">
            Fast, friendly assistance in Los Angeles • Speak directly with an electrical specialist
          </p>

        </div>
      </section>

      {/* 7. FOOTER */}
      <footer className="bg-[#04070d] border-t border-slate-900 py-14 relative z-10 text-slate-400 text-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 pb-12 border-b border-slate-800/60">
            
            {/* Column 1: Brand & Bio */}
            <div>
              <div className="flex items-center gap-2.5 mb-4">
                <div className="w-8 h-8 rounded-lg bg-amber-400 text-slate-950 flex items-center justify-center font-black">
                  <Zap className="w-5 h-5 fill-slate-950" />
                </div>
                <span className="text-xl font-black text-white tracking-tight">
                  Milton <span className="text-amber-400">The Electrician</span>
                </span>
              </div>
              <p className="text-slate-400 text-sm leading-relaxed mb-4 max-w-sm">
                Providing dependable, professional electrical repairs, panel work, lighting, and troubleshooting services in Los Angeles, California.
              </p>
              <a
                href={PHONE_TEL}
                className="inline-flex items-center gap-2 text-amber-400 font-bold hover:text-amber-300 text-base"
              >
                <Phone className="w-4 h-4 fill-amber-400" />
                {PHONE_NUMBER}
              </a>
            </div>

            {/* Column 2: Navigation Links */}
            <div>
              <h4 className="text-white font-bold text-sm uppercase tracking-wider mb-4">
                Quick Navigation
              </h4>
              <ul className="space-y-2.5">
                <li>
                  <a href="#services" className="hover:text-amber-400 transition-colors">
                    Our Electrical Services
                  </a>
                </li>
                <li>
                  <a href="#why-choose-us" className="hover:text-amber-400 transition-colors">
                    Why Choose Us
                  </a>
                </li>
                <li>
                  <a href="#about" className="hover:text-amber-400 transition-colors">
                    About Us
                  </a>
                </li>
                <li>
                  <a href={PHONE_TEL} className="text-amber-400 font-semibold hover:underline">
                    Call Direct: {PHONE_NUMBER}
                  </a>
                </li>
              </ul>
            </div>

            {/* Column 3: Contact & Address */}
            <div>
              <h4 className="text-white font-bold text-sm uppercase tracking-wider mb-4">
                Business Information
              </h4>
              <div className="space-y-3 text-slate-300">
                <div className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-amber-400 shrink-0 mt-1" />
                  <span>
                    5151 W Pico Blvd #335,<br />
                    Los Angeles, CA 90019, United States
                  </span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Phone className="w-4 h-4 text-amber-400 shrink-0" />
                  <a href={PHONE_TEL} className="hover:text-amber-400 text-white font-semibold">
                    {PHONE_NUMBER}
                  </a>
                </div>
              </div>
            </div>

          </div>

          {/* Bottom Copyright & Notes */}
          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
            <div>
              © {new Date().getFullYear()} Milton The Electrician. All rights reserved.
            </div>
            <div className="flex items-center gap-6">
              <span>Los Angeles, CA</span>
              <span>•</span>
              <a href={PHONE_TEL} className="hover:text-amber-400">
                {PHONE_NUMBER}
              </a>
            </div>
          </div>

        </div>
      </footer>

      {/* Floating Call Button for Mobile screens (sticky bottom bar) */}
      <div className="sm:hidden fixed bottom-4 left-4 right-4 z-40">
        <a
          href={PHONE_TEL}
          className="glow-amber flex items-center justify-center gap-3 w-full py-4 rounded-xl bg-amber-400 text-slate-950 font-black text-base shadow-2xl active:scale-95 transition-transform"
        >
          <PhoneCall className="w-5 h-5 fill-slate-950" />
          <span>CALL NOW: {PHONE_NUMBER}</span>
        </a>
      </div>

    </div>
  );
}
