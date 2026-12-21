import { z } from 'zod';

export const enquirySchema = z.object({
  name: z.string().trim().min(2, 'Please tell us your name').max(120),
  email: z.string().trim().email('Please enter a valid email address').max(200),
  contactMethod: z.enum(['email', 'phone', 'whatsapp']),
  phone: z.string().trim().max(40).optional().or(z.literal('')),
  travelWhen: z.string().trim().max(120).optional().or(z.literal('')),
  adults: z.coerce.number().int().min(1, 'At least one adult').max(30),
  children: z.coerce.number().int().min(0).max(20),
  journey: z.string().trim().max(80).optional().or(z.literal('')),
  budget: z.string().trim().max(120).optional().or(z.literal('')),
  message: z.string().trim().max(3000).optional().or(z.literal('')),
  consent: z.literal(true, { errorMap: () => ({ message: 'Please confirm so we may reply to this enquiry' }) }),
  website: z.string().max(0).optional(),         // honeypot
  startedAt: z.number().optional(),
  submissionId: z.string().min(8).max(64),
}).superRefine((v, ctx) => {
  if (v.contactMethod !== 'email' && !v.phone) {
    ctx.addIssue({ code: 'custom', path: ['phone'], message: 'Please add a number so we can reach you' });
  }
});

export type EnquiryInput = z.infer<typeof enquirySchema>;
