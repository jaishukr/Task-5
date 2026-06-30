const employeePersonal = {
  name: "Jaishuk",
  age: 24,
  city: "Chennai"
};
const employeeOffice = {
  id: 101,
  department: "IT",
  salary: 40000
};
const employeeDetails = {
  ...employeePersonal,
  ...employeeOffice
};
console.log(employeeDetails);