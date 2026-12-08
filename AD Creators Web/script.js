// Dynamic Typing Effect in Hero Section
const roles = [
  "Web Applications.",
  "Unity 3D Games.",
  "Python Scripts.",
  "Creative Software."
];

let roleIndex = 0;
let charIndex = 0;
let isDeleting = false;
const typingEl = document.getElementById("typing-text");

function typeLoop() {
  const current = roles[roleIndex];

  if (isDeleting) {
    typingEl.textContent = current.substring(0, charIndex - 1);
    charIndex--;
  } else {
    typingEl.textContent = current.substring(0, charIndex + 1);
    charIndex++;
  }

  let speed = isDeleting ? 45 : 85;

  if (!isDeleting && charIndex === current.length) {
    speed = 1600; // Pause at full word
    isDeleting = true;
  } else if (isDeleting && charIndex === 0) {
    isDeleting = false;
    roleIndex = (roleIndex + 1) % roles.length;
    speed = 350;
  }

  setTimeout(typeLoop, speed);
}

document.addEventListener("DOMContentLoaded", () => {
  typeLoop();
  document.getElementById("year").textContent = new Date().getFullYear();
});

// Mobile Navigation Toggle
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("active");
});

// Close mobile menu when a link is clicked
document.querySelectorAll(".nav-links a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("active");
  });
});
const toggleContactNote = document.getElementById("toggleContactNote");
const contactNote = document.getElementById("contactNote");

if (toggleContactNote && contactNote) {
  toggleContactNote.addEventListener("click", () => {
    const isHidden = contactNote.style.display === "none";
    contactNote.style.display = isHidden ? "block" : "none";
  });
}