import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  CheckCircle,
  ChevronRight,
  MapPin,
  Star,
  ShieldCheck,
  Award,
  Clock
} from 'lucide-react';
import { SERVICES, COUNTRIES, SUCCESS_STORIES, REVIEWS } from '../constants';

const Home: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'success' | 'reviews'>('success');
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  useEffect(() => {
    COUNTRIES.forEach((country) => {
      const img = new Image();
      img.src = country.heroImage;
    });
  }, []);

  const faqs = [
    {
      q: 'Do you charge upfront consultation fees for initial assessments?',
      a: 'No. Our initial eligibility assessment is 100% free with zero obligation. We evaluate your academic background, travel history, and finances before recommending a formal strategy.'
    },
    {
      q: 'Can you assist if my visa was previously refused?',
      a: 'Yes, a significant portion of our caseload consists of previously refused files. We analyze GCMS notes or embassy refusal letters, correct documentation gaps, and rebuild the application with verifiable evidence.'
    },
    {
      q: 'What is the processing timeline for study and visitor visas?',
      a: 'Visitor visas are typically processed within 2 to 4 weeks, while student permits take between 4 to 8 weeks depending on the host country embassy workload.'
    },
    {
      q: 'Where is your physical office located in Lahore?',
      a: 'We are conveniently located at Office LG12A, Big City Plaza, Liberty Roundabout, Gulberg 3, Lahore. Walk-ins and pre-booked appointments are welcome Monday through Saturday.'
    }
  ];

  return (
    <div className="flex flex-col bg-white">

      {/* ── HERO SECTION ──────────────────────────────────────────────── */}
      <section className="relative min-h-[85vh] flex items-center bg-navy-900 overflow-hidden pt-28 pb-20">
        {/* Subtle Background Pattern */}
        <div
          className="absolute inset-0 opacity-15"
          style={{
            backgroundImage: `radial-gradient(#c5a059 0.75px, transparent 0.75px)`,
            backgroundSize: '32px 32px'
          }}
        />

        {/* Ambient Gradient Glows */}
        <div className="absolute top-1/4 -left-40 w-96 h-96 bg-gold-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-10 right-0 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />

        <div className="container mx-auto px-6 lg:px-12 relative z-10">
          <div className="max-w-3xl animate-fade-in-up">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gold-500/10 border border-gold-500/30 text-gold-400 text-xs font-bold uppercase tracking-widest mb-6">
              <span className="w-2 h-2 rounded-full bg-gold-500 animate-pulse" />
              Licensed Immigration Advisory • Lahore
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-6xl font-serif text-white leading-tight mb-6 tracking-tight">
              Clear Visa Routes. <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-300 via-gold-400 to-gold-500">
                Reliable Outcomes.
              </span>
            </h1>

            <p className="text-base sm:text-lg text-neutral-300 font-light mb-8 max-w-2xl border-l-4 border-gold-500 pl-5 leading-relaxed">
              Navigating international immigration with precision. We specialize in accredited Student Visas, Visitor Visas, Family Sponsorship, and Permanent Settlement for Pakistani applicants.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 mb-10">
              <Link
                to="/contact"
                className="px-8 py-4 bg-gold-500 text-navy-900 font-bold uppercase tracking-wider hover:bg-white hover:text-navy-900 transition-all duration-300 rounded-full text-center shadow-lg shadow-gold-500/20 active:scale-95 text-sm"
              >
                Get in Touch →
              </Link>
              <Link
                to="/services"
                className="px-8 py-4 border border-white/30 text-white font-bold uppercase tracking-wider hover:bg-white/10 hover:border-white transition-all duration-300 rounded-full text-center backdrop-blur-xs text-sm"
              >
                Explore Services
              </Link>
            </div>

            {/* Trust Highlights */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6 border-t border-white/10 text-neutral-300">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-gold-500/15 flex items-center justify-center text-gold-400 shrink-0">
                  <ShieldCheck className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-xs font-bold text-white">Free Profile Audit</p>
                  <p className="text-[11px] text-neutral-400">Zero upfront obligation</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-gold-500/15 flex items-center justify-center text-gold-400 shrink-0">
                  <Award className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-xs font-bold text-white">98% Success Rate</p>
                  <p className="text-[11px] text-neutral-400">1,000+ approved cases</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-gold-500/15 flex items-center justify-center text-gold-400 shrink-0">
                  <Clock className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-xs font-bold text-white">12+ Years Experience</p>
                  <p className="text-[11px] text-neutral-400">Gulberg 3, Lahore</p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ── STATS SECTION ──────────────────────────────────────────────── */}
      <section className="bg-navy-950 border-y border-navy-800 py-10 relative z-20">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 text-center divide-x divide-white/10">
            <div className="px-3">
              <p className="text-3xl sm:text-4xl font-serif text-gold-400 mb-1">1,000+</p>
              <p className="text-neutral-400 text-[11px] uppercase tracking-widest font-bold">Approved Visas</p>
            </div>
            <div className="px-3">
              <p className="text-3xl sm:text-4xl font-serif text-gold-400 mb-1">98%</p>
              <p className="text-neutral-400 text-[11px] uppercase tracking-widest font-bold">Approval Rate</p>
            </div>
            <div className="px-3">
              <p className="text-3xl sm:text-4xl font-serif text-gold-400 mb-1">12+</p>
              <p className="text-neutral-400 text-[11px] uppercase tracking-widest font-bold">Years in Practice</p>
            </div>
            <div className="px-3">
              <p className="text-3xl sm:text-4xl font-serif text-gold-400 mb-1">0</p>
              <p className="text-neutral-400 text-[11px] uppercase tracking-widest font-bold">Hidden Charges</p>
            </div>
          </div>
        </div>
      </section>

      {/* ── CORE SERVICES ──────────────────────────────────────────────── */}
      <section className="py-16 bg-neutral-50/70">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="max-w-2xl mb-10">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-gold-600 block mb-2">
              Expert Practice Areas
            </span>
            <h2 className="text-3xl sm:text-4xl font-serif text-navy-900 tracking-tight">
              Our Visa & Advisory Services
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICES.map((service) => (
              <Link
                key={service.id}
                to={`/services/${service.id}`}
                className="group bg-white p-8 rounded-3xl shadow-xs hover:shadow-xl transition-all duration-300 border border-neutral-200/80 hover:border-gold-300 flex flex-col hover:-translate-y-1.5"
              >
                <div className="w-14 h-14 bg-navy-900 text-gold-400 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-gold-500 group-hover:text-navy-900 transition-colors duration-300 shadow-md">
                  <service.icon className="w-7 h-7" />
                </div>

                <h3 className="text-xl font-serif text-navy-900 mb-3 group-hover:text-gold-600 transition-colors">
                  {service.title}
                </h3>

                <p className="text-neutral-500 text-sm mb-6 flex-grow leading-relaxed">
                  {service.shortDescription}
                </p>

                <div className="flex items-center justify-between pt-4 border-t border-neutral-100 text-xs font-bold uppercase tracking-wider text-navy-800 group-hover:text-gold-600 transition-colors">
                  <span>Explore Route</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── TOP DESTINATIONS ───────────────────────────────────────────── */}
      <section className="py-16 bg-navy-900 text-white relative overflow-hidden">
        <div className="container mx-auto px-6 lg:px-12 relative z-10">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-gold-400 block mb-2">
              Global Horizons
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif mb-4">
              Explore Countries We Serve
            </h2>
            <p className="text-neutral-400 text-sm sm:text-base leading-relaxed">
              Targeted documentation and legal representation for the world's most sought-after study and visit destinations.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {COUNTRIES.map((country) => (
              <Link
                key={country.code}
                to={`/country/${country.code}`}
                className="group relative h-72 rounded-3xl overflow-hidden shadow-lg transition-all duration-500 hover:-translate-y-2 border border-white/10"
              >
                <img
                  src={country.heroImage}
                  alt={country.name}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-950/50 to-transparent opacity-90 group-hover:opacity-80 transition-opacity" />

                <div className="absolute inset-0 p-6 flex flex-col justify-between">
                  <div className="flex justify-between items-start">
                    <span className="px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-[11px] font-bold tracking-wider text-white border border-white/20 flex items-center gap-1.5">
                      <img
                        src={`https://flagcdn.com/w20/${country.code}.png`}
                        alt=""
                        className="w-3.5 h-2.5 rounded-xs object-cover"
                      />
                      {country.processingTime}
                    </span>
                  </div>

                  <div>
                    <h3 className="text-2xl font-serif text-white group-hover:text-gold-400 transition-colors mb-1">
                      {country.name}
                    </h3>
                    <p className="text-xs text-neutral-300 line-clamp-1 mb-2 font-light">
                      {country.description}
                    </p>
                    <div className="flex items-center gap-1 text-gold-400 text-[11px] font-bold uppercase tracking-wider">
                      <span>View Requirements</span>
                      <ChevronRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── SUCCESS STORIES & CLIENT REVIEWS (6 & 6) ─────────────────── */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="text-center max-w-2xl mx-auto mb-8">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-gold-600 block mb-2">
              Verified Client Outcomes
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif text-navy-900 mb-4">
              Real Stories. Real Approvals.
            </h2>
            <p className="text-neutral-500 text-sm sm:text-base">
              Explore authentic cases handled by our senior consultants for applicants across Pakistan.
            </p>
          </div>

          {/* Interactive Toggle Switch */}
          <div className="flex justify-center mb-10">
            <div className="inline-flex items-center gap-1.5 bg-neutral-100 p-1.5 rounded-full border border-neutral-200 shadow-inner">
              <button
                onClick={() => setActiveTab('success')}
                className={`px-6 sm:px-8 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all duration-300 ${activeTab === 'success'
                    ? 'bg-navy-900 text-white shadow-md'
                    : 'text-neutral-600 hover:text-navy-900'
                  }`}
              >
                Success Stories
              </button>
              <button
                onClick={() => setActiveTab('reviews')}
                className={`px-6 sm:px-8 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all duration-300 ${activeTab === 'reviews'
                    ? 'bg-navy-900 text-white shadow-md'
                    : 'text-neutral-600 hover:text-navy-900'
                  }`}
              >
                Feedbacks
              </button>
            </div>
          </div>

          {/* Tab 1: Exactly 6 Success Stories */}
          {activeTab === 'success' ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {SUCCESS_STORIES.slice(0, 6).map((story) => (
                <Link
                  key={story.id}
                  to={`/success-stories/${story.id}`}
                  className="group bg-neutral-50/80 rounded-3xl border border-neutral-200/70 p-7 flex flex-col hover:shadow-xl transition-all duration-300 hover:-translate-y-1 hover:border-gold-300"
                >
                  <div className="flex items-center gap-4 mb-5">
                    <img
                      src={story.imageUrl}
                      alt={story.name}
                      className="w-14 h-14 rounded-full object-cover ring-2 ring-gold-500/40 shrink-0 shadow-sm"
                    />
                    <div className="min-w-0">
                      <h3 className="text-base font-serif font-bold text-navy-900 group-hover:text-gold-600 transition-colors truncate">
                        {story.name}
                      </h3>
                      <p className="text-xs text-neutral-500 flex items-center gap-1 mt-0.5">
                        <MapPin className="w-3 h-3 text-gold-500 shrink-0" /> {story.destination}
                      </p>
                    </div>
                  </div>

                  <div className="inline-block self-start px-3 py-1 rounded-full bg-navy-900 text-gold-400 text-[10px] font-bold uppercase tracking-wider mb-4">
                    {story.visaType}
                  </div>

                  <p className="text-sm text-neutral-600 leading-relaxed mb-6 flex-grow font-light">
                    {story.story}
                  </p>

                  <div className="flex flex-wrap gap-2 pt-4 border-t border-neutral-200/60 mb-4">
                    <span className="px-3 py-1 rounded-full bg-neutral-200/80 text-neutral-600 text-[10px] font-bold uppercase tracking-wider">
                      {story.beforeStatus}
                    </span>
                    <span className="px-3 py-1 rounded-full bg-green-50 text-green-700 border border-green-200 text-[10px] font-bold uppercase tracking-wider">
                      {story.afterStatus}
                    </span>
                  </div>

                  <div className="flex items-center justify-between text-gold-600 font-bold uppercase tracking-wider text-[11px] group-hover:text-navy-900 transition-colors">
                    <span>Read Full Story</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            /* Tab 2: Exactly 6 Client Feedbacks */
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {REVIEWS.slice(0, 6).map((review) => (
                <div
                  key={review.id}
                  className="bg-neutral-50/80 rounded-3xl border border-neutral-200/70 p-7 flex flex-col hover:shadow-xl transition-all duration-300 hover:border-gold-300 hover:-translate-y-1"
                >
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-1">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star
                          key={i}
                          className="w-4 h-4 text-gold-500 fill-gold-500"
                        />
                      ))}
                    </div>
                    <span className="text-[10px] uppercase font-bold text-neutral-400">
                      {review.date}
                    </span>
                  </div>

                  <p className="text-sm text-neutral-600 leading-relaxed mb-6 flex-grow italic font-serif">
                    "{review.quote}"
                  </p>

                  <div className="flex items-center gap-3 pt-4 border-t border-neutral-200/60">
                    <img
                      src={review.imageUrl}
                      alt={review.name}
                      className="w-11 h-11 rounded-full object-cover ring-2 ring-gold-500/40 shrink-0 shadow-sm"
                    />
                    <div className="min-w-0">
                      <h4 className="text-sm font-bold text-navy-900 truncate">
                        {review.name}
                      </h4>
                      <p className="text-[11px] text-green-700 font-medium flex items-center gap-1">
                        <CheckCircle className="w-3 h-3" /> Verified Client
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ── FAQ SECTION (Simplicity & Clarity) ─────────────────────────── */}
      <section className="py-14 bg-neutral-50/70 border-t border-neutral-200/60">
        <div className="container mx-auto px-6 lg:px-12 max-w-4xl">
          <div className="text-center mb-8">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-gold-600 block mb-2">
              Common Inquiries
            </span>
            <h2 className="text-3xl font-serif text-navy-900">
              Clear Answers. No Ambiguity.
            </h2>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl border border-neutral-200/80 shadow-xs overflow-hidden transition-all duration-200"
              >
                <button
                  onClick={() => setOpenFaq(openFaq === index ? null : index)}
                  className="w-full text-left px-6 py-4.5 flex items-center justify-between gap-4 font-serif text-base font-bold text-navy-900 hover:text-gold-600 transition-colors"
                >
                  <span>{faq.q}</span>
                  <span className={`w-7 h-7 rounded-full flex items-center justify-center bg-neutral-100 text-navy-900 shrink-0 transition-transform duration-200 ${openFaq === index ? 'rotate-180 bg-gold-500 text-navy-900' : ''
                    }`}>
                    ↓
                  </span>
                </button>
                {openFaq === index && (
                  <div className="px-6 pb-5 pt-1 text-sm text-neutral-600 leading-relaxed border-t border-neutral-100">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CALL TO ACTION ────────────────────────────────────────────── */}
      <section className="py-16 bg-navy-900 text-white text-center relative overflow-hidden">
        <div className="container mx-auto px-6 relative z-10 max-w-3xl">
          <span className="w-12 h-1 bg-gold-500 mx-auto block rounded-full mb-4" />
          <h2 className="text-3xl sm:text-5xl font-serif mb-4 tracking-tight">
            Begin Your Assessment Today
          </h2>
          <p className="text-neutral-300 text-base sm:text-lg leading-relaxed mb-6 max-w-xl mx-auto font-light">
            Avoid procedural errors and costly application delays. Speak with our certified consultants in Gulberg 3, Lahore or online.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link
              to="/contact"
              className="px-10 py-4 bg-gold-500 hover:bg-white text-navy-900 font-bold tracking-wider uppercase transition-all duration-300 rounded-full shadow-xl active:scale-95 text-xs sm:text-sm"
            >
              Contact Our Advisors
            </Link>
            <a
              href="https://wa.me/923398410100?text=Hello%20Apex%20Route,%20I%20would%20like%20to%20inquire%20about%20a%20visa%20assessment."
              target="_blank"
              rel="noreferrer"
              className="px-10 py-4 border border-white/30 hover:border-gold-400 hover:text-gold-400 text-white font-bold tracking-wider uppercase transition-all duration-300 rounded-full text-xs sm:text-sm"
            >
              Chat on WhatsApp 💬
            </a>
          </div>
        </div>
      </section>

    </div>
  );
};

export default Home;