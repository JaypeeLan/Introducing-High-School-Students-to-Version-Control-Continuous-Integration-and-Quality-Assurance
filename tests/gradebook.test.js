const test = require("node:test");
const assert = require("node:assert/strict");
const {
  calculateAverage,
  assignLetterGrade,
  createStudentReport,
  getClassSummary
} = require("../src/gradebook");

test("calculateAverage returns a rounded average", () => {
  const result = calculateAverage([85, 75, 95]);
  assert.equal(result, 85);
});

test("calculateAverage throws for empty scores", () => {
  assert.throws(() => calculateAverage([]), /non-empty array/);
});

test("calculateAverage throws for non-number scores", () => {
  assert.throws(() => calculateAverage([80, "90"]), /valid number/);
});

test("calculateAverage throws for out-of-range scores", () => {
  assert.throws(() => calculateAverage([80, 101]), /between 0 and 100/);
});

test("assignLetterGrade returns A for averages >= 90", () => {
  assert.equal(assignLetterGrade(90), "A");
});

test("assignLetterGrade returns B for averages between 80 and 89.99", () => {
  assert.equal(assignLetterGrade(85), "B");
});

test("assignLetterGrade returns C for averages between 70 and 79.99", () => {
  assert.equal(assignLetterGrade(73), "C");
});

test("assignLetterGrade returns D for averages between 60 and 69.99", () => {
  assert.equal(assignLetterGrade(62), "D");
});

test("assignLetterGrade returns F for averages below 60", () => {
  assert.equal(assignLetterGrade(45), "F");
});

test("createStudentReport returns the full report structure", () => {
  const report = createStudentReport("Daniel", [100, 90, 80]);

  assert.deepEqual(report, {
    studentName: "Daniel",
    scores: [100, 90, 80],
    average: 90,
    letterGrade: "A",
    passed: true
  });
});

test("createStudentReport throws for invalid student name", () => {
  assert.throws(() => createStudentReport("", [80, 90]), /non-empty string/);
});

test("getClassSummary returns aggregate class performance", () => {
  const reports = [
    createStudentReport("Alice", [80, 90, 100]),
    createStudentReport("Bola", [60, 70, 80]),
    createStudentReport("Chidi", [40, 50, 60])
  ];

  const summary = getClassSummary(reports);

  assert.deepEqual(summary, {
    studentCount: 3,
    classAverage: 70,
    passRate: 66.67,
    highestAverage: 90,
    lowestAverage: 50
  });
});

test("getClassSummary throws for invalid report array", () => {
  assert.throws(() => getClassSummary([]), /non-empty array/);
});
