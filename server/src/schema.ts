
import { z } from 'zod';

// Enums for circumcision methods and payment statuses
export const circumcisionMethodEnum = z.enum(['medical_glue', 'clamp', 'stapler', 'conventional']);
export const paymentStatusEnum = z.enum(['not_paid', 'partially_paid', 'paid']);
export const paymentMethodEnum = z.enum(['qris', 'bank_transfer', 'cash']);

// Patient schema
export const patientSchema = z.object({
  id: z.number(),
  name: z.string(),
  age: z.number().int(),
  parent_guardian: z.string(),
  whatsapp: z.string(),
  address: z.string(),
  circumcision_method: circumcisionMethodEnum,
  procedure_date: z.coerce.date(),
  procedure_time: z.string(), // Time stored as string (HH:MM format)
  base_cost: z.number(),
  discount_amount: z.number().default(0),
  final_cost: z.number(),
  payment_status: paymentStatusEnum,
  payment_method: paymentMethodEnum.nullable(),
  paid_amount: z.number().default(0),
  notes: z.string().nullable(),
  transfer_proof_url: z.string().nullable(),
  created_at: z.coerce.date(),
  updated_at: z.coerce.date()
});

export type Patient = z.infer<typeof patientSchema>;

// Input schema for creating patients
export const createPatientInputSchema = z.object({
  name: z.string().min(1, "Name is required"),
  age: z.number().int().min(1).max(100),
  parent_guardian: z.string().min(1, "Parent/Guardian is required"),
  whatsapp: z.string().min(1, "WhatsApp number is required"),
  address: z.string().min(1, "Address is required"),
  circumcision_method: circumcisionMethodEnum,
  procedure_date: z.coerce.date(),
  procedure_time: z.string().regex(/^([01]?[0-9]|2[0-3]):[0-5][0-9]$/, "Invalid time format"),
  base_cost: z.number().positive(),
  discount_amount: z.number().nonnegative().default(0),
  notes: z.string().nullable().default(null)
});

export type CreatePatientInput = z.infer<typeof createPatientInputSchema>;

// Input schema for updating patients
export const updatePatientInputSchema = z.object({
  id: z.number(),
  name: z.string().min(1).optional(),
  age: z.number().int().min(1).max(100).optional(),
  parent_guardian: z.string().min(1).optional(),
  whatsapp: z.string().min(1).optional(),
  address: z.string().min(1).optional(),
  circumcision_method: circumcisionMethodEnum.optional(),
  procedure_date: z.coerce.date().optional(),
  procedure_time: z.string().regex(/^([01]?[0-9]|2[0-3]):[0-5][0-9]$/).optional(),
  base_cost: z.number().positive().optional(),
  discount_amount: z.number().nonnegative().optional(),
  notes: z.string().nullable().optional()
});

export type UpdatePatientInput = z.infer<typeof updatePatientInputSchema>;

// Payment processing schema
export const processPaymentInputSchema = z.object({
  patient_id: z.number(),
  payment_method: paymentMethodEnum,
  amount: z.number().positive(),
  transfer_proof_url: z.string().nullable().default(null)
});

export type ProcessPaymentInput = z.infer<typeof processPaymentInputSchema>;

// Query filters schema
export const patientFiltersSchema = z.object({
  date_from: z.coerce.date().optional(),
  date_to: z.coerce.date().optional(),
  circumcision_method: circumcisionMethodEnum.optional(),
  payment_status: paymentStatusEnum.optional(),
  search: z.string().optional()
});

export type PatientFilters = z.infer<typeof patientFiltersSchema>;

// Dashboard stats schema
export const dashboardStatsSchema = z.object({
  total_patients: z.number(),
  today_procedures: z.number(),
  pending_payments: z.number(),
  total_revenue: z.number(),
  monthly_revenue: z.number()
});

export type DashboardStats = z.infer<typeof dashboardStatsSchema>;

// Invoice data schema
export const invoiceSchema = z.object({
  patient: patientSchema,
  invoice_number: z.string(),
  issue_date: z.coerce.date()
});

export type Invoice = z.infer<typeof invoiceSchema>;
