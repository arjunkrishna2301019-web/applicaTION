// A very basic script for a school project
console.log("Welcome to my basic website!");

document.addEventListener('DOMContentLoaded', function() {
    var form = document.getElementById('contactForm');
    if (form) {
        form.addEventListener('submit', function(event) {
            event.preventDefault(); // Prevent the form from actually submitting
            alert("Thank you for your message! I will read it soon.");
            form.reset(); // Clear the form
        });
    }
});
