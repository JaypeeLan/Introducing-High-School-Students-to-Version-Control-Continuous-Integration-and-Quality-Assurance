function validateScores(scores) {
  if (!Array.isArray(scores) || scores.length === 0) {
    throw new Error("scores must be a non-empty array");
  }

  for (const score of scores) {
    if (typeof score !== "number" || Number.isNaN(score)) {
      throw new Error("every score must be a valid number");
    }

    if (score < 0 || score > 100) {
      throw new Error("every score must be between 0 and 100");
    }
  }
}

function calculateAverage(scores) {
  validateScores(scores);

  const total = scores.reduce((sum, score) => sum + score, 0);
  return Number((total / scores.length).toFixed(2));
}

function assignLetterGrade(average) {
  if (average >= 90) {
    return "A";
  }
  if (average >= 80) {
    return "B";
  }
  if (average >= 70) {
    return "C";
  }
  if (average >= 60) {
    return "D";
  }
  return "F";
}

function createStudentReport(studentName, scores) {
  if (!studentName || typeof studentName !== "string") {
    throw new Error("studentName must be a non-empty string");
  }

  const average = calculateAverage(scores);
  const letterGrade = assignLetterGrade(average);

  return {
    studentName,
    scores,
    average,
    letterGrade,
    passed: average >= 60
  };
}

module.exports = {
  calculateAverage,
  assignLetterGrade,
  createStudentReport
};
