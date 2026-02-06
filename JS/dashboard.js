
document.addEventListener("DOMContentLoaded", function () {

    let consultButtons = document.querySelectorAll(".btn-consult");
    consultButtons.forEach(function(button) {
        let buttonId = button.id;
        let savedStatus = localStorage.getItem(buttonId);

        if (savedStatus === "consulted") {
            button.textContent = "Consulted"; 
            button.classList.remove("btn-primary");
            button.classList.add("btn-success");
            button.disabled = true; 
        }
    });

    // 2. When a consult button is clicked, go to the consult page
    consultButtons.forEach(function(button) {
        button.addEventListener("click", function() {
            let link = button.getAttribute("data-link");
            window.location.href = link; 
        });
    });

    let logoutButton = document.getElementById("logoutBtn");

    if (logoutButton) {
        logoutButton.addEventListener("click", function() {
            alert("Successfully logged out!"); 
            localStorage.clear(); // clear all saved data
            window.location.href = "index.html"; 
        });
    }

    // 4. Notes submit button functionality
    let notesSubmitBtn = document.querySelector(".clinical-card button"); // first button inside clinical card
    let notesTextarea = document.querySelector(".clinical-card textarea"); // corresponding textarea

    if (notesSubmitBtn) {
        notesSubmitBtn.addEventListener("click", function() {
            let message = notesTextarea.value.trim(); 
            if (message !== "") { 
                alert("Submitted successfully!");
                notesTextarea.value = "";
            }
        });
    }

});
