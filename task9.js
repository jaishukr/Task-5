function bonus(salary) {
  return function (bonusAmount) {
    console.log("Total Salary :", salary + bonusAmount);
  };
}
bonus(60000)(5000);