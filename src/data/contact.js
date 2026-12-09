/**
 * Contact Form Configuration
 * --------------------------
 * Configure a secure form backend endpoint (e.g., Formspree, Web3Forms, or your own API)
 * via VITE_CONTACT_FORM_ENDPOINT in `.env` or directly below.
 *
 * When `formEndpoint` is empty, the form still validates all inputs and notifies the user
 * clearly that the backend service must be configured before messages can be transmitted.
 */

export const contactConfig = {
  heading: "Let's Connect & Build Together",
  subheading:
    'Open to AI/ML internships, full stack development opportunities, technical collaborations, and project discussions.',
  formEndpoint: import.meta.env.VITE_CONTACT_FORM_ENDPOINT || '',
  providerHint: 'Formspree / Web3Forms / Custom Backend API',
};
