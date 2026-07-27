// =============================================
// GRADE MANAGER — Assignment 4
// Covers: objects, arrays, functions (all 3 shapes),
//         arrow functions, array methods (map, filter, forEach),
//         if/else if/else (grade calculation), template literals,
//         arithmetic operators, comparison operators
// =============================================

// ---------- 1. Array of student objects ----------
const students = [
    { name: "Sara",   scores: [85, 90, 78] },
    { name: "Ahmed",  scores: [60, 55, 70] },
    { name: "Laila",  scores: [92, 88, 95] },
    { name: "Omar",   scores: [45, 50, 48] },
    { name: "Nour",   scores: [72, 68, 80] }
];

// ---------- 2. Function Declaration: getAverage ----------
// Uses: for loop, arithmetic operators (+, /)
function getAverage(scores = []) {
    // Handle empty array edge case
    if (scores.length === 0) return 0;

    let sum = 0;

    // Traditional for loop
    for (let i = 0; i < scores.length; i++) {
        sum = sum + scores[i];          // arithmetic: addition
    }

    // arithmetic: division
    return sum / scores.length;
}

// ---------- 3. Function Expression: getGrade ----------
// Uses: if/else if/else with comparison operators
const getGrade = function(average) {
    // Comparison operators: >= (greater than or equal)
    // Logical AND: && in FizzBuzz-style conditions
    if (average >= 90) {
        return "A";
    } else if (average >= 80) {
        return "B";
    } else if (average >= 70) {
        return "C";
    } else if (average >= 60) {
        return "D";
    } else {
        // average < 60
        return "F";
    }
};

// ---------- 4. Arrow Function: getStudentSummary ----------
// Uses: template literal, calls getAverage() and getGrade()
const getStudentSummary = (student) => {
    const avg = getAverage(student.scores);
    const grade = getGrade(avg);

    // Template literal embedding variables
    return `${student.name}: average ${Math.round(avg)} (Grade: ${grade})`;
};

// ---------- 5. Arrow Function: hasPassed ----------
// Uses: arrow function with implicit return, comparison >=
const hasPassed = (student) => getAverage(student.scores) >= 70;

// ---------- LOGGING ALL RESULTS ----------
console.log("================== GRADE_MANAGER.JS ==================");
console.log("");

// Log all students
console.log("--- All Students ---");
students.forEach(student => {
    console.log(`${student.name}: [${student.scores.join(", ")}]`);
});
console.log("");

// ---------- 6. Use .map() to create array of summary strings ----------
console.log("--- Student Summaries (via .map()) ---");
const summaries = students.map(student => getStudentSummary(student));

// Log each summary
summaries.forEach(summary => console.log(summary));
console.log("");

// ---------- 7. Use .filter() to get students with average >= 70 ----------
console.log("--- Students who PASSED (average >= 70, via .filter()) ---");
const passedStudents = students.filter(student => hasPassed(student));

passedStudents.forEach(student => {
    const avg = getAverage(student.scores);
    console.log(`${student.name}: ${Math.round(avg)}%`);
});

console.log("");

// ---------- 8. Use .forEach() to print each student's summary ----------
console.log("--- Individual Student Details (via .forEach()) ---");
students.forEach(student => {
    const avg = getAverage(student.scores);
    const grade = getGrade(avg);
    console.log(`${student.name} → Average: ${Math.round(avg)} → Grade: ${grade} → ${grade === "F" ? "FAILED ✗" : "PASSED ✓"}`);

    // Also show individual scores
    console.log(`  Scores: ${student.scores.join(", ")}`);
    console.log(`  Lowest score: ${Math.min(...student.scores)}`);
    console.log(`  Highest score: ${Math.max(...student.scores)}`);
    console.log("");  // blank line between students
});

// ---------- 9. Extra: Highest & lowest class averages ----------
console.log("--- Class Statistics ---");
const allAverages = students.map(s => getAverage(s.scores));
const classAverage = getAverage(allAverages);
console.log(`Class average: ${Math.round(classAverage)}%`);

// Find top and bottom student using .reduce() (bonus)
const topStudent = students.reduce((best, current) =>
    getAverage(current.scores) > getAverage(best.scores) ? current : best
);
const bottomStudent = students.reduce((worst, current) =>
    getAverage(current.scores) < getAverage(worst.scores) ? current : worst
);

console.log(`Top student: ${topStudent.name} (${Math.round(getAverage(topStudent.scores))}%)`);
console.log(`Bottom student: ${bottomStudent.name} (${Math.round(getAverage(bottomStudent.scores))}%)`);

// ---------- 10. Ternary operator example ----------
console.log("");
console.log("--- Ternary Operator Check ---");
students.forEach(student => {
    const avg = getAverage(student.scores);
    // Ternary: condition ? ifTrue : ifFalse
    const result = avg >= 70 ? "PASSED ✓" : "FAILED ✗";
    console.log(`${student.name} ${result} (avg: ${Math.round(avg)})`);
});