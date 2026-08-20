import React, { useState, useRef, useEffect, useCallback } from 'react';
import {
  MessageCircle, X, Send, Loader2, ChevronDown,
  CheckCircle2, Phone, MapPin, Mail, Sparkles,
} from 'lucide-react';

// ─── Types ───────────────────────────────────────────────────────────────────

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
  showForm?: boolean;
}

interface BookingFormData {
  name: string;
  email: string;
  phone: string;
  service: string;
  country: string;
  message: string;
}

// ─── Constants ────────────────────────────────────────────────────────────────

const VISA_SERVICES = [
  'Study Visa Guidance',
  'Skilled Worker Visa',
  'Visitor / Tourist Visa',
  'Family Sponsorship',
  'Business & Investor Visa',
  'Permanent Residency',
  'Other / Not Sure Yet',
];

const DESTINATION_COUNTRIES = [
  'Canada', 'United Kingdom', 'Australia', 'United States',
  'Germany', 'UAE', 'New Zealand', 'Ireland', 'France',
  'Italy', 'Portugal', 'Schengen Area (Europe)', 'Other',
];

const INITIAL_MESSAGE: Message = {
  id: 'init-0',
  role: 'assistant',
  content: `Hello! I'm **Apex AI**, your personal immigration consultant at **Apex Route Consultants**. ✨\n\nI'm here to guide you through every step of your visa journey — whether you're planning to study, work, or settle abroad.\n\nHow can I help you today? Tell me your destination or what you have in mind!`,
  timestamp: new Date(),
};

const QUICK_REPLIES = [
  '🎓 Study Visa options',
  '💼 Work Visa guidance',
  '✈️ Visit Visa requirements',
  '📋 Book a consultation',
];

// ─── Robust Markdown Renderer ─────────────────────────────────────────────────

function renderMarkdown(text: string): string {
  if (!text) return '';
  let html = text;

  // 1. Bold and Italic
  html = html.replace(/\*\*(.*?)\*\*/g, '<strong class="font-bold text-inherit">$1</strong>');
  html = html.replace(/\*(.*?)\*/g, '<em class="italic">$1</em>');

  // 2. Convert lines starting with * or - into <li> elements
  html = html.replace(/^[\*-]\s+(.*)$/gm, '<li>$1</li>');

  // 3. Wrap consecutive <li> elements in a styled <ul>
  html = html.replace(/(<li>.*<\/li>(?:\n<li>.*<\/li>)*)/g, '<ul class="list-disc ml-5 space-y-1 my-2">$1</ul>');

  // 4. Split by double newlines into paragraphs, preserving <ul> blocks
  html = html.split(/\n\n+/).map(p => {
    if (p.trim().startsWith('<ul')) return p; // Don't wrap lists in <p>
    return `<p class="mb-2 last:mb-0 leading-relaxed">${p.replace(/\n/g, '<br/>')}</p>`;
  }).join('');

  return html;
}

// ─── Typing Indicator ─────────────────────────────────────────────────────────

const TypingIndicator: React.FC = () => (
  <div className="flex items-end gap-2 mb-4">
    <div className="w-7 h-7 rounded-full bg-white border border-neutral-100 flex items-center justify-center flex-shrink-0 shadow-sm overflow-hidden p-0.5">
      <img src="/images/favicon.png" alt="Apex Logo" className="w-full h-full object-contain" />
    </div>
    <div className="bg-white border border-neutral-100 rounded-2xl rounded-bl-sm px-4 py-3 shadow-sm">
      <div className="flex items-center gap-1">
        <span className="w-2 h-2 bg-navy-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
        <span className="w-2 h-2 bg-navy-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
        <span className="w-2 h-2 bg-navy-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
      </div>
    </div>
  </div>
);

// ─── Booking Form Component ───────────────────────────────────────────────────

interface BookingFormProps {
  onSubmit: (data: BookingFormData) => Promise<void>;
  isSubmitting: boolean;
  isSubmitted: boolean;
  appointmentId: string | null;
  error: string | null;
}

const BookingForm: React.FC<BookingFormProps> = ({
  onSubmit, isSubmitting, isSubmitted, appointmentId, error,
}) => {
  const [form, setForm] = useState<BookingFormData>({
    name: '', email: '', phone: '', service: '', country: '', message: '',
  });
  const [fieldErrors, setFieldErrors] = useState<Partial<BookingFormData>>({});

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
    if (fieldErrors[name as keyof BookingFormData]) {
      setFieldErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validate = (): boolean => {
    const errs: Partial<BookingFormData> = {};
    if (!form.name.trim()) errs.name = 'Required';
    if (!form.email.trim()) errs.email = 'Required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errs.email = 'Invalid email';
    if (!form.phone.trim()) errs.phone = 'Required';
    setFieldErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) onSubmit(form);
  };

  const inputBase =
    'w-full bg-neutral-50 border border-neutral-200 rounded-xl px-3 py-2 text-sm text-navy-900 focus:outline-none focus:border-gold-500 focus:bg-white transition-all placeholder:text-neutral-400';

  if (isSubmitted) {
    return (
      <div className="text-center py-4">
        <div className="w-12 h-12 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-3">
          <CheckCircle2 className="w-7 h-7 text-green-500" />
        </div>
        <p className="font-bold text-navy-900 text-sm">Appointment Booked!</p>
        {appointmentId && (
          <p className="text-xs text-neutral-500 mt-1">Ref: <strong className="text-navy-900">{appointmentId}</strong></p>
        )}
        <p className="text-xs text-neutral-500 mt-2 leading-relaxed">
          A confirmation has been sent to your email. Our consultant will contact you within 24 hours.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-3">
      <p className="text-xs font-bold text-navy-900 uppercase tracking-wider mb-3 flex items-center gap-1">
        <Sparkles className="w-3.5 h-3.5 text-gold-500" /> Free Consultation Request
      </p>

      {/* Name */}
      <div>
        <input
          name="name" type="text" placeholder="Full Name *" value={form.name}
          onChange={handleChange}
          className={`${inputBase} ${fieldErrors.name ? 'border-red-400' : ''}`}
        />
        {fieldErrors.name && <p className="text-red-500 text-xs mt-1 ml-1">{fieldErrors.name}</p>}
      </div>

      {/* Email */}
      <div>
        <input
          name="email" type="email" placeholder="Email Address *" value={form.email}
          onChange={handleChange}
          className={`${inputBase} ${fieldErrors.email ? 'border-red-400' : ''}`}
        />
        {fieldErrors.email && <p className="text-red-500 text-xs mt-1 ml-1">{fieldErrors.email}</p>}
      </div>

      {/* Phone */}
      <div>
        <input
          name="phone" type="tel" placeholder="Phone / WhatsApp *" value={form.phone}
          onChange={handleChange}
          className={`${inputBase} ${fieldErrors.phone ? 'border-red-400' : ''}`}
        />
        {fieldErrors.phone && <p className="text-red-500 text-xs mt-1 ml-1">{fieldErrors.phone}</p>}
      </div>

      {/* Service */}
      <div className="relative">
        <select
          name="service" value={form.service} onChange={handleChange}
          className={`${inputBase} appearance-none cursor-pointer`}
        >
          <option value="">Service of Interest</option>
          {VISA_SERVICES.map(s => <option key={s} value={s}>{s}</option>)}
        </select>
        <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400 pointer-events-none" />
      </div>

      {/* Country */}
      <div className="relative">
        <select
          name="country" value={form.country} onChange={handleChange}
          className={`${inputBase} appearance-none cursor-pointer`}
        >
          <option value="">Destination Country</option>
          {DESTINATION_COUNTRIES.map(c => <option key={c} value={c}>{c}</option>)}
        </select>
        <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400 pointer-events-none" />
      </div>

      {/* Message */}
      <textarea
        name="message" value={form.message} onChange={handleChange} rows={2}
        placeholder="Brief message or question (optional)"
        className={`${inputBase} resize-none`}
      />

      {error && (
        <p className="text-red-500 text-xs bg-red-50 rounded-lg px-3 py-2">{error}</p>
      )}

      <button
        type="submit" disabled={isSubmitting}
        className="w-full bg-navy-900 text-white text-sm font-bold py-2.5 rounded-xl hover:bg-gold-500 hover:text-navy-900 transition-all duration-300 disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2"
      >
        {isSubmitting ? (
          <><Loader2 className="w-4 h-4 animate-spin" /> Sending...</>
        ) : (
          <>Book Free Consultation <Send className="w-3.5 h-3.5" /></>
        )}
      </button>
    </form>
  );
};

// ─── Main ChatWidget ──────────────────────────────────────────────────────────

const ChatWidget: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([INITIAL_MESSAGE]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [hasUnread, setHasUnread] = useState(true);
  const [showInfo, setShowInfo] = useState(false);

  // Booking state
  const [bookingSubmitting, setBookingSubmitting] = useState(false);
  const [bookingSubmitted, setBookingSubmitted] = useState(false);
  const [bookingError, setBookingError] = useState<string | null>(null);
  const [appointmentId, setAppointmentId] = useState<string | null>(null);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const chatWindowRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom
  const scrollToBottom = useCallback(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading, scrollToBottom]);

  useEffect(() => {
    if (isOpen) {
      setHasUnread(false);
      setTimeout(() => inputRef.current?.focus(), 300);
    }
  }, [isOpen]);

  // ── Send message to AI ──────────────────────────────────────────────────────

  const sendMessage = useCallback(async (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || isLoading) return;

    setInput('');

    const userMsg: Message = {
      id: `u-${Date.now()}`,
      role: 'user',
      content: trimmed,
      timestamp: new Date(),
    };
    setMessages(prev => [...prev, userMsg]);
    setIsLoading(true);

    try {
      const API_URL = import.meta.env.VITE_API_URL || '';
      const response = await fetch(`${API_URL}/api/chat`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: [...messages, userMsg].map(m => ({
            role: m.role,
            content: m.content,
          })),
        }),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.error || 'Failed to get response.');
      }

      let reply: string = data.reply;
      const triggerForm = reply.includes('[SHOW_BOOKING_FORM]');
      reply = reply.replace('[SHOW_BOOKING_FORM]', '').trim();

      const assistantMsg: Message = {
        id: `a-${Date.now()}`,
        role: 'assistant',
        content: reply,
        timestamp: new Date(),
        showForm: triggerForm,
      };
      setMessages(prev => [...prev, assistantMsg]);
    } catch (err: any) {
      const errorMsg: Message = {
        id: `err-${Date.now()}`,
        role: 'assistant',
        content: `I'm having a connection issue right now. Please try again, or reach us directly at **+92 339 8410100** or **info@apexrouteconsultants.com**.`,
        timestamp: new Date(),
      };
      setMessages(prev => [...prev, errorMsg]);
    } finally {
      setIsLoading(false);
    }
  }, [isLoading, messages]);

  // ── Handle booking form submit ───────────────────────────────────────────────

  const handleBookingSubmit = async (formData: BookingFormData) => {
    setBookingSubmitting(true);
    setBookingError(null);

    try {
      const API_URL = import.meta.env.VITE_API_URL || '';
      const response = await fetch(`${API_URL}/api/book-appointment`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.error || 'Failed to book appointment.');
      }

      setAppointmentId(result.id);
      setBookingSubmitted(true);

      const confirmMsg: Message = {
        id: `confirm-${Date.now()}`,
        role: 'assistant',
        content: `Your appointment has been confirmed! 🎉\n\nReference ID: **${result.id}**\n\nWe've sent a confirmation to your email. One of our senior consultants will reach out to you within **24 business hours**.\n\nIs there anything else I can help you with in the meantime?`,
        timestamp: new Date(),
      };
      setTimeout(() => setMessages(prev => [...prev, confirmMsg]), 800);
    } catch (err: any) {
      setBookingError(err.message || 'Something went wrong. Please try again.');
    } finally {
      setBookingSubmitting(false);
    }
  };

  // ── Handle input keypress ────────────────────────────────────────────────────

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage(input);
    }
  };

  // ─── Render ─────────────────────────────────────────────────────────────────

  return (
    <>
      {/* ── Chat Window ───────────────────────────────────────────────────── */}
      <div
        ref={chatWindowRef}
        className={`fixed bottom-28 right-6 z-[55] w-[370px] max-w-[calc(100vw-24px)] flex flex-col bg-white rounded-3xl shadow-2xl border border-neutral-100 overflow-hidden transition-all duration-500 ease-out ${
          isOpen
            ? 'opacity-100 translate-y-0 pointer-events-auto'
            : 'opacity-0 translate-y-8 pointer-events-none'
        }`}
        style={{ height: '560px' }}
        aria-hidden={!isOpen}
      >
        {/* Header */}
        <div className="bg-navy-900 px-5 py-4 flex items-center gap-3 flex-shrink-0">
          <div className="relative flex-shrink-0">
            <div className="w-10 h-10 rounded-full bg-white border-2 border-gold-500 flex items-center justify-center overflow-hidden p-0.5">
              <img src="/images/favicon.png" alt="Apex Logo" className="w-full h-full object-contain" />
            </div>
            <span className="absolute bottom-0 right-0 w-3 h-3 bg-green-400 rounded-full border-2 border-navy-900" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="font-bold text-white text-sm leading-tight">Apex Route AI</p>
            <p className="text-gold-400 text-xs truncate">Professional Visa Consultant</p>
          </div>
          <div className="flex items-center gap-1">
            <button
              onClick={() => setShowInfo(v => !v)}
              className="w-8 h-8 rounded-full flex items-center justify-center text-neutral-400 hover:bg-white/10 hover:text-white transition-colors"
              title="Contact Info"
            >
              <Phone className="w-4 h-4" />
            </button>
            <button
              onClick={() => setIsOpen(false)}
              className="w-8 h-8 rounded-full flex items-center justify-center text-neutral-400 hover:bg-white/10 hover:text-white transition-colors"
              aria-label="Close chat"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Info Panel (toggleable) */}
        {showInfo && (
          <div className="bg-navy-900/95 px-5 py-4 border-t border-white/10 flex-shrink-0 grid grid-cols-1 gap-2">
            {[
              { icon: <MapPin className="w-3.5 h-3.5" />, text: 'LG12A, Big City Plaza, Gulberg 3, Lahore' },
              { icon: <Phone className="w-3.5 h-3.5" />, text: '+92 339 8410100' },
              { icon: <Mail className="w-3.5 h-3.5" />, text: 'info@apexrouteconsultants.com' },
            ].map(({ icon, text }) => (
              <div key={text} className="flex items-start gap-2 text-xs text-neutral-300">
                <span className="text-gold-400 mt-0.5 flex-shrink-0">{icon}</span>
                <span>{text}</span>
              </div>
            ))}
          </div>
        )}

        {/* Messages Area */}
        <div className="flex-1 overflow-y-auto px-4 py-4 space-y-1 bg-neutral-50/50 scroll-smooth">
          {messages.map((msg) => (
            <div key={msg.id}>
              {/* Message Bubble */}
              <div className={`flex items-end gap-2 mb-3 ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
                {/* Avatar */}
                {msg.role === 'assistant' && (
                  <div className="w-7 h-7 rounded-full bg-white border border-neutral-100 flex items-center justify-center flex-shrink-0 mb-0.5 overflow-hidden p-0.5 shadow-sm">
                    <img src="/images/favicon.png" alt="Apex Logo" className="w-full h-full object-contain" />
                  </div>
                )}

                {/* Bubble */}
                <div
                  className={`max-w-[82%] px-4 py-3 rounded-2xl text-sm leading-relaxed shadow-sm ${
                    msg.role === 'user'
                      ? 'bg-navy-900 text-white rounded-br-sm'
                      : 'bg-white text-navy-900 border border-neutral-100 rounded-bl-sm'
                  }`}
                >
                  <div
                    className="text-sm"
                    dangerouslySetInnerHTML={{ __html: renderMarkdown(msg.content) }}
                  />
                  <p className={`text-[10px] mt-1.5 ${msg.role === 'user' ? 'text-white/50 text-right' : 'text-neutral-400'}`}>
                    {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </p>
                </div>
              </div>

              {/* Booking Form Card */}
              {msg.showForm && (
                <div className="mb-4 ml-9">
                  <div className="bg-white border border-gold-500/30 rounded-2xl p-4 shadow-md">
                    <BookingForm
                      onSubmit={handleBookingSubmit}
                      isSubmitting={bookingSubmitting}
                      isSubmitted={bookingSubmitted}
                      appointmentId={appointmentId}
                      error={bookingError}
                    />
                  </div>
                </div>
              )}
            </div>
          ))}

          {/* Typing Indicator */}
          {isLoading && <TypingIndicator />}

          <div ref={messagesEndRef} />
        </div>

        {/* Quick Replies (show only when first message) */}
        {messages.length === 1 && !isLoading && (
          <div className="px-4 pb-2 flex flex-wrap gap-2 flex-shrink-0 bg-neutral-50/50">
            {QUICK_REPLIES.map((qr) => (
              <button
                key={qr}
                onClick={() => sendMessage(qr)}
                className="text-xs bg-white border border-neutral-200 text-navy-700 px-3 py-1.5 rounded-full hover:border-gold-500 hover:text-gold-600 hover:bg-gold-50 transition-all duration-200 shadow-sm"
              >
                {qr}
              </button>
            ))}
          </div>
        )}

        {/* Input Bar */}
        <div className="px-4 py-3 bg-white border-t border-neutral-100 flex-shrink-0 flex items-center gap-3">
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Ask about visas, process, fees..."
            disabled={isLoading}
            className="flex-1 bg-neutral-50 border border-neutral-200 rounded-full px-4 py-2.5 text-sm text-navy-900 placeholder:text-neutral-400 focus:outline-none focus:border-gold-500 focus:bg-white transition-all disabled:opacity-60"
          />
          <button
            onClick={() => sendMessage(input)}
            disabled={!input.trim() || isLoading}
            className="w-10 h-10 rounded-full bg-navy-900 text-white flex items-center justify-center hover:bg-gold-500 hover:text-navy-900 transition-all duration-300 disabled:opacity-40 disabled:cursor-not-allowed flex-shrink-0 shadow-md"
            aria-label="Send message"
          >
            {isLoading ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <Send className="w-4 h-4" />
            )}
          </button>
        </div>
      </div>

      {/* ── Floating Toggle Button ──────────────────────────────────────── */}
      <button
        onClick={() => setIsOpen(v => !v)}
        className="fixed bottom-8 right-8 z-[60] group flex items-center gap-3"
        aria-label={isOpen ? 'Close AI assistant' : 'Open AI assistant'}
      >
        {/* Tooltip */}
        {!isOpen && (
          <span className="bg-navy-900 text-gold-400 text-xs font-bold py-2 px-4 rounded-full shadow-2xl border border-gold-500/20 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-x-4 group-hover:translate-x-0 whitespace-nowrap hidden md:block">
            Ask Apex Route AI
          </span>
        )}

        {/* Button */}
        <div className={`w-16 h-16 rounded-full flex items-center justify-center shadow-2xl transition-all duration-300 relative hover:scale-110 active:scale-95 ${
          isOpen ? 'bg-red-500 hover:bg-red-600' : 'bg-navy-900 hover:bg-navy-800'
        }`}>
          {/* Pulse ring when closed */}
          {!isOpen && (
            <span className="absolute inset-0 rounded-full bg-navy-900 animate-ping opacity-25" />
          )}

          {/* Unread badge */}
          {hasUnread && !isOpen && (
            <span className="absolute -top-1 -right-1 w-5 h-5 bg-gold-500 rounded-full flex items-center justify-center">
              <span className="text-navy-900 text-[10px] font-bold">1</span>
            </span>
          )}

          {isOpen ? (
            <X className="w-7 h-7 text-white relative z-10" />
          ) : (
            <Sparkles className="w-7 h-7 text-gold-400 relative z-10" />
          )}
        </div>
      </button>
    </>
  );
};

export default ChatWidget;
