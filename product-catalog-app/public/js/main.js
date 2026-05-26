console.log("Client JS Loaded");

// Example: simple form validation helper
function validateForm() {
    const email = document.querySelector('input[name="email"]');
    const password = document.querySelector('input[name="password"]');

    if (!email.value || !password.value) {
        alert("All fields are required!");
        return false;
    }

    return true;
}