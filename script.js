// =========================================
// 1. Mobile Menu (Open / Close)
// =========================================
const menuBtn = document.getElementById("menu-btn");
const closeBtn = document.getElementById("close-btn");
const navMenu = document.getElementById("nav-menu");

function toggleMenu(isOpen) {
  navMenu.classList.toggle("open", isOpen);
  menuBtn.setAttribute("aria-expanded", String(isOpen));
}

menuBtn.addEventListener("click", () => toggleMenu(true));
closeBtn.addEventListener("click", () => toggleMenu(false));

navMenu.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => toggleMenu(false));
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && navMenu.classList.contains("open")) {
    toggleMenu(false);
  }
});

// =========================================
// 2. Service "Enquire" Buttons -> Prefill Form
// =========================================
const serviceSelect = document.getElementById("service");
const nameInput = document.getElementById("name");
const contactSection = document.getElementById("contact");

document.querySelectorAll(".enquire-btn").forEach((button) => {
  button.addEventListener("click", () => {
    serviceSelect.value = button.dataset.service;
    contactSection.scrollIntoView({ behavior: "smooth" });
    nameInput.focus({ preventScroll: true });
  });
});

// =========================================
// 3. Enquiry Form Validation & WhatsApp Open
// =========================================
const form = document.getElementById("enquiry-form");
const formError = document.getElementById("form-error");
const formStatus = document.getElementById("form-status");

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const name = document.getElementById("name").value.trim();
  const phone = document.getElementById("phone").value.trim();
  const service = serviceSelect.value.trim();
  const budget = document.getElementById("budget").value.trim();
  const message = document.getElementById("message").value.trim();
  const phoneDigits = phone.replace(/\D/g, "");

  if (name.length < 2) {
    formError.textContent = "Please enter your name.";
    return;
  }
  if (phoneDigits.length < 7) {
    formError.textContent = "Please enter a valid phone or WhatsApp number.";
    return;
  }
  if (!service) {
    formError.textContent = "Please select a service.";
    return;
  }
  if (message.length < 5) {
    formError.textContent = "Please write a short message about your project.";
    return;
  }

  formError.textContent = "";

  const textLines = [
    "Hi JOJO Digital, I would like to enquire about a project.",
    `Name: ${name}`,
    `Phone: ${phone}`,
    `Service: ${service}`,
  ];
  if (budget) {
    textLines.push(`Budget: ${budget}`);
  }
  textLines.push(`Message: ${message}`);

  const whatsappUrl = "https://wa.me/918248128329?text=" + encodeURIComponent(textLines.join("\n"));
  formStatus.innerHTML = `Opening WhatsApp… <a href="${whatsappUrl}" target="_blank" rel="noopener noreferrer">Click here if it did not open</a>.`;
  window.open(whatsappUrl, "_blank", "noopener,noreferrer");
});

// =========================================
// 4. Hide Floating WhatsApp Over Contact Form
// =========================================
const waFloat = document.getElementById("wa-float");

if ("IntersectionObserver" in window) {
  const formWatcher = new IntersectionObserver((entries) => {
    waFloat.classList.toggle("hide", entries[0].isIntersecting);
  }, { threshold: 0.1 });

  formWatcher.observe(form);
}

// =========================================
// 5. Light Fade-In on Scroll
// =========================================
const fadeItems = document.querySelectorAll(".fade-in");

if ("IntersectionObserver" in window) {
  const fadeWatcher = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("show");
        fadeWatcher.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  fadeItems.forEach((item) => fadeWatcher.observe(item));
} else {
  fadeItems.forEach((item) => item.classList.add("show"));
}
