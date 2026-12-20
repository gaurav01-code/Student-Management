// Students Data
let students = [
    {
        id:1,
        name: "Shivam",
        email: "shivam@gmail.com",
        marks: 85
    },
    {
        id:2,
        name: "Amit",
        email: "Amit@gmail.com",
        marks: 45
    },
    {
        id:3,
        name: "Aditya",
        email: "Aditya@gmail.com",
        marks: 92
    }
];

//Update DOM
const form = document.getElementById("studentForm");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const marksInput = document.getElementById("marks");
const studentInput = document.getElementById("studentId");
const table = document.getElementById("studentTable");
const message = document.getElementById("message");
const submitBtn = document.getElementById("submitBtn");
const cancelBtn = document.getElementById("cancelBtn");
const searchInput = document.getElementById("search");
const filterBtn = document.getElementById("filterBtn");
const showAllBtn = document.getElementById("showAllBtn");
const totalStudents = document.getElementById("totalStudents");
const averageMarks = document.getElementById("averageMarks");
const passedStudents = document.getElementById("passedStudents");

let visibleStudents = students;

//Render Student Records
function displayStudents(data = students)
{
    visibleStudents = data;
    table.replaceChildren();
   data.forEach(function(student) {
    let row = document.createElement("tr");

    let status = student.marks >= 40 ? "Pass":"Fail";
    let values = [
        student.id,
        student.name,
        student.email,
        student.marks,
        status
    ];
    values.forEach(function(value, index){
        let cell = document.createElement("td");
        cell.textContent = value;

        if(index === 4)
        {
            cell.className = status === "Pass"
                 ? "pass" : "fail";
        }
         row.appendChild(cell);
    });

    const actionCell = document.createElement("td");

    const editButton = document.createElement("button");
    editButton.type = "button";
    editButton.textContent = "Edit";
    editButton.dataset.action = "edit";
    editButton.dataset.id = student.id;

    const deleteButton = document.createElement("button");
    deleteButton.type = "button";
    deleteButton.textContent = "Delete";
    deleteButton.dataset.action = "delete";
    deleteButton.dataset.id = student.id;

    actionCell.appendChild(editButton);
    actionCell.appendChild(deleteButton);
    row.appendChild(actionCell);
    table.appendChild(row);
   });
}


//update Stats
function updateStats()
{
    const total = students.length;
    const passed = students.filter(function(student) {
        return student.marks >= 40;
    }).length;
    const totalMarks = students.reduce(function(sum, student) {
        return sum + student.marks;
    }, 0);
    const average = total === 0 ? 0 : totalMarks / total;

    totalStudents.textContent = total;
    averageMarks.textContent = total === 0 ? "0" : average.toFixed(2);
    passedStudents.textContent = passed;
}

function showMessage(text)
{
    message.textContent = text;
}

function resetForm()
{
    form.reset();
    studentInput.value = "";
    submitBtn.textContent = "Add Students";
    cancelBtn.hidden = true;
}

function getNextId()
{
    if (students.length === 0) {
        return 1;
    }

    return Math.max.apply(null, students.map(function(student) {
        return student.id;
    })) + 1;
}

form.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const marks = Number(marksInput.value);
    const studentId = studentInput.value;

    if (!name || !email || marksInput.value === "") {
        showMessage("Please fill in all fields.");
        return;
    }

    if (marks < 0 || marks > 100) {
        showMessage("Marks must be between 0 and 100.");
        return;
    }

    if (studentId) {
        const student = students.find(function(item) {
            return item.id === Number(studentId);
        });

        if (student) {
            student.name = name;
            student.email = email;
            student.marks = marks;
            showMessage("Student updated successfully.");
        }
    } else {
        students.push({
            id: getNextId(),
            name: name,
            email: email,
            marks: marks
        });
        showMessage("Student added successfully.");
    }

    resetForm();
    applyCurrentView();
    updateStats();
});

cancelBtn.addEventListener("click", function() {
    resetForm();
    showMessage("Editing cancelled.");
});

table.addEventListener("click", function(event) {
    const button = event.target.closest("button[data-action]");
    if (!button) {
        return;
    }

    const id = Number(button.dataset.id);
    const student = students.find(function(item) {
        return item.id === id;
    });

    if (!student) {
        return;
    }

    if (button.dataset.action === "edit") {
        studentInput.value = student.id;
        nameInput.value = student.name;
        emailInput.value = student.email;
        marksInput.value = student.marks;
        submitBtn.textContent = "Update Student";
        cancelBtn.hidden = false;
        nameInput.focus();
        showMessage("Editing " + student.name + ".");
    }

    if (button.dataset.action === "delete") {
        const confirmed = window.confirm("Delete " + student.name + "?");
        if (!confirmed) {
            return;
        }

        students = students.filter(function(item) {
            return item.id !== id;
        });

        if (studentInput.value === String(id)) {
            resetForm();
        }

        showMessage("Student deleted successfully.");
        applyCurrentView();
        updateStats();
    }
});

function applySearch()
{
    const term = searchInput.value.trim().toLowerCase();
    const filtered = students.filter(function(student) {
        return student.name.toLowerCase().includes(term);
    });
    displayStudents(filtered);
}

searchInput.addEventListener("input", applySearch);

filterBtn.addEventListener("click", function() {
    const passed = students.filter(function(student) {
        return student.marks >= 40;
    });
    displayStudents(passed);
    showMessage(passed.length + " passed students found.");
});

showAllBtn.addEventListener("click", function() {
    searchInput.value = "";
    displayStudents(students);
    showMessage("Showing all students.");
});

function applyCurrentView()
{
    if (searchInput.value.trim()) {
        applySearch();
    } else {
        displayStudents(students);
    }
}

displayStudents(students);
updateStats();