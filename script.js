// SIGNUP FUNCTION
function signup() {
    let user = document.getElementById("newUser").value;
    let pass = document.getElementById("newPass").value;

    if (user === "" || pass === "") {
        alert("Please fill all fields!");
        return;
    }

    localStorage.setItem("username", user);
    localStorage.setItem("password", pass);

    alert("Signup successful! Please login.");
    window.location.href = "login.html";
}

// LOGIN FUNCTION
function login() {
    let user = document.getElementById("username").value;
    let pass = document.getElementById("password").value;

    let storedUser = localStorage.getItem("username");
    let storedPass = localStorage.getItem("password");

    if (user === storedUser && pass === storedPass) {
        localStorage.setItem("login", "true");
        window.location.href = "resume.html";
    } else {
        alert("Invalid credentials!");
    }
}

// LOGOUT
function logout() {
    localStorage.removeItem("login");
    window.location.href = "login.html";
}