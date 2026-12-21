/**
 * Central configuration for Hero & Contact integrations.
 *
 * 1. Enter your WhatsApp number below in `whatsappNumber` using country code + number
 *    with NO "+", spaces, or hyphens (for India: "91" followed by 10 digits, e.g. "919876543210").
 * 2. Set `VITE_CONTACT_EMAIL` and EmailJS keys in `.env` (see `.env.example`),
 *    or update `contactEmail` fallback below.
 */
export const portfolioConfig = {
  name: 'Praveen R',
  whatsappNumber: '919677391304', // <-- Replace with your 12-digit WhatsApp number (e.g. 919876543210)
  whatsappMessage: 'Hi,Praveen ',
  contactEmail: import.meta.env.VITE_CONTACT_EMAIL || 'praveen1304r@gmail.com', // <-- Configured via VITE_CONTACT_EMAIL in .env
  githubUrl: 'https://github.com/praveen1304-hub',
  githubDisplay: 'github.com/praveen1304-hub',
  linkedinUrl: 'https://www.linkedin.com/in/praveen-r-727a03293/',
  linkedinDisplay: 'linkedin.com/in/praveen-r-727a03293',
  emailJs: {
    serviceId: import.meta.env.VITE_EMAILJS_SERVICE_ID || '',
    templateId: import.meta.env.VITE_EMAILJS_TEMPLATE_ID || '',
    visitorTemplateId: import.meta.env.VITE_EMAILJS_VISITOR_TEMPLATE_ID || '',
    publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY || '',
  },
};

/**
 * Generates a properly URL-encoded WhatsApp click-to-chat URL without +, spaces, or hyphens.
 */
export function getWhatsAppUrl() {
  const sanitizedNumber = portfolioConfig.whatsappNumber.replace(/[+\s-]/g, '');
  const encodedMessage = encodeURIComponent(portfolioConfig.whatsappMessage);
  return `https://wa.me/${sanitizedNumber}?text=${encodedMessage}`;
}

export function isWhatsAppConfigured() {
  const sanitized = portfolioConfig.whatsappNumber.replace(/[+\s-]/g, '');
  return /^\d{10,15}$/.test(sanitized) && !sanitized.includes('X');
}

export function formatWhatsAppDisplay() {
  const sanitized = portfolioConfig.whatsappNumber.replace(/[+\s-]/g, '');
  if (!isWhatsAppConfigured()) {
    return 'Configure WhatsApp in portfolioConfig.js';
  }
  if (sanitized.startsWith('91') && sanitized.length === 12) {
    return `+91 ${sanitized.slice(2, 7)} ${sanitized.slice(7)}`;
  }
  return `+${sanitized}`;
}

export function isEmailJsConfigured() {
  const { serviceId, templateId, publicKey } = portfolioConfig.emailJs;
  return Boolean(serviceId && templateId && publicKey && portfolioConfig.contactEmail);
}

export function isVisitorEmailJsConfigured() {
  const { serviceId, visitorTemplateId, publicKey } = portfolioConfig.emailJs;
  if (!serviceId || !visitorTemplateId || !publicKey) return false;
  return !/your_|replace_|placeholder/i.test(visitorTemplateId);
}
