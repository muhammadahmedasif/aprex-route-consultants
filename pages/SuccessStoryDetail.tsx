import React from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { ArrowLeft, MapPin, FileText, Calendar, Clock, ShieldCheck, Quote } from 'lucide-react';
import { SUCCESS_STORIES, COUNTRIES } from '../constants';

const SuccessStoryDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const story = SUCCESS_STORIES.find((s) => s.id === id);

  if (!story) {
    return <Navigate to="/" replace />;
  }

  const country = COUNTRIES.find((c) => c.name === story.destination);
  const heroImage = country ? country.heroImage : '/images/uk.webp';

  return (
    <div className="bg-neutral-50 min-h-screen">

      {/* HERO SECTION */}
      <div className="relative h-[55vh] md:h-[70vh] w-full overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url('${heroImage}')` }}
        >
          <div className="absolute inset-0 bg-navy-900/70"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-neutral-50 via-transparent to-navy-900/50"></div>
        </div>

        <div className="absolute inset-0 flex items-center">
          <div className="container mx-auto px-6 lg:px-12 pt-20">
            <Link to="/" className="inline-flex items-center text-white/80 hover:text-gold-500 transition-colors mb-8 text-sm uppercase tracking-widest font-medium backdrop-blur-md bg-white/5 px-4 py-2 rounded-full border border-white/10">
              <ArrowLeft className="w-4 h-4 mr-2" /> Back to Home
            </Link>

            <div className="animate-fade-in-up">
              <span className="text-gold-400 font-bold uppercase tracking-[0.2em] text-sm block mb-3">Client Success Story</span>
              <h1 className="text-3xl md:text-6xl font-serif text-white leading-tight mb-4">{story.name}</h1>
              <p className="text-neutral-200 text-lg font-light flex flex-wrap items-center gap-2">
                <MapPin className="w-4 h-4 text-gold-400" /> {story.destination}
                <span className="text-neutral-500">•</span>
                {story.visaType}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* MAIN CONTENT GRID */}
      <div className="container mx-auto px-6 lg:px-12 -mt-24 relative z-10 pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

          {/* LEFT COLUMN */}
          <div className="lg:col-span-2 space-y-8 animate-fade-in-up delay-100">

            {/* Client Profile Card */}
            <div className="bg-white p-8 md:p-10 rounded-[2.5rem] shadow-xl">
              <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6 mb-8">
                <img
                  src={story.imageUrl}
                  alt={story.name}
                  className="w-24 h-24 md:w-28 md:h-28 rounded-full object-cover ring-4 ring-gold-500/40 shadow-xl shrink-0"
                />
                <div className="text-center sm:text-left">
                  <h2 className="text-2xl md:text-3xl font-serif text-navy-900 mb-1">{story.name}</h2>
                  <p className="text-neutral-500 text-sm mt-3 max-w-xl">
                    Our team handled every step of {story.name.split(' ')[0]}'s journey, from the first consultation to the final approval letter.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 border-t border-neutral-100 pt-8">
                <div className="flex flex-col items-center text-center gap-2">
                  <FileText className="w-5 h-5 text-gold-600" />
                  <span className="text-[10px] font-bold uppercase tracking-widest text-neutral-400">Visa Type</span>
                  <span className="text-sm text-navy-900 font-medium text-center">{story.visaType}</span>
                </div>
                <div className="flex flex-col items-center text-center gap-2">
                  <Calendar className="w-5 h-5 text-gold-600" />
                  <span className="text-[10px] font-bold uppercase tracking-widest text-neutral-400">Approved</span>
                  <span className="text-sm text-navy-900 font-medium">{story.date}</span>
                </div>
                <div className="flex flex-col items-center text-center gap-2">
                  <Clock className="w-5 h-5 text-gold-600" />
                  <span className="text-[10px] font-bold uppercase tracking-widest text-neutral-400">Timeline</span>
                  <span className="text-sm text-navy-900 font-medium">{story.timeline}</span>
                </div>
                <div className="flex flex-col items-center text-center gap-2">
                  <ShieldCheck className="w-5 h-5 text-gold-600" />
                  <span className="text-[10px] font-bold uppercase tracking-widest text-neutral-400">Status</span>
                  <span className="text-sm text-navy-900 font-medium">{story.afterStatus}</span>
                </div>
              </div>
            </div>

            {/* Before / After */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white p-8 rounded-[2.5rem] shadow-xl border border-neutral-100">
                <p className="text-xs text-neutral-400 uppercase tracking-widest font-bold mb-2">Before Apex Route</p>
                <p className="text-navy-900 font-medium">{story.beforeStatus}</p>
              </div>
              <div className="bg-white p-8 rounded-[2.5rem] shadow-xl border border-gold-500/30">
                <p className="text-xs text-gold-600 uppercase tracking-widest font-bold mb-2">The Outcome</p>
                <p className="text-navy-900 font-medium">{story.afterStatus}</p>
              </div>
            </div>

            {/* The Journey */}
            <div className="bg-white p-8 md:p-10 rounded-[2.5rem] shadow-xl">
              <h2 className="text-2xl font-serif text-navy-900 mb-8 flex items-center gap-3">
                <span className="w-8 h-1 bg-gold-500 rounded-full"></span> The Journey
              </h2>
              {story.fullStory.split('\n\n').map((para, idx) => (
                <p key={idx} className="text-neutral-600 leading-relaxed text-lg mb-6">
                  {para}
                </p>
              ))}
            </div>

            {/* Process Timeline */}
            <div className="bg-white p-8 md:p-10 rounded-[2.5rem] shadow-xl">
              <h2 className="text-2xl font-serif text-navy-900 mb-8 flex items-center gap-3">
                <span className="w-8 h-1 bg-gold-500 rounded-full"></span> How We Got There
              </h2>
              <div className="space-y-8">
                {story.process.map((step, idx) => (
                  <div key={idx} className="flex gap-6 relative">
                    {idx !== story.process.length - 1 && (
                      <div className="absolute left-[19px] top-10 bottom-[-32px] w-0.5 bg-neutral-200"></div>
                    )}
                    <div className="shrink-0 w-10 h-10 rounded-full bg-navy-900 text-white flex items-center justify-center font-bold font-serif shadow-lg z-10 ring-4 ring-white">
                      {idx + 1}
                    </div>
                    <div className="pt-2">
                      <h4 className="text-lg font-medium text-navy-900 mb-1">{step}</h4>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* RIGHT COLUMN (Sidebar) */}
          <div className="lg:col-span-1 space-y-6 animate-fade-in-up delay-200">

            {/* Quote Card */}
            <div className="bg-navy-900 text-white p-8 rounded-[2.5rem] shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-gold-500/10 rounded-full -mr-16 -mt-16 blur-xl"></div>
              <Quote className="w-8 h-8 text-gold-500 mb-6" />
              <p className="text-neutral-200 leading-relaxed mb-6 italic">
                "{story.story}"
              </p>
              <p className="text-xs text-neutral-400 uppercase tracking-widest font-bold">- {story.name}</p>
            </div>

            {/* CTA Card */}
            <div className="bg-white p-8 rounded-[2.5rem] shadow-xl border border-neutral-100 text-center">
              <div className="w-16 h-16 bg-gold-50 rounded-full flex items-center justify-center mx-auto mb-4 text-gold-600">
                <ShieldCheck className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-serif text-navy-900 mb-3">Your Story Could Be Next</h3>
              <p className="text-neutral-500 text-sm mb-6">
                Every case is unique. Get a professional assessment for your {story.visaType} to {story.destination}.
              </p>
              <Link
                to="/contact"
                className="block w-full py-4 bg-navy-900 text-white font-bold uppercase tracking-widest text-xs rounded-full hover:bg-gold-500 hover:text-navy-900 transition-colors shadow-lg text-center"
              >
                Book Consultation
              </Link>
            </div>

            {/* Other Stories */}
            <div className="bg-white p-8 rounded-[2.5rem] shadow-xl border border-neutral-100">
              <h3 className="text-lg font-serif text-navy-900 mb-6">More Success Stories</h3>
              <div className="space-y-4">
                {SUCCESS_STORIES.filter((s) => s.id !== story.id).slice(0, 3).map((other) => (
                  <Link
                    key={other.id}
                    to={`/success-stories/${other.id}`}
                    className="flex items-center gap-3 p-3 rounded-2xl hover:bg-neutral-50 transition-colors group"
                  >
                    <img
                      src={other.imageUrl}
                      alt={other.name}
                      className="w-10 h-10 rounded-full object-cover ring-2 ring-gold-500/30 shrink-0"
                    />
                    <div className="min-w-0">
                      <p className="text-sm font-serif text-navy-900 truncate group-hover:text-gold-600 transition-colors">{other.name}</p>
                      <p className="text-[10px] font-bold uppercase tracking-widest text-neutral-400">{other.destination} • {other.visaType}</p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>

          </div>

        </div>
      </div>

    </div>
  );
};

export default SuccessStoryDetail;
