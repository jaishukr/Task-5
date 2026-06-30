let employees = [];
function addEmployee(id, name, salary) {
    employees.push({ id, name, salary });
    console.log("Employee Added Successfully!");
}

function viewEmployees() {
    console.log("\nEmployee List:");
    console.table(employees);
}

function searchEmployeeById(id) {
    let emp = employees.find(employee => employee.id === id);

    if (emp) {
        console.log("Employee Found:");
        console.log(emp);
    } else {
        console.log("Employee Not Found!");
    }
}

function calculateSalary(id, bonus) {
    let emp = employees.find(employee => employee.id === id);

    if (emp) {
        let totalSalary = emp.salary + bonus;
        console.log(`Employee: ${emp.name}`);
        console.log(`Salary: ${emp.salary}`);
        console.log(`Bonus: ${bonus}`);
        console.log(`Total Salary: ${totalSalary}`);
    } else {
        console.log("Employee Not Found!");
    }
}

function removeEmployee(id) {
    let index = employees.findIndex(employee => employee.id === id);

    if (index !== -1) {
        employees.splice(index, 1);
        console.log("Employee Removed Successfully!");
    } else {
        console.log("Employee Not Found!");
    }
}

function sortEmployeesBySalary() {
    employees.sort((a, b) => a.salary - b.salary);
    console.log("Employees Sorted by Salary.");
    console.table(employees);
}

function findEmployeeByName(name) {
    let emp = employees.find(employee =>
        employee.name.toLowerCase() === name.toLowerCase()
    );

    if (emp) {
        console.log("Employee Found:");
        console.log(emp);
    } else {
        console.log("Employee Not Found!");
    }
}

function displayEmployeeDetails(id) {
    let emp = employees.find(employee => employee.id === id);

    if (emp) {
        const { id, name, salary } = emp;

        console.log("\nEmployee Details");
        console.log("ID:", id);
        console.log("Name:", name);
        console.log("Salary:", salary);
    } else {
        console.log("Employee Not Found!");
    }
}

addEmployee(101, "Jai", 30000);
addEmployee(102, "Naveen", 45000);
addEmployee(103, "Jaishuk", 40000);
viewEmployees();
searchEmployeeById(102);
calculateSalary(103, 5000);
sortEmployeesBySalary();
findEmployeeByName("Jai");
displayEmployeeDetails(101);
removeEmployee(102);
viewEmployees();