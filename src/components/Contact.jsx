import React, { useRef, useState } from 'react';
import emailjs from '@emailjs/browser';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  AlertCircle,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Copy,
  Github,
  Linkedin,
  Loader2,
  Mail,
  MessageCircle,
  Send,
} from 'lucide-react';
import { BlurReveal, MOTION_EASE, VIEWPORT_CARD, VIEWPORT_REPEAT, WordReveal } from './MotionPrimitives';
import {
  formatWhatsAppDisplay,
  getWhatsAppUrl,
  isEmailJsConfigured,
  isVisitorEmailJsConfigured,
  isWhatsAppConfigured,
  portfolioConfig,
} from '../config/portfolioConfig';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const INITIAL_FORM = {
  from_name: '',
  from_email: '',
  subject: '',
  message: '',
};

export default function Contact() {
  const shouldReduceMotion = useReducedMotion();
  const [formValues, setFormValues] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [isSending, setIsSending] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null); // { type: 'success' | 'warning' | 'error', text: string }
  const [copiedEmail, setCopiedEmail] = useState(false);
  const messageFormRef = useRef(null);

  const handleScrollToForm = (e) => {
    e.preventDefault();
    const prefersReduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    messageFormRef.current?.scrollIntoView({
      behavior: prefersReduced ? 'auto' : 'smooth',
      block: 'start',
    });
    if (window.location.hash) {
      window.history.replaceState(null, '', window.location.pathname + window.location.search);
    }
  };

  const validate = (values) => {
    const nextErrors = {};

    if (!values.from_name.trim()) {
      nextErrors.from_name = 'Full name is required.';
    } else if (values.from_name.trim().length < 2) {
      nextErrors.from_name = 'Full name must be at least 2 characters.';
    }

    if (!values.from_email.trim()) {
      nextErrors.from_email = 'Email address is required.';
    } else if (!EMAIL_REGEX.test(values.from_email.trim())) {
      nextErrors.from_email = 'Please enter a valid email address.';
    }

    if (!values.subject.trim()) {
      nextErrors.subject = 'Subject is required.';
    } else if (values.subject.trim().length < 3) {
      nextErrors.subject = 'Subject must be at least 3 characters.';
    }

    if (!values.message.trim()) {
      nextErrors.message = 'Message is required.';
    } else if (values.message.trim().length < 10) {
      nextErrors.message = 'Message must be at least 10 characters.';
    }

    return nextErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormValues((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
    if (submitStatus) {
      setSubmitStatus(null);
    }
  };

  const handleCopyEmail = async (e) => {
    e.preventDefault();
    e.stopPropagation();
    try {
      await navigator.clipboard.writeText(portfolioConfig.contactEmail);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      // Clipboard write unavailable in this context
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Prevent duplicate submissions while a request is in flight
    if (isSending) return;

    const validationErrors = validate(formValues);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setSubmitStatus(null);
      return;
    }

    if (!isEmailJsConfigured()) {
      setSubmitStatus({
        type: 'error',
        text: 'Email delivery is not configured yet. Please add VITE_EMAILJS_SERVICE_ID, VITE_EMAILJS_TEMPLATE_ID, VITE_EMAILJS_VISITOR_TEMPLATE_ID, VITE_EMAILJS_PUBLIC_KEY, and VITE_CONTACT_EMAIL to your .env file, or use WhatsApp / direct email.',
      });
      return;
    }

    const visitorName = formValues.from_name.trim();
    const visitorEmail = formValues.from_email.trim();
    const inquirySubject = formValues.subject.trim();
    const inquiryMessage = formValues.message.trim();

    const ownerTemplateParams = {
      from_name: visitorName,
      from_email: visitorEmail,
      reply_to: visitorEmail,
      subject: inquirySubject,
      message: inquiryMessage,
      to_email: portfolioConfig.contactEmail,
    };

    const visitorTemplateParams = {
      to_name: visitorName,
      to_email: visitorEmail,
      subject: inquirySubject,
    };

    setErrors({});
    setSubmitStatus(null);
    setIsSending(true);

    let ownerSent = false;

    try {
      // 1. Send owner notification email
      await emailjs.send(
        portfolioConfig.emailJs.serviceId,
        portfolioConfig.emailJs.templateId,
        ownerTemplateParams,
        { publicKey: portfolioConfig.emailJs.publicKey }
      );
      ownerSent = true;

      // 2. Ensure visitor acknowledgement template ID is configured
      if (!isVisitorEmailJsConfigured()) {
        setSubmitStatus({
          type: 'warning',
          text: `Your inquiry was delivered to ${portfolioConfig.name} — please do not resend it. However, the automatic confirmation email to ${visitorEmail} is not configured yet (missing VITE_EMAILJS_VISITOR_TEMPLATE_ID in .env).`,
        });
        return;
      }

      // 3. Send automatic visitor acknowledgement email
      await emailjs.send(
        portfolioConfig.emailJs.serviceId,
        portfolioConfig.emailJs.visitorTemplateId,
        visitorTemplateParams,
        { publicKey: portfolioConfig.emailJs.publicKey }
      );

      // Show full success and reset form ONLY when BOTH emails succeed
      setSubmitStatus({
        type: 'success',
        text: `Thank you, ${visitorName}! Your message has been sent to ${portfolioConfig.name}, and a confirmation email has been sent to ${visitorEmail}.`,
      });
      setFormValues(INITIAL_FORM);
    } catch (err) {
      const errorDetail = err?.text || err?.message;

      if (ownerSent) {
        // Partial delivery: owner email succeeded, visitor confirmation failed
        setSubmitStatus({
          type: 'warning',
          text: errorDetail
            ? `Your inquiry was delivered to ${portfolioConfig.name} — please do not resend it. However, the automatic confirmation email to ${visitorEmail} could not be sent (${errorDetail}).`
            : `Your inquiry was delivered to ${portfolioConfig.name} — please do not resend it. However, the automatic confirmation email to ${visitorEmail} could not be sent right now.`,
        });
      } else {
        setSubmitStatus({
          type: 'error',
          text: errorDetail
            ? `Unable to send message (${errorDetail}). Your details have been preserved — please try again or reach out via WhatsApp or direct email.`
            : 'Unable to send your message right now. Your details have been preserved — please try again or reach out via WhatsApp or direct email.',
        });
      }
    } finally {
      setIsSending(false);
    }
  };

  const whatsappUrl = getWhatsAppUrl();
  const whatsappConfigured = isWhatsAppConfigured();

  return (
    <section id="contact" className="section section-white contact-section">
      <div className="container contact-grid">
        <div className="contact-info-col">
          <BlurReveal>
            <div className="eyebrow-pill">Get in Touch</div>
          </BlurReveal>
          <h2 className="section-heading">
            <WordReveal text="Contact Me" highlightWords={['Me']} delay={0.05} />
          </h2>
          <BlurReveal delay={0.14}>
            <p className="section-subtitle">
              Open to software developer internships, campus placements, and collaborative projects. Send a message or reach out directly.
            </p>
          </BlurReveal>

          <motion.div
            className="contact-status-line"
            initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_REPEAT}
            transition={{ duration: 0.4, delay: 0.16, ease: MOTION_EASE }}
          >
            <span className="status-dot" aria-hidden="true" />
            <span>Available for Internships &amp; Entry-Level Opportunities</span>
          </motion.div>

          <div className="contact-info-list">
            <motion.div
              className="contact-info-item"
              initial={shouldReduceMotion ? false : { opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={VIEWPORT_CARD}
              transition={{ duration: 0.38, delay: 0.18, ease: MOTION_EASE }}
            >
              <a
                href="#send-message-form"
                className="contact-info-link-area"
                onClick={handleScrollToForm}
              >
                <span className="contact-icon-circle" aria-hidden="true">
                  <Mail size={18} />
                </span>
                <div>
                  <div className="contact-info-label">Email</div>
                  <div className="contact-info-value">Click to Email</div>
                </div>
              </a>
              <motion.button
                type="button"
                className="contact-copy-btn"
                onClick={handleCopyEmail}
                aria-label="Copy email address"
                title={copiedEmail ? 'Copied!' : 'Copy email'}
                whileTap={shouldReduceMotion ? undefined : { scale: 0.92 }}
              >
                {copiedEmail ? <Check size={14} aria-hidden="true" /> : <Copy size={14} aria-hidden="true" />}
                <span>{copiedEmail ? 'Copied' : 'Copy'}</span>
              </motion.button>
            </motion.div>

            <motion.a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="contact-info-item"
              initial={shouldReduceMotion ? false : { opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={VIEWPORT_CARD}
              transition={{ duration: 0.38, delay: 0.25, ease: MOTION_EASE }}
            >
              <span className="contact-icon-circle contact-icon-circle--whatsapp" aria-hidden="true">
                <MessageCircle size={18} />
              </span>
              <div>
                <div className="contact-info-label">WhatsApp</div>
                <div className="contact-info-value">Click to Chat</div>
              </div>
              <ArrowUpRight size={17} className="contact-item-arrow" aria-hidden="true" />
            </motion.a>

            <motion.a
              href={portfolioConfig.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="contact-info-item"
              aria-label="Visit LinkedIn profile (opens in a new tab)"
              title="LinkedIn — Praveen R"
              initial={shouldReduceMotion ? false : { opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              whileHover={shouldReduceMotion ? undefined : { x: 4 }}
              viewport={VIEWPORT_CARD}
              transition={{ duration: 0.38, delay: 0.32, ease: MOTION_EASE }}
            >
              <span className="contact-icon-circle" aria-hidden="true">
                <Linkedin size={18} />
              </span>
              <div>
                <div className="contact-info-label">LinkedIn</div>
                <div className="contact-info-value">Click to Connect</div>
              </div>
              <ArrowUpRight size={17} className="contact-item-arrow" aria-hidden="true" />
            </motion.a>

            <motion.a
              href={portfolioConfig.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="contact-info-item"
              aria-label="Visit GitHub profile (opens in a new tab)"
              title="GitHub — praveen1304-hub"
              initial={shouldReduceMotion ? false : { opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              whileHover={shouldReduceMotion ? undefined : { x: 4 }}
              viewport={VIEWPORT_CARD}
              transition={{ duration: 0.38, delay: 0.39, ease: MOTION_EASE }}
            >
              <span className="contact-icon-circle" aria-hidden="true">
                <Github size={18} />
              </span>
              <div>
                <div className="contact-info-label">GitHub</div>
                <div className="contact-info-value">Click to View</div>
              </div>
              <ArrowUpRight size={17} className="contact-item-arrow" aria-hidden="true" />
            </motion.a>
          </div>

          {!whatsappConfigured && (
            <p className="whatsapp-config-hint">
              Placeholder active — set your number in <code>src/config/portfolioConfig.js</code>.
            </p>
          )}
        </div>

        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, x: 22, y: 10 }}
          whileInView={{ opacity: 1, x: 0, y: 0 }}
          viewport={VIEWPORT_CARD}
          transition={{ duration: 0.52, delay: 0.08, ease: MOTION_EASE }}
        >
          <form
            id="send-message-form"
            ref={messageFormRef}
            className="contact-form-card"
            onSubmit={handleSubmit}
            noValidate
          >
            <div className="contact-form-header">
              <h3 className="contact-form-title">Send a Message</h3>
              <p className="contact-form-sub">I&apos;ll get back to you as soon as possible.</p>
            </div>

            <div className="contact-form-grid">
              <div className="form-group">
                <label htmlFor="contact-name" className="form-label">
                  Full Name <span className="form-required" aria-hidden="true">*</span>
                </label>
                <input
                  id="contact-name"
                  name="from_name"
                  type="text"
                  required
                  autoComplete="name"
                  placeholder="Enter your full name"
                  value={formValues.from_name}
                  onChange={handleChange}
                  disabled={isSending}
                  className={`form-control ${errors.from_name ? 'has-error' : ''}`}
                  aria-invalid={Boolean(errors.from_name)}
                  aria-describedby={errors.from_name ? 'name-error' : undefined}
                />
                {errors.from_name && (
                  <span id="name-error" className="form-error">
                    {errors.from_name}
                  </span>
                )}
              </div>

              <div className="form-group">
                <label htmlFor="contact-email" className="form-label">
                  Email Address <span className="form-required" aria-hidden="true">*</span>
                </label>
                <input
                  id="contact-email"
                  name="from_email"
                  type="email"
                  required
                  autoComplete="email"
                  placeholder="you@example.com"
                  value={formValues.from_email}
                  onChange={handleChange}
                  disabled={isSending}
                  className={`form-control ${errors.from_email ? 'has-error' : ''}`}
                  aria-invalid={Boolean(errors.from_email)}
                  aria-describedby={errors.from_email ? 'email-error' : undefined}
                />
                {errors.from_email && (
                  <span id="email-error" className="form-error">
                    {errors.from_email}
                  </span>
                )}
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="contact-subject" className="form-label">
                Subject <span className="form-required" aria-hidden="true">*</span>
              </label>
              <input
                id="contact-subject"
                name="subject"
                type="text"
                required
                placeholder="Internship opportunity, collaboration, or inquiry"
                value={formValues.subject}
                onChange={handleChange}
                disabled={isSending}
                className={`form-control ${errors.subject ? 'has-error' : ''}`}
                aria-invalid={Boolean(errors.subject)}
                aria-describedby={errors.subject ? 'subject-error' : undefined}
              />
              {errors.subject && (
                <span id="subject-error" className="form-error">
                  {errors.subject}
                </span>
              )}
            </div>

            <div className="form-group">
              <label htmlFor="contact-message" className="form-label">
                Message <span className="form-required" aria-hidden="true">*</span>
              </label>
              <textarea
                id="contact-message"
                name="message"
                required
                placeholder="Write your message here..."
                value={formValues.message}
                onChange={handleChange}
                disabled={isSending}
                className={`form-control form-textarea ${errors.message ? 'has-error' : ''}`}
                aria-invalid={Boolean(errors.message)}
                aria-describedby={errors.message ? 'message-error' : undefined}
              />
              {errors.message && (
                <span id="message-error" className="form-error">
                  {errors.message}
                </span>
              )}
            </div>

            <div className="contact-form-actions">
              <motion.button
                type="submit"
                className="btn btn-primary form-submit-btn"
                disabled={isSending}
                aria-busy={isSending}
                whileHover={shouldReduceMotion || isSending ? undefined : { y: -2, scale: 1.01 }}
                whileTap={shouldReduceMotion || isSending ? undefined : { scale: 0.97 }}
              >
                {isSending ? (
                  <>
                    <Loader2 size={17} className="spin-icon" aria-hidden="true" />
                    <span>Sending Message...</span>
                  </>
                ) : (
                  <>
                    <Send size={16} aria-hidden="true" />
                    <span>Send Message</span>
                  </>
                )}
              </motion.button>

              <motion.a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-whatsapp contact-form-whatsapp-btn"
                whileHover={shouldReduceMotion ? undefined : { y: -2, scale: 1.01 }}
                whileTap={shouldReduceMotion ? undefined : { scale: 0.97 }}
              >
                <MessageCircle size={17} aria-hidden="true" />
                <span>Chat on WhatsApp</span>
              </motion.a>
            </div>

            <AnimatePresence mode="wait">
              {submitStatus?.type === 'error' && (
                <motion.div
                  key="form-error"
                  className="form-feedback error"
                  role="alert"
                  aria-live="assertive"
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 10, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={shouldReduceMotion ? undefined : { opacity: 0, y: -6 }}
                  transition={{ duration: 0.24, ease: MOTION_EASE }}
                >
                  <AlertCircle size={19} style={{ flexShrink: 0, marginTop: 2 }} aria-hidden="true" />
                  <div>
                    <p>{submitStatus.text}</p>
                  </div>
                </motion.div>
              )}

              {submitStatus?.type === 'warning' && (
                <motion.div
                  key="form-warning"
                  className="form-feedback warning"
                  role="status"
                  aria-live="polite"
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 10, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={shouldReduceMotion ? undefined : { opacity: 0, y: -6 }}
                  transition={{ duration: 0.24, ease: MOTION_EASE }}
                >
                  <AlertCircle size={19} style={{ flexShrink: 0, marginTop: 2 }} aria-hidden="true" />
                  <div>
                    <p>{submitStatus.text}</p>
                  </div>
                </motion.div>
              )}

              {submitStatus?.type === 'success' && (
                <motion.div
                  key="form-success"
                  className="form-feedback success"
                  role="status"
                  aria-live="polite"
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 10, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={shouldReduceMotion ? undefined : { opacity: 0, y: -6 }}
                  transition={{ duration: 0.24, ease: MOTION_EASE }}
                >
                  <CheckCircle2 size={20} style={{ flexShrink: 0, marginTop: 2 }} aria-hidden="true" />
                  <div>
                    <p>{submitStatus.text}</p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </form>
        </motion.div>
      </div>
    </section>
  );
}
