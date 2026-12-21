const digits = (s?: string) => (s ? s.replace(/\D/g, '') : '') || null;

export const site = {
  name: 'Zeylanique',
  url: process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000',
  baseCurrency: 'USD',
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || null,
  phone: process.env.NEXT_PUBLIC_CONTACT_PHONE || null,
  whatsapp: digits(process.env.NEXT_PUBLIC_WHATSAPP_NUMBER),
};
