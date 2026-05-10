const form = document.getElementById("registerForm");

const fullName = document.getElementById("fullName");
const email = document.getElementById("email");
const password = document.getElementById("password");
const confirmPassword = document.getElementById("confirmPassword");
const age = document.getElementById("age");

form.addEventListener("submit", function (event) {

    event.preventDefault();

    // FULL NAME VALIDATION
    const nameValue = fullName.value.trim();
    const nameWords = nameValue.split(" ");

    if (nameValue === "" || nameWords.length < 2) {
        alert("Full Name must contain at least 2 words.");
        return;
    }

    // EMAIL VALIDATION
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email.value.trim())) {
        alert("Please enter a valid email address.");
        return;
    }

    // PASSWORD VALIDATION
    const passwordPattern =
        /^(?=.*[A-Z])(?=.*\d)(?=.*[\W_]).{8,}$/;

    if (!passwordPattern.test(password.value)) {
        alert(
            "Password must be at least 8 characters and include an uppercase letter, a number, and a special character."
        );
        return;
    }

    // CONFIRM PASSWORD VALIDATION
    if (password.value !== confirmPassword.value) {
        alert("Passwords do not match.");
        return;
    }

    // AGE VALIDATION
    if (age.value < 18) {
        alert("You must be at least 18 years old.");
        return;
    }

    // SUCCESS MESSAGE
    alert("Registration successful!");

    form.reset();
});