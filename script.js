/* =========================================
   STUDENT DATA
========================================= */

let students = JSON.parse(
    localStorage.getItem("students")
) || [];


/* =========================================
   LOGIN
========================================= */

function login(event) {

    event.preventDefault();

    const username =
        document.getElementById("username").value;

    const password =
        document.getElementById("password").value;

    const error =
        document.getElementById("loginError");


    if (
        username === "Nagaraju" &&
        password === "Chary123"
    ) {

        document
            .getElementById("loginPage")
            .classList.add("hidden");


        document
            .getElementById("mainSystem")
            .classList.remove("hidden");


        error.innerText = "";

        showDashboard();

    }

    else {

        error.innerText =
            "Invalid username or password!";

    }

}


/* =========================================
   PAGE CONTROL
========================================= */

function hidePages() {

    document
        .getElementById("dashboard")
        .classList.remove("active");

    document
        .getElementById("students")
        .classList.remove("active");

    document
        .getElementById("addStudent")
        .classList.remove("active");

    document
        .getElementById("settings")
        .classList.remove("active");

}


function showDashboard() {

    hidePages();

    document
        .getElementById("dashboard")
        .classList.add("active");

    updateDashboard();

    displayRecentStudents();

}


function showStudents() {

    hidePages();

    document
        .getElementById("students")
        .classList.add("active");

    displayStudents();

}


function showAddStudent() {

    hidePages();

    document
        .getElementById("addStudent")
        .classList.add("active");

}


function showSettings() {

    hidePages();

    document
        .getElementById("settings")
        .classList.add("active");

}


/* =========================================
   ADD STUDENT
========================================= */

function addStudent(event) {

    event.preventDefault();


    const student = {

        id: students.length + 1,

        name:
            document.getElementById("name").value,

        course:
            document.getElementById("course").value,

        email:
            document.getElementById("email").value,

        phone:
            document.getElementById("phone").value,

        address:
            document.getElementById("address").value

    };


    students.push(student);


    localStorage.setItem(
        "students",
        JSON.stringify(students)
    );


    alert(
        "Student added successfully!"
    );


    event.target.reset();


    showStudents();

}


/* =========================================
   DISPLAY STUDENTS
========================================= */

function displayStudents() {

    const table =
        document.getElementById("studentTable");

    table.innerHTML = "";


    if (students.length === 0) {

        table.innerHTML = `

            <tr>

                <td colspan="6"
                    style="text-align:center">

                    No students found.

                </td>

            </tr>

        `;

        return;

    }


    students.forEach(function(student) {

        const row =
            document.createElement("tr");


        row.innerHTML = `

            <td>${student.id}</td>

            <td>${student.name}</td>

            <td>${student.course}</td>

            <td>${student.email}</td>

            <td>${student.phone}</td>

            <td>

                <button
                    class="edit-button"
                    onclick="editStudent(${student.id})">

                    Edit

                </button>

                <button
                    class="delete-button"
                    onclick="deleteStudent(${student.id})">

                    Delete

                </button>

            </td>

        `;


        table.appendChild(row);

    });

}


/* =========================================
   RECENT STUDENTS
========================================= */

function displayRecentStudents() {

    const table =
        document.getElementById("recentTable");

    table.innerHTML = "";


    const recent =
        students.slice(-5);


    if (recent.length === 0) {

        table.innerHTML = `

            <tr>

                <td colspan="4"
                    style="text-align:center">

                    No students added yet.

                </td>

            </tr>

        `;

        return;

    }


    recent.forEach(function(student) {

        const row =
            document.createElement("tr");


        row.innerHTML = `

            <td>${student.id}</td>

            <td>${student.name}</td>

            <td>${student.course}</td>

            <td>${student.email}</td>

        `;


        table.appendChild(row);

    });

}


/* =========================================
   EDIT STUDENT
========================================= */

function editStudent(id) {

    const student =
        students.find(function(item) {

            return item.id === id;

        });


    if (!student) {

        return;

    }


    const name =
        prompt(
            "Enter student name:",
            student.name
        );


    if (name === null) {

        return;

    }


    const email =
        prompt(
            "Enter email:",
            student.email
        );


    if (email === null) {

        return;

    }


    const phone =
        prompt(
            "Enter phone:",
            student.phone
        );


    if (phone === null) {

        return;

    }


    student.name = name;

    student.email = email;

    student.phone = phone;


    localStorage.setItem(
        "students",
        JSON.stringify(students)
    );


    displayStudents();


    alert(
        "Student updated successfully!"
    );

}


/* =========================================
   DELETE STUDENT
========================================= */

function deleteStudent(id) {

    const answer =
        confirm(
            "Are you sure you want to delete this student?"
        );


    if (!answer) {

        return;

    }


    students =
        students.filter(function(student) {

            return student.id !== id;

        });


    students.forEach(function(student, index) {

        student.id = index + 1;

    });


    localStorage.setItem(
        "students",
        JSON.stringify(students)
    );


    displayStudents();

    updateDashboard();

    displayRecentStudents();


    alert(
        "Student deleted successfully!"
    );

}


/* =========================================
   SEARCH
========================================= */

function searchStudents() {

    const search =
        document
            .getElementById("search")
            .value
            .toLowerCase();


    const rows =
        document.querySelectorAll(
            "#studentTable tr"
        );


    rows.forEach(function(row) {

        const text =
            row.textContent.toLowerCase();


        if (text.includes(search)) {

            row.style.display = "";

        }

        else {

            row.style.display = "none";

        }

    });

}


/* =========================================
   DASHBOARD
========================================= */

function updateDashboard() {

    document
        .getElementById("totalStudents")
        .innerText =
            students.length;


    document
        .getElementById("activeStudents")
        .innerText =
            students.length;

}


/* =========================================
   LOGOUT
========================================= */

function logout() {

    const answer =
        confirm(
            "Are you sure you want to logout?"
        );


    if (answer) {

        document
            .getElementById("mainSystem")
            .classList.add("hidden");


        document
            .getElementById("loginPage")
            .classList.remove("hidden");


        document
            .getElementById("username")
            .value = "";


        document
            .getElementById("password")
            .value = "";

    }

}


/* =========================================
   CLEAR ALL STUDENTS
========================================= */

function clearStudents() {

    const answer =
        confirm(
            "Delete ALL student data?"
        );


    if (!answer) {

        return;

    }


    students = [];


    localStorage.removeItem("students");


    updateDashboard();

    displayStudents();

    displayRecentStudents();


    alert(
        "All student data deleted!"
    );

}