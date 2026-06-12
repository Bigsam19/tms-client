import { Temporal } from "@js-temporal/polyfill";
import { Student, isStudent, parseStudent } from "./models/student.model";

const student: Student = {
  id: "STU-001",
  name: "Hana Tadesse",
  enrollmentDate: Temporal.Now.instant(),
};

console.log(student.gpa?.toFixed(2) ?? "Not yet graded");

// ===== Exercise 3: Type guard =====

function processStudent(raw: unknown) {
  if (isStudent(raw)) {
    const gpaDisplay = raw.gpa?.toFixed(2) ?? "Not yet graded";
    console.log(`Student ${raw.name} GPA: ${gpaDisplay}`);
  } else {
    console.error("Invalid student data received");
  }
}

processStudent({ id: "STU-001", name: "Hana", gpa: 3.7 });
processStudent(42);

// ===== Exercise 3 Part B: parseStudent (throws on invalid) =====

console.log(parseStudent({ id: "STU-001", name: "Hana" }));

// Uncomment to SEE the thrown TypeError: "Expected id to be a string, received number"
// parseStudent({ id: 42, name: "Test" });