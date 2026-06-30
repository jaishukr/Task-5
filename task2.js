function checkResult(marks) {
    if (marks >= 35) {
        return "Pass";
    } else {
        return "Fail";
    }
}
let marks = 72;
console.log("Result :", checkResult(marks));