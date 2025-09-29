// Mobile menu toggle
document.addEventListener("DOMContentLoaded", () => {
  const menuToggle = document.querySelector(".menu-toggle");
  const navLinks = document.querySelector(".nav-links");

  menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("show");
  });

  // Contact form validation
  const form = document.getElementById("contactForm");
  const formMessage = document.getElementById("formMessage");

  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();

      const name = document.getElementById("name").value.trim();
      const email = document.getElementById("email").value.trim();
      const phone = document.getElementById("phone").value.trim();
      const message = document.getElementById("message").value.trim();

      if (name.length < 2) {
        showMessage("Please enter your full name.", "error");
        return;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        showMessage("Please enter a valid email.", "error");
        return;
      }
      if (!/^[0-9]{10,15}$/.test(phone)) {
        showMessage("Please enter a valid phone number (10–15 digits).", "error");
        return;
      }
      if (message.length < 5) {
        showMessage("Message must be at least 5 characters long.", "error");
        return;
      }

      showMessage("✅ Thank you! Your message has been sent.", "success");
      form.reset();
    });

    function showMessage(msg, type) {
      formMessage.textContent = msg;
      formMessage.className = type;
    }
  }
});