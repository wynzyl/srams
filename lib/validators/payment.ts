import { z } from "zod";

export const paymentSchema = z.object({
  studentId: z.string().trim().min(1),
  assessmentId: z.string().trim().min(1),
  amount: z.coerce.number().positive(),
  method: z.enum(["cash", "bank_transfer", "check", "online"]),
  referenceNumber: z.string().trim().max(80).optional(),
  receivedAt: z.coerce.date(),
});

export type PaymentInput = z.infer<typeof paymentSchema>;
