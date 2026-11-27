// EmailJS settings (these are public identifiers, safe in the browser).
// Inquiries go to whichever address is set on the template in your EmailJS dashboard.
export const EMAILJS = {
  serviceId: import.meta.env.VITE_EMAILJS_SERVICE_ID || 'service_m1v7ot1',
  templateId: import.meta.env.VITE_EMAILJS_TEMPLATE_ID || 'template_koswobv',
  publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY || '13K1TA59FcB_JCqFr',
};
