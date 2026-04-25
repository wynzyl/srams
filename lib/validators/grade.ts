import { z } from "zod";

const gradeComponent = z.coerce.number().min(0).max(100);

export const gradeRecordSchema = z.object({
  studentId: z.string().trim().min(1),
  subjectId: z.string().trim().min(1),
  teacherAssignmentId: z.string().trim().min(1),
  gradingPeriod: z.enum(["q1", "q2", "q3", "q4"]),
  writtenWork: gradeComponent,
  performanceTask: gradeComponent,
  quarterlyAssessment: gradeComponent,
});

export type GradeRecordInput = z.infer<typeof gradeRecordSchema>;
