import { useState } from 'react';
import { AlertCircle, CheckCircle2, Github, Linkedin, Mail, Send, Youtube } from 'lucide-react';
import { contactConfig, profileData } from '../data';
import { useReveal } from '../hooks/useReveal';
import { isValidConfiguredUrl, isValidEmail } from '../utils/links';
import SectionHeader from './SectionHeader';

const INITIAL_FORM = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

export function validateContactForm(values) {
  const errors = {};
  if (!values.name.trim() || values.name.trim().length < 2) {
    errors.name = 'Please enter your name (at least 2 characters).';
  }
  if (!isValidEmail(values.email)) {
    errors.email = 'Please enter a valid email address.';
  }
  if (!values.subject.trim() || values.subject.trim().length < 3) {
    errors.subject = 'Please provide a brief subject (at least 3 characters).';
  }
  if (!values.message.trim() || values.message.trim().length < 10) {
    errors.message = 'Please enter a message of at least 10 characters.';
  }
  return errors;
}

export default function Contact({ onUnconfiguredLink }) {
  const [formValues, setFormValues] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [submitState, setSubmitState] = useState({ status: 'idle', message: '' });
  const { ref, isVisible } = useReveal();

  const { socials } = profileData;
  const isEndpointConfigured = isValidConfiguredUrl(contactConfig.formEndpoint);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormValues((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
    if (submitState.status !== 'idle') {
      setSubmitState({ status: 'idle', message: '' });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validateContactForm(formValues);

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setSubmitState({
        status: 'error',
        message: 'Please fix the highlighted fields before submitting.',
      });
      return;
    }

    if (!isEndpointConfigured) {
      setSubmitState({
        status: 'config_required',
        message: `Validation passed! To enable live message delivery, configure a secure form backend endpoint (${contactConfig.providerHint}) in src/data/contact.js or VITE_CONTACT_FORM_ENDPOINT.`,
      });
      return;
    }

    setSubmitState({ status: 'submitting', message: '' });

    try {
      const response = await fetch(contactConfig.formEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(formValues),
      });

      if (!response.ok) {
        throw new Error(`Submission failed with status ${response.status}`);
      }

      setFormValues(INITIAL_FORM);
      setErrors({});
      setSubmitState({
        status: 'success',
        message: 'Thank you! Your message has been sent successfully.',
      });
    } catch {
      setSubmitState({
        status: 'error',
        message:
          'Unable to send your message right now. Please verify your network connection or try a direct profile link.',
      });
    }
  };

  const socialCards = [
    {
      key: 'linkedin',
      label: socials.linkedin.label,
      icon: Linkedin,
      href: socials.linkedin.url,
      configured: isValidConfiguredUrl(socials.linkedin.url),
      hint: socials.linkedin.placeholderHint,
      accent: 'text-sky-400',
    },
    {
      key: 'github',
      label: socials.github.label,
      icon: Github,
      href: socials.github.url,
      configured: isValidConfiguredUrl(socials.github.url),
      hint: socials.github.placeholderHint,
      accent: 'text-slate-200',
    },
    {
      key: 'email',
      label: socials.email.label,
      icon: Mail,
      href: isValidConfiguredUrl(socials.email.address)
        ? `mailto:${socials.email.address}`
        : '',
      configured: isValidConfiguredUrl(socials.email.address),
      hint: socials.email.placeholderHint,
      accent: 'text-purple-400',
      displaySub: isValidConfiguredUrl(socials.email.address)
        ? socials.email.address
        : 'Configurable in src/data/profile.js',
    },
    {
      key: 'youtube',
      label: socials.youtube.label,
      icon: Youtube,
      href: socials.youtube.url,
      configured: isValidConfiguredUrl(socials.youtube.url),
      hint: socials.youtube.placeholderHint,
      accent: 'text-rose-400',
    },
  ];

  return (
    <section id="contact" className="py-20 sm:py-24 relative">
      <div
        ref={ref}
        className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 reveal ${
          isVisible ? 'is-visible' : ''
        }`}
      >
        <SectionHeader
          eyebrow="Contact"
          title={contactConfig.heading}
          subtitle={contactConfig.subheading}
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Configurable Social Channels */}
          <div className="lg:col-span-5 space-y-4">
            <div className="glass-card rounded-3xl p-6 space-y-4">
              <h3 className="font-display text-xl font-bold text-slate-50">
                Direct Channels
              </h3>
              <p className="text-sm text-slate-300 leading-relaxed">
                Reach out directly via email (<span className="text-sky-300 font-mono">{socials.email.address}</span>) or phone (<span className="text-slate-200 font-mono">{profileData.phone}</span>). Social URLs are configurable in{' '}
                <code className="text-sky-300 font-mono">src/data/profile.js</code>.
              </p>

              <div className="space-y-3 pt-2">
                {socialCards.map((item) => {
                  const Icon = item.icon;
                  return (
                    <a
                      key={item.key}
                      href={item.configured ? item.href : '#contact'}
                      target={item.configured && item.key !== 'email' ? '_blank' : undefined}
                      rel={
                        item.configured && item.key !== 'email'
                          ? 'noopener noreferrer'
                          : undefined
                      }
                      onClick={(e) => {
                        if (!item.configured) {
                          e.preventDefault();
                          onUnconfiguredLink(item.label, item.hint);
                        }
                      }}
                      className="flex items-center justify-between gap-3 rounded-2xl bg-slate-900/80 border border-slate-800 hover:border-sky-400/45 px-4 py-3.5 transition-all group"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="w-10 h-10 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-center shrink-0">
                          <Icon className={`w-5 h-5 ${item.accent}`} aria-hidden="true" />
                        </div>
                        <div className="min-w-0">
                          <p className="font-semibold text-sm text-slate-100 group-hover:text-white">
                            {item.label}
                          </p>
                          <p className="text-xs font-mono text-slate-400 truncate">
                            {item.displaySub ||
                              (item.configured ? item.href : 'Configurable in src/data/profile.js')}
                          </p>
                        </div>
                      </div>
                      <span
                        className={`text-[11px] font-mono px-2.5 py-1 rounded-full border shrink-0 ${
                          item.configured
                            ? 'bg-emerald-500/12 text-emerald-300 border-emerald-500/30'
                            : 'bg-slate-800 text-slate-300 border-slate-700'
                        }`}
                      >
                        {item.configured ? 'Active' : 'Setup'}
                      </span>
                    </a>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right: Validated Contact Form */}
          <div className="lg:col-span-7 glass-card rounded-3xl p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-6">
              <h3 className="font-display text-xl font-bold text-slate-50">
                Send a Message
              </h3>
              <span
                className={`text-[11px] font-mono px-3 py-1 rounded-full border ${
                  isEndpointConfigured
                    ? 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30'
                    : 'bg-amber-500/10 text-amber-300 border-amber-500/30'
                }`}
              >
                {isEndpointConfigured ? 'Form Service Connected' : 'Backend Endpoint Required'}
              </span>
            </div>

            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="contact-name" className="block text-sm font-medium text-slate-200 mb-1.5">
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    value={formValues.name}
                    onChange={handleChange}
                    placeholder="Your name"
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'contact-name-error' : undefined}
                    className={`w-full rounded-xl bg-[#040714] border px-4 py-3 text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-sky-400/50 transition-all ${
                      errors.name ? 'border-rose-500/70' : 'border-slate-800 focus:border-sky-400'
                    }`}
                  />
                  {errors.name && (
                    <p id="contact-name-error" className="mt-1.5 text-xs text-rose-400">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="contact-email" className="block text-sm font-medium text-slate-200 mb-1.5">
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    value={formValues.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'contact-email-error' : undefined}
                    className={`w-full rounded-xl bg-[#040714] border px-4 py-3 text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-sky-400/50 transition-all ${
                      errors.email ? 'border-rose-500/70' : 'border-slate-800 focus:border-sky-400'
                    }`}
                  />
                  {errors.email && (
                    <p id="contact-email-error" className="mt-1.5 text-xs text-rose-400">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label htmlFor="contact-subject" className="block text-sm font-medium text-slate-200 mb-1.5">
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  value={formValues.subject}
                  onChange={handleChange}
                  placeholder="Internship inquiry / Project collaboration"
                  aria-invalid={Boolean(errors.subject)}
                  aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
                  className={`w-full rounded-xl bg-[#040714] border px-4 py-3 text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-sky-400/50 transition-all ${
                    errors.subject ? 'border-rose-500/70' : 'border-slate-800 focus:border-sky-400'
                  }`}
                />
                {errors.subject && (
                  <p id="contact-subject-error" className="mt-1.5 text-xs text-rose-400">
                    {errors.subject}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="contact-message" className="block text-sm font-medium text-slate-200 mb-1.5">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  value={formValues.message}
                  onChange={handleChange}
                  placeholder="Share details about the opportunity, project, or question..."
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'contact-message-error' : undefined}
                  className={`w-full rounded-xl bg-[#040714] border px-4 py-3 text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-sky-400/50 transition-all resize-y ${
                    errors.message ? 'border-rose-500/70' : 'border-slate-800 focus:border-sky-400'
                  }`}
                />
                {errors.message && (
                  <p id="contact-message-error" className="mt-1.5 text-xs text-rose-400">
                    {errors.message}
                  </p>
                )}
              </div>

              {submitState.status !== 'idle' && submitState.message && (
                <div
                  role="alert"
                  className={`rounded-2xl p-4 border text-sm flex items-start gap-3 ${
                    submitState.status === 'success'
                      ? 'bg-emerald-500/12 border-emerald-500/35 text-emerald-200'
                      : submitState.status === 'config_required'
                      ? 'bg-amber-500/10 border-amber-500/35 text-amber-200'
                      : 'bg-rose-500/12 border-rose-500/35 text-rose-200'
                  }`}
                >
                  {submitState.status === 'success' ? (
                    <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" aria-hidden="true" />
                  ) : (
                    <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" aria-hidden="true" />
                  )}
                  <span>{submitState.message}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={submitState.status === 'submitting'}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-white bg-gradient-to-r from-sky-500 to-purple-600 hover:from-sky-400 hover:to-purple-500 disabled:opacity-60 shadow-lg shadow-sky-500/20 transition-all cursor-pointer"
              >
                <Send className="w-4 h-4" aria-hidden="true" />
                <span>
                  {submitState.status === 'submitting' ? 'Sending...' : 'Send Message'}
                </span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
