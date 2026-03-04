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

function getClassSummary(studentReports) {
  if (!Array.isArray(studentReports) || studentReports.length === 0) {
    throw new Error("studentReports must be a non-empty array");
  }

  const averages = studentReports.map((report) => {
    if (!report || typeof report.average !== "number") {
      throw new Error("each report must include a numeric average");
    }

    if (typeof report.passed !== "boolean") {
      throw new Error("each report must include a boolean passed value");
    }

    return report.average;
  });

  const classTotal = averages.reduce((sum, value) => sum + value, 0);
  const passCount = studentReports.filter((report) => report.passed).length;
  const classAverage = Number((classTotal / studentReports.length).toFixed(2));

  return {
    studentCount: studentReports.length,
    classAverage,
    passRate: Number(((passCount / studentReports.length) * 100).toFixed(2)),
    highestAverage: Math.max(...averages),
    lowestAverage: Math.min(...averages)
  };
}

module.exports = {
  calculateAverage,
  assignLetterGrade,
  createStudentReport,
  getClassSummary
};
