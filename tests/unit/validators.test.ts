import { describe, expect, it } from "vitest";
import { gradeRecordSchema } from "@/lib/validators/grade";
import { paymentSchema } from "@/lib/validators/payment";

describe("domain validators", () => {
  it("rejects non-positive payment amounts", () => {
    const result = paymentSchema.safeParse({
      studentId: "student_1",
      assessmentId: "assessment_1",
      amount: 0,
      method: "cash",
      receivedAt: new Date(),
    });

    expect(result.success).toBe(false);
  });

  it("rejects grades above 100", () => {
    const result = gradeRecordSchema.safeParse({
      studentId: "student_1",
      subjectId: "subject_1",
      teacherAssignmentId: "assignment_1",
      gradingPeriod: "q1",
      writtenWork: 101,
      performanceTask: 90,
      quarterlyAssessment: 88,
    });

    expect(result.success).toBe(false);
  });
});
