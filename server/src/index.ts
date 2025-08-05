
import { initTRPC } from '@trpc/server';
import { createHTTPServer } from '@trpc/server/adapters/standalone';
import 'dotenv/config';
import cors from 'cors';
import superjson from 'superjson';
import { z } from 'zod';

// Import schemas
import { 
  createPatientInputSchema, 
  updatePatientInputSchema, 
  processPaymentInputSchema,
  patientFiltersSchema
} from './schema';

// Import handlers
import { createPatient } from './handlers/create_patient';
import { getPatients } from './handlers/get_patients';
import { getPatientById } from './handlers/get_patient_by_id';
import { updatePatient } from './handlers/update_patient';
import { processPayment } from './handlers/process_payment';
import { getDashboardStats } from './handlers/get_dashboard_stats';
import { generateInvoice } from './handlers/generate_invoice';
import { deletePatient } from './handlers/delete_patient';

const t = initTRPC.create({
  transformer: superjson,
});

const publicProcedure = t.procedure;
const router = t.router;

const appRouter = router({
  // Health check
  healthcheck: publicProcedure.query(() => {
    return { status: 'ok', timestamp: new Date().toISOString() };
  }),

  // Patient management
  createPatient: publicProcedure
    .input(createPatientInputSchema)
    .mutation(({ input }) => createPatient(input)),

  getPatients: publicProcedure
    .input(patientFiltersSchema.optional())
    .query(({ input }) => getPatients(input)),

  getPatientById: publicProcedure
    .input(z.number())
    .query(({ input }) => getPatientById(input)),

  updatePatient: publicProcedure
    .input(updatePatientInputSchema)
    .mutation(({ input }) => updatePatient(input)),

  deletePatient: publicProcedure
    .input(z.number())
    .mutation(({ input }) => deletePatient(input)),

  // Payment processing
  processPayment: publicProcedure
    .input(processPaymentInputSchema)
    .mutation(({ input }) => processPayment(input)),

  // Dashboard and reporting
  getDashboardStats: publicProcedure
    .query(() => getDashboardStats()),

  generateInvoice: publicProcedure
    .input(z.number())
    .query(({ input }) => generateInvoice(input)),
});

export type AppRouter = typeof appRouter;

async function start() {
  const port = process.env['SERVER_PORT'] || 2022;
  const server = createHTTPServer({
    middleware: (req, res, next) => {
      cors()(req, res, next);
    },
    router: appRouter,
    createContext() {
      return {};
    },
  });
  server.listen(port);
  console.log(`Kasir Hidayah Holisticcare TRPC server listening at port: ${port}`);
}

start();
