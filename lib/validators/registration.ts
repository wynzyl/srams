import { z } from "zod";
import { SCHOOL_LEVELS } from "@/lib/constants/app";

export const registrationSchema = z.object({
  studentNumber: z.string().trim().min(3).max(32).optional(),
  firstName: z.string().trim().min(1).max(80),
  middleName: z.string().trim().max(80).optional(),
  lastName: z.string().trim().min(1).max(80),
  birthDate: z.coerce.date(),
  targetGradeLevel: z.enum(SCHOOL_LEVELS),
  schoolYearId: z.string().trim().min(1),
  guardianName: z.string().trim().min(1).max(160),
  guardianEmail: z.string().trim().email().optional(),
  guardianPhone: z.string().trim().min(7).max(30),
});

export type RegistrationInput = z.infer<typeof registrationSchema>;
