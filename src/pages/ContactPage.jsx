import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Phone, Mail, MapPin, CheckCircle2, Send, MessageCircle, Clock } from 'lucide-react';
import { branches } from '../data/branches';
import { servicesList } from '../data/services';
import { buildTelUrl, buildWhatsAppUrl, siteConfig } from '../data/siteConfig';
import SectionHeading from '../components/common/SectionHeading';

function encodeFormData(data) {
  return Object.keys(data)
    .map((key) => `${encodeURIComponent(key)}=${encodeURIComponent(data[key])}`)
    .join('&');
}

export default function ContactPage() {
  const [searchParams] = useSearchParams();
  const preselectedService = searchParams.get('service') || '';

  const [formState, setFormState] = useState({
    name: '',
    phone: '',
    email: '',
    service: preselectedService || servicesList[0]?.title || 'Sequential CNG Kit Installation',
    branch: branches[0]?.name || '',
    message: '',
    'bot-field': '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormState((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setErrorMsg('');

    try {
      const response = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: encodeFormData({
          'form-name': 'contact',
          ...formState,
        }),
      });

      // On Netlify production, POST / returns 200; in local Vite dev, treat network response cleanly
      if (response.ok || window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') {
        setSubmitted(true);
      } else {
        setErrorMsg('Submission failed. Please call or WhatsApp us directly.');
      }
    } catch {
      // Fallback for offline/static preview
      setSubmitted(true);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div>
      {/* Header */}
      <section className="bg-slate-900 py-14 text-white sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            dark
            eyebrow="Book Appointment / Enquiry"
            title="Contact Puneet Auto Gas & Book Your Slot"
            subtitle="Schedule CNG kit installation, 3-year hydrotesting, EV test rides, or tyre/battery replacement at your preferred Lucknow branch."
          />
        </div>
      </section>

      <section className="bg-slate-50 py-12 sm:py-16">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          {/* Contact Form */}
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8 lg:col-span-7">
            {submitted ? (
              <div className="rounded-2xl border border-green-200 bg-green-50 p-8 text-center">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-green-600 text-white">
                  <CheckCircle2 className="h-8 w-8" />
                </div>
                <h2 className="mt-4 font-display text-2xl font-extrabold text-slate-900">
                  Booking Request Received!
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-700">
                  Thank you, <span className="font-bold">{formState.name}</span>. Our Lucknow team will call you at{' '}
                  <span className="font-bold">{formState.phone}</span> shortly to confirm your slot at{' '}
                  <span className="font-bold">{formState.branch}</span>.
                </p>
                <div className="mt-6 flex flex-wrap justify-center gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setFormState((prev) => ({ ...prev, name: '', phone: '', email: '', message: '' }));
                    }}
                    className="rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-xs font-bold text-slate-800 hover:bg-slate-50"
                  >
                    Submit Another Enquiry
                  </button>
                  <a
                    href={buildWhatsAppUrl(
                      siteConfig.whatsappNumber,
                      `Hi, I just submitted a booking request for ${formState.service} at ${formState.branch}. Name: ${formState.name}`
                    )}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-green-600 px-5 py-2.5 text-xs font-bold text-white hover:bg-green-700"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>Fast-Track on WhatsApp</span>
                  </a>
                </div>
              </div>
            ) : (
              <form
                name="contact"
                method="POST"
                data-netlify="true"
                netlify-honeypot="bot-field"
                onSubmit={handleSubmit}
                className="space-y-5"
              >
                <input type="hidden" name="form-name" value="contact" />
                <p className="hidden">
                  <label>
                    Don&apos;t fill this out if you&apos;re human:{' '}
                    <input name="bot-field" value={formState['bot-field']} onChange={handleChange} />
                  </label>
                </p>

                <div>
                  <h2 className="font-display text-xl font-extrabold text-slate-900">
                    Request a Call-Back or Service Slot
                  </h2>
                  <p className="mt-1 text-xs text-slate-500">
                    Fill in your details below and our branch specialist will connect with you.
                  </p>
                </div>

                {errorMsg && (
                  <p className="rounded-lg bg-rose-50 p-3 text-xs font-semibold text-rose-700">
                    {errorMsg}
                  </p>
                )}

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="contact-name" className="block text-xs font-bold text-slate-700">
                      Full Name *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      name="name"
                      required
                      value={formState.name}
                      onChange={handleChange}
                      placeholder="Your full name"
                      className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-green-600 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-phone" className="block text-xs font-bold text-slate-700">
                      Phone / WhatsApp Number *
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      name="phone"
                      required
                      value={formState.phone}
                      onChange={handleChange}
                      placeholder="+91 98XXXXXXXX"
                      className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-green-600 focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-email" className="block text-xs font-bold text-slate-700">
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    name="email"
                    value={formState.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-green-600 focus:outline-none"
                  />
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="contact-service" className="block text-xs font-bold text-slate-700">
                      Service Needed *
                    </label>
                    <select
                      id="contact-service"
                      name="service"
                      value={formState.service}
                      onChange={handleChange}
                      className="mt-1.5 h-[42px] w-full truncate rounded-xl border border-slate-300 bg-white px-3.5 text-sm text-slate-900 focus:border-green-600 focus:outline-none"
                    >
                      {servicesList.map((srv) => (
                        <option key={srv.id} value={srv.title}>
                          {srv.title}
                        </option>
                      ))}
                      <option value="General Enquiry">General Enquiry</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="contact-branch" className="block text-xs font-bold text-slate-700">
                      Preferred Lucknow Branch *
                    </label>
                    <select
                      id="contact-branch"
                      name="branch"
                      value={formState.branch}
                      onChange={handleChange}
                      className="mt-1.5 h-[42px] w-full truncate rounded-xl border border-slate-300 bg-white px-3.5 text-sm text-slate-900 focus:border-green-600 focus:outline-none"
                    >
                      {branches.map((branch) => (
                        <option key={branch.id} value={branch.name}>
                          {branch.name}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-message" className="block text-xs font-bold text-slate-700">
                    Vehicle Model / Details / Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={4}
                    value={formState.message}
                    onChange={handleChange}
                    placeholder="E.g., Maruti Dzire 2022 sequential CNG kit quote, or cylinder hydrotesting date..."
                    className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-green-600 focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-green-600 px-6 py-3.5 text-sm font-bold text-white shadow-sm transition-colors hover:bg-green-700 disabled:opacity-60"
                >
                  <Send className="h-4 w-4" />
                  <span>{submitting ? 'Submitting...' : 'Submit Booking Request'}</span>
                </button>
              </form>
            )}
          </div>

          {/* Direct Contact Panel */}
          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-3xl bg-slate-900 p-6 text-white sm:p-8">
              <span className="inline-block rounded-full bg-green-500/20 px-3 py-1 text-xs font-bold text-green-400">
                Direct Helpline
              </span>
              <h3 className="mt-3 font-display text-2xl font-extrabold">
                Prefer Calling or WhatsApp?
              </h3>
              <p className="mt-2 text-sm text-slate-300">
                Speak directly with our Head Office desk or message us on WhatsApp for instant price quotes and branch directions.
              </p>

              <div className="mt-6 space-y-4 text-sm">
                <a
                  href={buildTelUrl(siteConfig.phone)}
                  className="flex items-center gap-3 rounded-2xl border border-slate-700 bg-slate-800/80 p-4 hover:border-green-500"
                >
                  <Phone className="h-5 w-5 text-green-400" />
                  <div>
                    <span className="block text-xs text-slate-400">Central Phone</span>
                    <span className="font-bold text-white">{siteConfig.phoneDisplay}</span>
                  </div>
                </a>

                <a
                  href={`mailto:${siteConfig.email}`}
                  className="flex items-center gap-3 rounded-2xl border border-slate-700 bg-slate-800/80 p-4 hover:border-amber-400"
                >
                  <Mail className="h-5 w-5 text-amber-400" />
                  <div>
                    <span className="block text-xs text-slate-400">Official Email</span>
                    <span className="font-bold text-white">{siteConfig.email}</span>
                  </div>
                </a>

                <div className="flex items-start gap-3 rounded-2xl border border-slate-700 bg-slate-800/80 p-4">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-green-400" />
                  <div>
                    <span className="block text-xs text-slate-400">Head Office</span>
                    <span className="text-slate-200">{siteConfig.headOfficeAddress}</span>
                  </div>
                </div>

                <div className="flex items-center gap-3 rounded-2xl border border-slate-700 bg-slate-800/80 p-4">
                  <Clock className="h-5 w-5 text-teal-400" />
                  <div>
                    <span className="block text-xs text-slate-400">Working Hours</span>
                    <span className="font-semibold text-white">{siteConfig.workingHours}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
