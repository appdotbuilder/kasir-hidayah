
import { serial, text, pgTable, timestamp, numeric, integer, pgEnum } from 'drizzle-orm/pg-core';

// Define enums for PostgreSQL
export const circumcisionMethodEnum = pgEnum('circumcision_method', ['medical_glue', 'clamp', 'stapler', 'conventional']);
export const paymentStatusEnum = pgEnum('payment_status', ['not_paid', 'partially_paid', 'paid']);
export const paymentMethodEnum = pgEnum('payment_method', ['qris', 'bank_transfer', 'cash']);

export const patientsTable = pgTable('patients', {
  id: serial('id').primaryKey(),
  name: text('name').notNull(),
  age: integer('age').notNull(),
  parent_guardian: text('parent_guardian').notNull(),
  whatsapp: text('whatsapp').notNull(),
  address: text('address').notNull(),
  circumcision_method: circumcisionMethodEnum('circumcision_method').notNull(),
  procedure_date: timestamp('procedure_date').notNull(),
  procedure_time: text('procedure_time').notNull(), // Store time as string (HH:MM)
  base_cost: numeric('base_cost', { precision: 10, scale: 2 }).notNull(),
  discount_amount: numeric('discount_amount', { precision: 10, scale: 2 }).notNull().default('0'),
  final_cost: numeric('final_cost', { precision: 10, scale: 2 }).notNull(),
  payment_status: paymentStatusEnum('payment_status').notNull().default('not_paid'),
  payment_method: paymentMethodEnum('payment_method'),
  paid_amount: numeric('paid_amount', { precision: 10, scale: 2 }).notNull().default('0'),
  notes: text('notes'),
  transfer_proof_url: text('transfer_proof_url'),
  created_at: timestamp('created_at').defaultNow().notNull(),
  updated_at: timestamp('updated_at').defaultNow().notNull(),
});

// TypeScript types for the table schema
export type Patient = typeof patientsTable.$inferSelect;
export type NewPatient = typeof patientsTable.$inferInsert;

// Export all tables for proper query building
export const tables = { patients: patientsTable };
