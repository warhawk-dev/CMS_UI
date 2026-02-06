document.addEventListener('DOMContentLoaded', function () {
    var form = document.querySelector('.enquiry-container form');
    var nameInput = document.getElementById('nameInput');
    var cityInput = document.getElementById('cityInput');
    var phoneInput = document.getElementById('phoneInput');
    var emailInput = document.getElementById('emailInput');
    var textInput = document.getElementById('textInput');

    var nameError = document.getElementById('nameError');
    var cityError = document.getElementById('cityError');
    var phoneError = document.getElementById('phoneError');
    var emailError = document.getElementById('emailError');
    var textError = document.getElementById('textError');

    form.addEventListener('submit', function (e) {
        e.preventDefault(); 
        var isValid = true;

        // Clear previous errors
        nameError.textContent = "";
        cityError.textContent = "";
        phoneError.textContent = "";
        emailError.textContent = "";
        textError.textContent = "";
        nameInput.classList.remove("error-border");
        cityInput.classList.remove("error-border");
        phoneInput.classList.remove("error-border");
        emailInput.classList.remove("error-border");
        textInput.classList.remove("error-border");

        var nameValue = nameInput.value.trim();
        var nameNumberPattern = /[0-9]/; 
        if (nameValue === "") {
            nameError.textContent = "Name is required!";
            nameInput.classList.add("error-border");
            isValid = false;
        } else if (nameNumberPattern.test(nameValue)) {
            nameError.textContent = "Name cannot contain numbers!";
            nameInput.classList.add("error-border");
            isValid = false;
        }

        if (cityInput.value.trim() === "") {
            cityError.textContent = "City is required!";
            cityInput.classList.add("error-border");
            isValid = false;
        }

        var phonePattern = /^[0-9]{10,}$/; 
        if (phoneInput.value.trim() === "") {
            phoneError.textContent = "Phone is required!";
            phoneInput.classList.add("error-border");
            isValid = false;
        } else if (!phonePattern.test(phoneInput.value.trim())) {
            phoneError.textContent = "Enter a valid phone number!";
            phoneInput.classList.add("error-border");
            isValid = false;
        }

        var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (emailInput.value.trim() !== "" && !emailPattern.test(emailInput.value.trim())) {
            emailError.textContent = "Enter a valid email!";
            emailInput.classList.add("error-border");
            isValid = false;
        }

        if (isValid) {
            alert("Submitted Successfully!");
            form.reset();
        }
    });

    nameInput.addEventListener('input', function () {
        nameError.textContent = "";
        nameInput.classList.remove("error-border");
    });

    cityInput.addEventListener('input', function () {
        cityError.textContent = "";
        cityInput.classList.remove("error-border");
    });

    phoneInput.addEventListener('input', function () {
        phoneError.textContent = "";
        phoneInput.classList.remove("error-border");
    });

    emailInput.addEventListener('input', function () {
        emailError.textContent = "";
        emailInput.classList.remove("error-border");
    });

    textInput.addEventListener('input', function () {
        textError.textContent = "";
        textInput.classList.remove("error-border");
    });

});
