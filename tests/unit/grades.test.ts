import { describe, expect, it } from "vitest";
import { calculateFinalGrade, getGradeRemarks } from "@/lib/utils/grades";

describe("grade utilities", () => {
  it("calculates final grade using the SRAMS weighting policy", () => {
    expect(
      calculateFinalGrade({
        writtenWork: 80,
        performanceTask: 90,
        quarterlyAssessment: 84,
      }),
    ).toBe(86);
  });

  it("returns DepEd-aligned remarks", () => {
    expect(getGradeRemarks(91)).toBe("Outstanding");
    expect(getGradeRemarks(74)).toBe("Did Not Meet Expectations");
  });
});
