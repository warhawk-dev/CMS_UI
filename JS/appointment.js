document.addEventListener('DOMContentLoaded', function() {
    var form = document.querySelector('.appform');

    // Inputs (updated to use .my-input fields)
    var nameInput = document.getElementById('nameInput');
    var emailInput = document.getElementById('emailInput');
    var phoneInput = document.getElementById('phoneInput');
    var dateInput = document.getElementById('dateInput');
    var doctorInput = document.getElementById('doctorInput');

    // Error spans
    var nameError = document.getElementById('nameError');
    var emailError = document.getElementById('emailError');
    var phoneError = document.getElementById('phoneError');
    var dateError = document.getElementById('dateError');
    var doctorError = document.getElementById('doctorError');

    // -------- Remove error when user types or selects --------
    nameInput.addEventListener('input', function() {
        nameError.textContent = "";
        nameInput.classList.remove("error-border");
    });

    emailInput.addEventListener('input', function() {
        emailError.textContent = "";
        emailInput.classList.remove("error-border");
    });

    phoneInput.addEventListener('input', function() {
        phoneError.textContent = "";
        phoneInput.classList.remove("error-border");
    });

    dateInput.addEventListener('input', function() {
        dateError.textContent = "";
        dateInput.classList.remove("error-border");
    });

    doctorInput.addEventListener('change', function() {
        doctorError.textContent = "";
        doctorInput.classList.remove("error-border");
    });

    // -------- Form submission --------
    form.addEventListener('submit', function(event) {
        event.preventDefault();

        // Clear all previous errors first
        nameError.textContent = "";
        emailError.textContent = "";
        phoneError.textContent = "";
        dateError.textContent = "";
        doctorError.textContent = "";

        nameInput.classList.remove("error-border");
        emailInput.classList.remove("error-border");
        phoneInput.classList.remove("error-border");
        dateInput.classList.remove("error-border");
        doctorInput.classList.remove("error-border");

        var isValid = true;

        // Name validation
        var nameValue = nameInput.value.trim();
        var nameNumberPattern = /[0-9]/;
        if (nameValue === "") {
            nameError.textContent = "Name is required!";
            nameInput.classList.add("error-border");
            isValid = false;
        } else if (nameValue.length < 3) {
            nameError.textContent = "Name must be at least 3 letters!";
            nameInput.classList.add("error-border");
            isValid = false;
        } else if (nameNumberPattern.test(nameValue)) {
            nameError.textContent = "Name cannot contain numbers!";
            nameInput.classList.add("error-border");
            isValid = false;
        }

        // Email validation
        var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (emailInput.value.trim() === "") {
            emailError.textContent = "Email is required!";
            emailInput.classList.add("error-border");
            isValid = false;
        } else if (!emailPattern.test(emailInput.value.trim())) {
            emailError.textContent = "Enter a valid email!";
            emailInput.classList.add("error-border");
            isValid = false;
        }

        // Phone validation
        var phonePattern = /^[0-9]{10}$/;
        if (phoneInput.value.trim() === "") {
            phoneError.textContent = "Phone number is required!";
            phoneInput.classList.add("error-border");
            isValid = false;
        } else if (!phonePattern.test(phoneInput.value.trim())) {
            phoneError.textContent = "Enter a valid 10-digit phone number!";
            phoneInput.classList.add("error-border");
            isValid = false;
        }

        // Date validation
        if (dateInput.value.trim() === "") {
            dateError.textContent = "Select a date!";
            dateInput.classList.add("error-border");
            isValid = false;
        }

        // Doctor validation
        if (doctorInput.value === "Choose Doctor") {
            doctorError.textContent = "Select a doctor!";
            doctorInput.classList.add("error-border");
            isValid = false;
        }

        // If all valid
        if (isValid) {
            alert("Appointment booked successfully!");
            form.reset();
        }
    });
});
