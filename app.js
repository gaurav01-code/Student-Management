let students = [];

document.getElementById("studentForm").addEventListener("submit", function(event) {
    event.preventDefault();

    let student = {
        firstName: document.getElementById("firstName").value,
        lastName: document.getElementById("lastName").value,
        rollNumber: document.getElementById("rollNumber").value,
        age: document.getElementById("age").value,
        department: document.getElementById("department").value,
        semester: document.getElementById("semester").value
    };

    students.push(student);
    showStudents();
    this.reset();
});

function showStudents() {
    let table = document.getElementById("studentTable");
    table.innerHTML = "";

    if (students.length === 0) {
        let row = table.insertRow();
        let cell = row.insertCell();
        cell.colSpan = 6;
        cell.textContent = "No students added yet.";
        return;
    }

    for (let i = 0; i < students.length; i++) {
        let student = students[i];
        let row = table.insertRow();
        let values = [
            student.rollNumber,
            student.firstName + " " + student.lastName,
            student.age,
            student.department,
            student.semester
        ];

        for (let j = 0; j < values.length; j++) {
            row.insertCell().textContent = values[j];
        }

        let button = document.createElement("button");
        button.textContent = "Remove";
        button.type = "button";
        button.onclick = function() {
            students.splice(i, 1);
            showStudents();
        };
        row.insertCell().appendChild(button);
    }
}
