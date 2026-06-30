function login(callback) {
    console.log("Login Successful");
    callback();
}
function loadDashboard() {
    console.log("Loading Dashboard...");
}
login(loadDashboard);