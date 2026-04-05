import { z } from 'zod';

export const patientSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters').max(100, 'Name is too long'),
  age: z.number().min(1, 'Age must be at least 1').max(120, 'Age must be less than 120'),
  country: z.string().min(2, 'Please select a country'),
  disease: z.string().min(2, 'Please select a disease type'),
  description: z.string().min(10, 'Description must be at least 10 characters').max(1000, 'Description is too long'),
  whatsapp: z.string().regex(/^\+[1-9]\d{1,14}$/, 'Please enter a valid WhatsApp number with country code (e.g., +1234567890)'),
  email: z.string().email('Please enter a valid email').optional().or(z.literal('')),
});

export const costEstimateSchema = z.object({
  diseaseType: z.string().min(1, 'Please select a disease type'),
  treatmentType: z.string().min(1, 'Please select a treatment type'),
});

export type PatientFormData = z.infer<typeof patientSchema>;
export type CostEstimateFormData = z.infer<typeof costEstimateSchema>;
