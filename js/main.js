function validate() {
    var user = document.getElementById("user").value.trim();
    var email = document.getElementById("email").value.trim();
    var pass = document.getElementById("password").value.trim();
    var confirm = document.getElementById("confirm").value.trim();
    var result = document.getElementById("result");

    // Reset classes
    result.setAttribute("class", "alert text-center p-1");

    // Check if any field is empty
    if (user === "" || email === "" || pass === "" || confirm === "") {
        result.classList.add("alert-danger");
        result.innerHTML = "⚠️ Please fill in all fields.";
        return false;
    }

    // Username length
    if (user.length < 5 || user.length > 15) {
        result.classList.add("alert-danger");
        result.innerHTML = "⚠️ Username must be 5–15 characters.";
        return false;
    }

    // Email validation 
    var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
        result.classList.add("alert-danger");
        result.innerHTML = "⚠️ Please enter a valid email.";
        return false;
    }

    // Password length
    if (pass.length < 8) {
        result.classList.add("alert-danger");
        result.innerHTML = "⚠️ Password must be at least 8 characters.";
        return false;
    }

    // Passwords match
    if (pass !== confirm) {
        result.classList.add("alert-danger");
        result.innerHTML = "⚠️ Passwords do not match.";
        return false;
    }

    // Success
    result.classList.add("alert-success");
    result.innerHTML = "✅ Account created successfully!";
    window.location.href = "success.html";

}