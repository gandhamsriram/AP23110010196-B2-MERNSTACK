let employees =
JSON.parse(localStorage.getItem("employees"))
|| [];

let editId = null;

displayEmployees();

function addEmployee() {

    let name =
    document.getElementById("empName").value;

    let age =
    document.getElementById("empAge").value;

    let department =
    document.getElementById("empDepartment").value;

    let salary =
    document.getElementById("empSalary").value;

    if (
        name === "" ||
        age === "" ||
        department === "" ||
        salary === ""
    ) {
        alert("Please fill all fields");
        return;
    }

    if (editId === null) {

        let employee = {
            id: Date.now(),
            name: name,
            age: age,
            department: department,
            salary: salary
        };

        employees.push(employee);

    } else {

        employees.forEach(function(emp) {

            if (emp.id === editId) {

                emp.name = name;
                emp.age = age;
                emp.department = department;
                emp.salary = salary;
            }
        });

        editId = null;
    }

    localStorage.setItem(
        "employees",
        JSON.stringify(employees)
    );

    clearForm();

    displayEmployees();
}

function displayEmployees() {

    let table =
    document.getElementById("employeeTable");

    table.innerHTML = "";

    employees.forEach(function(emp) {

        table.innerHTML += `
        <tr>
            <td>${emp.id}</td>
            <td>${emp.name}</td>
            <td>${emp.age}</td>
            <td>${emp.department}</td>
            <td>${emp.salary}</td>

            <td>

                <button
                    class="edit-btn"
                    onclick="editEmployee(${emp.id})">
                    Edit
                </button>

                <button
                    class="delete-btn"
                    onclick="deleteEmployee(${emp.id})">
                    Delete
                </button>

            </td>
        </tr>
        `;
    });

    document.getElementById(
        "employeeCount"
    ).innerText = employees.length;
}

function deleteEmployee(id) {

    let confirmDelete =
    confirm("Delete this employee?");

    if (!confirmDelete) {
        return;
    }

    employees =
    employees.filter(function(emp) {
        return emp.id !== id;
    });

    localStorage.setItem(
        "employees",
        JSON.stringify(employees)
    );

    displayEmployees();
}

function deleteAllEmployees() {

    let confirmDelete =
    confirm(
        "Delete all employees?"
    );

    if (!confirmDelete) {
        return;
    }

    employees = [];

    localStorage.setItem(
        "employees",
        JSON.stringify(employees)
    );

    displayEmployees();
}

function editEmployee(id) {

    let employee =
    employees.find(function(emp) {
        return emp.id === id;
    });

    document.getElementById("empName").value =
    employee.name;

    document.getElementById("empAge").value =
    employee.age;

    document.getElementById("empDepartment").value =
    employee.department;

    document.getElementById("empSalary").value =
    employee.salary;

    editId = id;
}

function searchEmployee() {

    let searchValue =
    document.getElementById("search")
    .value
    .toLowerCase();

    let rows =
    document.querySelectorAll(
        "#employeeTable tr"
    );

    rows.forEach(function(row) {

        let employeeName =
        row.children[1]
        .textContent
        .toLowerCase();

        let department =
        row.children[3]
        .textContent
        .toLowerCase();

        if (
            employeeName.includes(searchValue)
            ||
            department.includes(searchValue)
        ) {
            row.style.display = "";
        }
        else {
            row.style.display = "none";
        }
    });
}

function sortByName() {

    employees.sort(function(a, b) {

        return a.name.localeCompare(b.name);

    });

    displayEmployees();
}

function sortBySalary() {

    employees.sort(function(a, b) {

        return b.salary - a.salary;

    });

    displayEmployees();
}

function clearForm() {

    document.getElementById("empName").value = "";

    document.getElementById("empAge").value = "";

    document.getElementById("empDepartment").value = "";

    document.getElementById("empSalary").value = "";
}