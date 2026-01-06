// Mobile menu toggle
const menuBtn = document.getElementById("menuBtn");
const nav = document.querySelector(".nav");

menuBtn.onclick = () => {
  nav.style.display = nav.style.display === "block" ? "none" : "block";
};

// Smooth scroll
function scrollToSection(id){
  document.getElementById(id).scrollIntoView({ behavior: "smooth" });
}

// Open project link
function openProject(url){
  window.open(url, "_blank");
}


// Download resume function
function downloadResume() {
  const link = document.createElement('a');
  link.href = 'Black and White Simple Minimalist Real Estate Resume.pdf';
  link.download = 'Resume.pdf';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

// Simple contact form validation
const contactForm = document.getElementById("contactForm");
if (contactForm) {
  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();
    alert("Message submitted successfully. Thank you!");
    e.target.reset();
  });
}
