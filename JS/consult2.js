document.addEventListener("DOMContentLoaded", function () {
    const logoutBtn = document.getElementById("logoutBtn");
    if (logoutBtn) {
        logoutBtn.addEventListener("click", function () {
            alert("Successfully logged out!");
            localStorage.clear();
            window.location.href = "index.html";
        });
    }

});

function addMedicine() {

    let medName = document.getElementById("medName").value.trim();
    let dosage = document.getElementById("dosage").value;

    let medError = document.getElementById("medicineError");

    // Reset errors
    medError.textContent = "";
    document.getElementById("medName").classList.remove("input-error");
    document.getElementById("dosage").classList.remove("input-error");

    // Validation
    if (medName === "") {
        medError.textContent = "Please enter medicine name.";
        document.getElementById("medName").classList.add("input-error");
        return;
    }
    if (dosage === "") {
        medError.textContent = "Please select dosage.";
        document.getElementById("dosage").classList.add("input-error");
        return;
    }

    // Create a new <li> item
    let newListItem = document.createElement("li");
    newListItem.textContent = medName + " — " + dosage;

    // Delete Button
    let deleteButton = document.createElement("button");
    deleteButton.textContent = "Remove";
    deleteButton.classList.add("delete-btn");

    deleteButton.addEventListener("click", function(){
        newListItem.remove();
    })

    newListItem.appendChild(deleteButton);

    // Add to list
    let list = document.getElementById("medicineList");
    list.appendChild(newListItem);

    // Clear fields
    document.getElementById("medName").value = "";
    document.getElementById("dosage").value = "";
}


function submitConsultation(tokenId) {
    let medSelect = document.getElementById("medName");
    let testSelect = document.getElementById("testSelect");
    let notes = document.getElementById("notes");

    let testError = document.getElementById("testError");
    let notesError = document.getElementById("notesError");
    let medError = document.getElementById("medicineError");

    // Reset all errors
    testError.textContent = "";
    notesError.textContent = "";
    medError.textContent = "";
    testSelect.classList.remove("input-error");
    notes.classList.remove("input-error");
    let errors = 0;

    let medicineItems = document.querySelectorAll("#medicineList li");
    if (medicineItems.length === 0) {
        medError.textContent = "Please add at least one prescribed medicine.";
        medSelect.classList.add("input-error");
        errors++;
    }

    // Validate test
    if (testSelect.value === "") {
        testError.textContent = "Please select a test.";
        testSelect.classList.add("input-error");
        errors++;
    }

    // Validate notes
    if (notes.value.trim() === "") {
        notesError.textContent = "Please enter notes for the patient.";
        notes.classList.add("input-error");
        errors++;
    }

    // Stop submission if there are errors
    if (errors > 0) {
        return;
    }

    // Collect medicines
    let medicines = [];
    medicineItems.forEach(function(item) {
        let medText = item.innerText.replace("Remove", "").trim();
        medicines.push(medText);
    });

    // Create data object
    let consultationData = {
        medicines: medicines,
        test: testSelect.value,
        notes: notes.value.trim()
    };
    
    localStorage.setItem(tokenId + "_data", JSON.stringify(consultationData)); // full data
    localStorage.setItem(tokenId, "consulted"); // status

    alert("Submitted Successfully!");
    window.location.href = "dashboard.html";
}

document.getElementById("medName").addEventListener("input", function () {
    this.classList.remove("input-error");
    document.getElementById("medicineError").textContent = "";
});

document.getElementById("dosage").addEventListener("change", function () {
    this.classList.remove("input-error");
    document.getElementById("medicineError").textContent = "";
});

document.getElementById("testSelect").addEventListener("change", function () {
    this.classList.remove("input-error");
    document.getElementById("testError").textContent = "";
});

document.getElementById("notes").addEventListener("input", function () {
    this.classList.remove("input-error");
    document.getElementById("notesError").textContent = "";
});
