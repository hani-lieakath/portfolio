// Hani's portfolio interactions — written with beginner-friendly vanilla JavaScript.

document.addEventListener("DOMContentLoaded", function () {
  const menuToggle = document.getElementById("menu-toggle");
  const navLinks = document.getElementById("nav-links");
  const navItems = document.querySelectorAll(".nav-link");
  const themeToggle = document.getElementById("theme-toggle");
  const backToTop = document.getElementById("back-to-top");
  const typedText = document.getElementById("typed-text");

  // Mobile navigation: open/close the menu and close it after a link is selected.
  menuToggle.addEventListener("click", function () {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isOpen));
    navLinks.classList.toggle("open", !isOpen);
  });

  navItems.forEach(function (link) {
    link.addEventListener("click", function () {
      navLinks.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });

  // Theme toggle. The preference is saved in the browser for the next visit.
  const savedTheme = localStorage.getItem("hani-portfolio-theme");
  if (savedTheme === "light") {
    document.body.classList.add("light-theme");
    themeToggle.textContent = "☾";
  }

  themeToggle.addEventListener("click", function () {
    document.body.classList.toggle("light-theme");
    const isLight = document.body.classList.contains("light-theme");
    themeToggle.textContent = isLight ? "☾" : "☼";
    localStorage.setItem("hani-portfolio-theme", isLight ? "light" : "dark");
  });

  // Typing animation for the short list of current interests.
  const phrases = ["web development", "Python programming", "problem-solving", "creative projects"];
  let phraseIndex = 0;
  let letterIndex = 0;
  let deleting = false;

  function typeNextLetter() {
    const currentPhrase = phrases[phraseIndex];
    typedText.textContent = currentPhrase.substring(0, letterIndex);

    if (!deleting && letterIndex < currentPhrase.length) {
      letterIndex++;
      setTimeout(typeNextLetter, 85);
    } else if (deleting && letterIndex > 0) {
      letterIndex--;
      setTimeout(typeNextLetter, 45);
    } else {
      deleting = !deleting;
      if (!deleting) phraseIndex = (phraseIndex + 1) % phrases.length;
      setTimeout(typeNextLetter, 750);
    }
  }
  if (typedText) typeNextLetter();

  // Reveal content as it enters the screen.
  const revealItems = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(function (entries, observer) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealItems.forEach(function (item) { revealObserver.observe(item); });
  } else {
    revealItems.forEach(function (item) { item.classList.add("visible"); });
  }

  // Highlight the navigation link for the section currently in view.
  const sections = document.querySelectorAll("main section[id]");
  const sectionObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        navItems.forEach(function (link) {
          link.classList.toggle("active", link.getAttribute("href") === "#" + entry.target.id);
        });
      }
    });
  }, { rootMargin: "-35% 0px -55% 0px" });
  sections.forEach(function (section) { sectionObserver.observe(section); });

  // Back-to-top button appears after scrolling down.
  window.addEventListener("scroll", function () {
    backToTop.classList.toggle("visible", window.scrollY > 500);
  });
  backToTop.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  // Certificate preview modal: shows the details entered in each certificate card.
  const modal = document.getElementById("certificate-modal");
  const modalTitle = document.getElementById("modal-title");
  const modalOrg = document.getElementById("modal-org");
  const modalDate = document.getElementById("modal-date");

  document.querySelectorAll(".certificate-preview").forEach(function (button) {
    button.addEventListener("click", function () {
      modalTitle.textContent = button.dataset.title;
      modalOrg.textContent = "Issuing organization: " + button.dataset.org;
      modalDate.textContent = "Completion date: " + button.dataset.date;
      modal.hidden = false;
    });
  });

  function closeModal() { modal.hidden = true; }
  modal.querySelectorAll("[data-close-modal]").forEach(function (element) {
    element.addEventListener("click", closeModal);
  });
  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && !modal.hidden) closeModal();
  });

  // Contact form validation. No server is connected, so this does not send a message.
  const contactForm = document.getElementById("contact-form");
  const feedback = document.getElementById("form-feedback");

  contactForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const name = document.getElementById("contact-name").value.trim();
    const email = document.getElementById("contact-email").value.trim();
    const subject = document.getElementById("contact-subject").value.trim();
    const message = document.getElementById("contact-message").value.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!name || !email || !subject || !message) {
      showFeedback("Please complete all fields before continuing.", "error");
    } else if (!emailPattern.test(email)) {
      showFeedback("Please enter a valid email address.", "error");
    } else {
      showFeedback("Looks good! This demo does not send messages. Connect a backend or form service to receive submissions.", "success");
    }
  });

  function showFeedback(message, status) {
    feedback.textContent = message;
    feedback.className = "form-feedback " + status;
  }

  // Display the current year in the footer.
  document.getElementById("year").textContent = new Date().getFullYear();

  // Resume button: replace assets/resume.pdf with your own file to enable the download.
  const resumeLink = document.getElementById("resume-link");
  resumeLink.addEventListener("click", function (event) {
    if (resumeLink.getAttribute("href") === "assets/resume.pdf") {
      event.preventDefault();
      alert("Add your resume PDF at assets/resume.pdf, or update this button's link in index.html.");
    }
  });
});
