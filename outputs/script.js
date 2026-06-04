const header = document.querySelector(".site-header");
const menuButton = document.querySelector(".menu-button");
const navLinks = document.querySelectorAll(".nav-links a");
const form = document.querySelector(".contact-form");
const formNote = document.querySelector(".form-note");
const whatsappNumber = "917259197510";

menuButton.addEventListener("click", () => {
  const isOpen = header.classList.toggle("menu-open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
});

navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    header.classList.remove("menu-open");
    menuButton.setAttribute("aria-expanded", "false");
  });
});

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const formData = new FormData(form);
  const message = [
    "Hello SLH Creations, I want to place an order.",
    "",
    `Name: ${formData.get("name")}`,
    `Contact: ${formData.get("contact")}`,
    `Service Needed: ${formData.get("service")}`,
    `Project Details: ${formData.get("details") || "Not provided"}`
  ].join("\n");

  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
  formNote.textContent = "Opening WhatsApp with your request...";
  window.open(whatsappUrl, "_blank");
  form.reset();
});
