const { createStudentReport } = require("./gradebook");

const sampleReport = createStudentReport("Aisha Bello", [78, 88, 91, 84]);

console.log("Sample Gradebook Report");
console.log(JSON.stringify(sampleReport, null, 2));
