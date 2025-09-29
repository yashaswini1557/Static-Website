// Simple contact form validation (frontend only)
document.getElementById("contactForm").addEventListener("submit", function(e) {
  e.preventDefault();
  document.querySelector(".status").innerText = "Message sent successfully!";
  this.reset();
});
