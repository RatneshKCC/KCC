// student-data-processor.js

// Sample data: 10 student objects
const students = [
  { name: "Alice", marks: 85, subject: "Mathematics" },
  { name: "Bob", marks: 92, subject: "Physics" },
  { name: "Charlie", marks: 38, subject: "Chemistry" },
  { name: "David", marks: 76, subject: "Mathematics" },
  { name: "Emma", marks: 95, subject: "Physics" },
  { name: "Frank", marks: 42, subject: "Chemistry" },
  { name: "Grace", marks: 88, subject: "Mathematics" },
  { name: "Henry", marks: 33, subject: "Physics" },
  { name: "Isabella", marks: 79, subject: "Chemistry" },
  { name: "Jack", marks: 91, subject: "Mathematics" }
];

// 1. Filter Pass/Fail Students (Passing marks: >= 40)
const filterPassFail = (students, passingMarks = 40) => {
  const passed = students.filter(student => student.marks >= passingMarks);
  const failed = students.filter(student => student.marks < passingMarks);
  
  return {
    passed: passed.map(s => ({ ...s, status: "PASS" })),
    failed: failed.map(s => ({ ...s, status: "FAIL" }))
  };
};

// 2. Compute Average Marks
const computeAverage = (students) => {
  const totalMarks = students.reduce((sum, student) => sum + student.marks, 0);
  return (totalMarks / students.length).toFixed(2);
};

// 3. Find Topper (Student with highest marks)
const findTopper = (students) => {
  return students.reduce((topper, student) => 
    student.marks > topper.marks ? student : topper
  );
};

// 4. Group Students by Subject
const groupBySubject = (students) => {
  return students.reduce((groups, student) => {
    const subject = student.subject;
    
    return {
      ...groups,
      [subject]: [...(groups[subject] || []), student]
    };
  }, {});
};

// Additional utility functions using array methods

// Find subject-wise toppers
const findSubjectToppers = (students) => {
  const grouped = groupBySubject(students);
  
  return Object.keys(grouped).reduce((toppers, subject) => ({
    ...toppers,
    [subject]: grouped[subject].reduce((top, student) => 
      student.marks > top.marks ? student : top
    )
  }), {});
};

// Get statistics for each subject
const getSubjectStatistics = (students) => {
  const grouped = groupBySubject(students);
  
  return Object.keys(grouped).map(subject => {
    const subjectStudents = grouped[subject];
    const marks = subjectStudents.map(s => s.marks);
    
    return {
      subject,
      studentCount: subjectStudents.length,
      averageMarks: (marks.reduce((a, b) => a + b, 0) / marks.length).toFixed(2),
      highestMarks: Math.max(...marks),
      lowestMarks: Math.min(...marks),
      passPercentage: ((marks.filter(m => m >= 40).length / marks.length) * 100).toFixed(1) + '%'
    };
  });
};

// Sort students by marks (descending)
const rankStudents = (students) => {
  return [...students]
    .sort((a, b) => b.marks - a.marks)
    .map((student, index) => ({
      ...student,
      rank: index + 1
    }));
};

// Main execution and display results
const processStudentData = () => {
  console.log("=" .repeat(50));
  console.log("STUDENT DATA ANALYSIS");
  console.log("=".repeat(50));

  // 1. Pass/Fail Analysis
  const { passed, failed } = filterPassFail(students);
  console.log("\n📊 PASS/FAIL ANALYSIS:");
  console.log(`✅ Passed: ${passed.length} students`);
  passed.forEach(s => console.log(`   - ${s.name}: ${s.marks} marks`));
  console.log(`❌ Failed: ${failed.length} students`);
  failed.forEach(s => console.log(`   - ${s.name}: ${s.marks} marks`));

  // 2. Average Marks
  const average = computeAverage(students);
  console.log(`\n📈 AVERAGE MARKS: ${average}`);

  // 3. Overall Topper
  const topper = findTopper(students);
  console.log(`\n🏆 TOPPER: ${topper.name} with ${topper.marks} marks in ${topper.subject}`);

  // 4. Group by Subject
  const groupedStudents = groupBySubject(students);
  console.log("\n📚 STUDENTS GROUPED BY SUBJECT:");
  Object.entries(groupedStudents).forEach(([subject, studentList]) => {
    console.log(`\n${subject}:`);
    studentList.forEach(s => console.log(`   - ${s.name}: ${s.marks} marks`));
  });

  // 5. Subject-wise Toppers
  const subjectToppers = findSubjectToppers(students);
  console.log("\n🎯 SUBJECT-WISE TOPPERS:");
  Object.entries(subjectToppers).forEach(([subject, student]) => {
    console.log(`   ${subject}: ${student.name} (${student.marks} marks)`);
  });

  // 6. Subject Statistics
  const stats = getSubjectStatistics(students);
  console.log("\n📊 SUBJECT STATISTICS:");
  stats.forEach(stat => {
    console.log(`\n${stat.subject}:`);
    console.log(`   Students: ${stat.studentCount}`);
    console.log(`   Average: ${stat.averageMarks}`);
    console.log(`   Highest: ${stat.highestMarks}`);
    console.log(`   Lowest: ${stat.lowestMarks}`);
    console.log(`   Pass %: ${stat.passPercentage}`);
  });

  // 7. Student Rankings
  const rankings = rankStudents(students);
  console.log("\n🏅 STUDENT RANKINGS:");
  rankings.forEach(s => {
    console.log(`   ${s.rank}. ${s.name} - ${s.marks} marks (${s.subject})`);
  });

  console.log("\n" + "=".repeat(50));
};

// Execute the analysis
processStudentData();

// Export functions for testing or reuse
module.exports = {
  filterPassFail,
  computeAverage,
  findTopper,
  groupBySubject,
  findSubjectToppers,
  getSubjectStatistics,
  rankStudents
};
