function validateLogin() {
    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;
    const errorMessage = document.getElementById("error-message");

    if (username === "Hlengiwe@Elite" && password === "Thabede4Start") {
        window.location.href = "about.html";
        return false;
    } else {
        errorMessage.textContent = "Invalid username or password!";
        return false;
    }
}
