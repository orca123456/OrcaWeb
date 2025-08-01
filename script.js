// Mobile menu toggle
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');
navToggle.addEventListener('click', () => {
    navLinks.classList.toggle('open');
});

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const targetId = this.getAttribute('href').slice(1);
        const target = document.getElementById(targetId);
        if (target) {
            e.preventDefault();
            target.scrollIntoView({ behavior: 'smooth' });
            navLinks.classList.remove('open');
        }
    });
});

// Form validation and feedback
const contactForm = document.getElementById('contactForm');
const formMsg = document.getElementById('formMsg');
contactForm.addEventListener('submit', function(e) {
    e.preventDefault();
    // Simple validation
    let name = contactForm.name.value.trim();
    let email = contactForm.email.value.trim();
    let message = contactForm.message.value.trim();

    if (!name || !email || !message) {
        formMsg.textContent = "Please fill in all fields.";
        formMsg.style.color = "#ff4f81";
        return;
    }
    // Email pattern check
    if (!/^\S+@\S+\.\S+$/.test(email)) {
        formMsg.textContent = "Please enter a valid email.";
        formMsg.style.color = "#ff4f81";
        return;
    }
    formMsg.textContent = "Message sent! Thank you.";
    formMsg.style.color = "#1E90FF";
    contactForm.reset();
    setTimeout(() => { formMsg.textContent = ""; }, 3500);
});