import { Temporal } from "@js-temporal/polyfill";
import { Student, isStudent, parseStudent } from "./Models/student.model";

const student: Student = {
    id: "STU-001",
    name: "Adnan Nejib",
    enrollmentDate: Temporal.Now.instant(),
};

// student.id = "STU-999",
// console.log(student.gpa.toFixed(2));
console.log(student.gpa?.toFixed(2) ?? "Not yet Graded");

function ProcessStudent(data: any) {
    console.log(`GPA: ${data.gpa.toFixed(2)}`);
}

function name(raw: unknown) {
    if (isStudent(raw)) {
        const gpaDisplay = raw.gpa?.toFixed(2) ?? "Not Yet Graded";
        console.log(`Student ${raw.name} GPA: ${gpaDisplay}`);
    } else{
        console.error("invalid student data received")
    }
    
}

ProcessStudent({id: "STU-002", name: "Adnan", gpa: 2.7});
// ProcessStudent(42);

 
console.log(parseStudent({ id: "STU-001", name: "Hana" }));
parseStudent({ id: 42, name: "Test" });