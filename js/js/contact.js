
document.getElementById("contactForm").addEventListener("submit", function(event) {
    event.preventDefault();
    document.getElementById("feedback").textContent =
        "Thank you! Your feedback has been submitted.";
    this.reset();
});
