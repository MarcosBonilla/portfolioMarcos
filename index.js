// script.js

// Menú hamburguesa
document.addEventListener("DOMContentLoaded", function () {
    const hamburger = document.querySelector(".hamburger");
    const navLinks = document.querySelector(".nav-links");
    const links = document.querySelectorAll(".nav-links a");
  
    hamburger.addEventListener("click", () => {
      navLinks.classList.toggle("active");
      hamburger.classList.toggle("toggle");
    });
  
    links.forEach(link => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("active");
        hamburger.classList.remove("toggle");
      });
    });
  });
  
  // Flip cards para móviles
  document.addEventListener("DOMContentLoaded", function () {
    const isMobile = window.innerWidth <= 768;
    if (isMobile) {
      const cards = document.querySelectorAll(".card");
      cards.forEach(card => {
        card.addEventListener("click", function () {
          card.classList.toggle("flipped");
        });
      });
    }
  });
  
  // Animación entrada de tarjetas
  document.addEventListener("DOMContentLoaded", function () {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("show");
        }
      });
    });
  
    const hiddenElements = document.querySelectorAll(".hidden");
    hiddenElements.forEach(el => observer.observe(el));
  });
  
  // Scroll suave con compensación por header fijo
  document.addEventListener("DOMContentLoaded", function () {
    const headerOffset = 80; // Ajusta según la altura de tu header
  
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener("click", function (e) {
        const targetId = this.getAttribute("href");
        const targetElement = document.querySelector(targetId);
  
        if (targetElement) {
          e.preventDefault();
          const offsetTop = targetElement.offsetTop - headerOffset;
  
          window.scrollTo({
            top: offsetTop,
            behavior: "smooth"
          });
        }
      });
    });
  });
  
  // Resaltado dinámico del ítem activo en el menú según scroll
  document.addEventListener("DOMContentLoaded", function () {
    const sections = document.querySelectorAll("section");
    const navLinks = document.querySelectorAll(".nav-links a");
    const headerOffset = 80;
  
    window.addEventListener("scroll", () => {
      let current = "";
  
      sections.forEach(section => {
        const sectionTop = section.offsetTop - headerOffset;
        if (window.scrollY >= sectionTop) {
          current = section.getAttribute("id");
        }
      });
  
      navLinks.forEach(link => {
        link.classList.remove("active");
        if (link.getAttribute("href") === `#${current}`) {
          link.classList.add("active");
        }
      });
    });
  });
  
  document.addEventListener("DOMContentLoaded", function () {
    const menuToggle = document.querySelector(".menu-toggle");
    const menuItems = document.querySelector(".menu-items");

    menuToggle.addEventListener("click", () => {
      menuItems.classList.toggle("show"); // Alterna la clase 'show' para mostrar/ocultar el menú
    });
  });
