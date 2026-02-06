
var username = "shabas123";
var password = "shabas123";


document.addEventListener('DOMContentLoaded', function () {
    var form = document.getElementById("myForm");
    var userInput = document.getElementById("userInput");
    var passInput = document.getElementById("passInput");

    var userError = document.getElementById("userError");
    var passError = document.getElementById("passError");

    userInput.addEventListener("input", function () {
        userInput.classList.remove("error-border");
        userError.textContent = "";
    });

    passInput.addEventListener("input", function () {
        passInput.classList.remove("error-border");
        passError.textContent = "";
    });

    // When the form is submitted
    form.addEventListener("submit", function (event) {
        event.preventDefault(); 

        userError.textContent = "";
        passError.textContent = "";
        userInput.classList.remove("error-border");
        passInput.classList.remove("error-border");
        var isValid = true;

        if (userInput.value.trim() === "") {
            userError.textContent = "Username is required!";
            userInput.classList.add("error-border");
            isValid = false;
        } else if (userInput.value.trim().length < 3) {
            userError.textContent = "Username must be at least 3 characters";
            userInput.classList.add("error-border");
            isValid = false;
        }

        if (passInput.value.trim() === "") {
            passError.textContent = "Password is required!";
            passInput.classList.add("error-border");
            isValid = false;
        } else if (passInput.value.trim().length < 3) {
            passError.textContent = "Password must be at least 3 characters";
            passInput.classList.add("error-border");
            isValid = false;
        }

        if (isValid) {
            checkCredentials();
        }
    });

    function checkCredentials() {
        var usernameCorrect = (userInput.value === username);
        var passwordCorrect = (passInput.value === password);

        if (usernameCorrect && passwordCorrect) {
            alert("Successfully logged in!");
            window.location.href = "dashboard.html";
        } else {
            alert("Invalid Credentials!");

            if (!usernameCorrect) {
                userInput.classList.add("error-border");
                userError.textContent = "Username is incorrect";
            }

            if (!passwordCorrect) {
                passInput.classList.add("error-border");
                passError.textContent = "Password is incorrect";
            }
        }
    }
});

