document.addEventListener('DOMContentLoaded', function() {
    // Handle Login Form Submission
    document.getElementById('loginForm').addEventListener('submit', function(event) {
        event.preventDefault();
        var email = document.getElementById('loginEmail').value;
        var password = document.getElementById('loginPassword').value;

        // Simulate login validation
        if(email === "user@example.com" && password === "password123") {
            alert("Login successful!");
        } else {
            alert("Invalid email or password.");
        }
    });

    // Handle Signup Form Submission
    document.getElementById('signupForm').addEventListener('submit', function(event) {
        event.preventDefault();
        var email = document.getElementById('signupEmail').value;
        var password = document.getElementById('signupPassword').value;

        // Simulate signup validation
        if(email && password) {
            alert("Signup successful!");
            $('#signupModal').modal('hide'); // Hide the signup modal
            document.getElementById('hiddenLoginButton').style.display = 'block'; // Show the hidden login button
            document.getElementById('hiddenLoginButton').click(); // Trigger the login modal
        } else {
            alert("Signup failed. Please fill out all fields.");
        }
    });

    // Mouseover event for Landing Image
    document.getElementById('landingImage').addEventListener('mouseover', function() {
        $('#loginModal').modal('show'); // Show the login modal on mouseover
    });
});
