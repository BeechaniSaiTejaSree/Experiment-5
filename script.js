
const enrollments = [
    { studentName: "Arun", rollNumber: "101", courseName: "JavaScript", department: "CSE", status: "Enrolled" },
    { studentName: "Priya", rollNumber: "102", courseName: "React JS", department: "CSE", status: "Enrolled" },
    { studentName: "Kumar", rollNumber: "103", courseName: "JavaScript", department: "CSE", status: "Pending" },
    { studentName: "Divya", rollNumber: "104", courseName: "Python", department: "IT", status: "Enrolled" },
    { studentName: "Ravi", rollNumber: "105", courseName: "Python", department: "IT", status: "Enrolled" }
];

function displayRecords() {

    // Get selected department
    let dept = document.getElementById("department").value;

    // Using filter()
    let filtered = enrollments.filter(function(student) {
        return dept === "All" || student.department === dept;
    });

    // Display student records
    let table = "";

    filtered.forEach(function(student) {
        table += "<tr>";
        table += "<td>" + student.studentName + "</td>";
        table += "<td>" + student.rollNumber + "</td>";
        table += "<td>" + student.courseName + "</td>";
        table += "<td>" + student.department + "</td>";
        table += "<td>" + student.status + "</td>";
        table += "</tr>";
    });

    document.getElementById("studentData").innerHTML = table;

    // Using map()
    let names = filtered
        .filter(function(student) {
            return student.courseName === "JavaScript";
        })
        .map(function(student) {
            return student.studentName;
        });

    document.getElementById("names").innerHTML = names.join(", ");

    // Using reduce()
    let count = filtered.reduce(function(total, student) {
        if (student.courseName === "JavaScript" &&
            student.status === "Enrolled") {
            return total + 1;
        }
        return total;
    }, 0);

    document.getElementById("count").innerHTML = count;
}

// Initial display
displayRecords();