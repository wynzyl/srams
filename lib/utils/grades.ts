export function calculateFinalGrade(input: {
  writtenWork: number;
  performanceTask: number;
  quarterlyAssessment: number;
}) {
  return (
    input.writtenWork * 0.25 +
    input.performanceTask * 0.5 +
    input.quarterlyAssessment * 0.25
  );
}

export function getGradeRemarks(finalGrade: number) {
  if (finalGrade >= 90) return "Outstanding";
  if (finalGrade >= 85) return "Very Satisfactory";
  if (finalGrade >= 80) return "Satisfactory";
  if (finalGrade >= 75) return "Fairly Satisfactory";
  return "Did Not Meet Expectations";
}
