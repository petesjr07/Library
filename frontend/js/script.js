
function searchLibrary() {

    const searchInput = document.getElementById("searchInput");

    const searchValue = searchInput.value.trim();

    if (searchValue === "") {

        alert("Please enter a book or academic topic.");

    } else {

        alert("You searched for: " + searchValue);

    }

}

// REGISTRATION FORM VALIDATION

const registerForm = document.getElementById("registerForm");

if (registerForm) {

    registerForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const password = document.getElementById("password").value;

        const confirmPassword = document.getElementById("confirmPassword").value;

        if (password !== confirmPassword) {

            alert("Passwords do not match. Please try again.");

        } else {

            alert("Registration form completed successfully!");

        }

    });

}
alert("JavaScript is connected!");