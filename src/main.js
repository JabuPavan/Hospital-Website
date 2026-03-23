import './styles/global.css';
import './styles/components.css';
import './styles/animations.css';
import './styles/home.css';
import './styles/pages.css';

document.addEventListener('DOMContentLoaded', () => {
  // Mobile Menu Toggle
  const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
  const navLinks = document.querySelector('.nav-links');
  if (mobileMenuBtn && navLinks) {
    mobileMenuBtn.addEventListener('click', () => {
      navLinks.classList.toggle('show');
    });
  }

  // Sticky Navbar Blur
  const navbar = document.querySelector('.navbar');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });

  // Scroll Animations Observer
  const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.15
  };

  const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        // Stop observing once animated
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  const animatedElements = document.querySelectorAll('.fade-up, .fade-in, .slide-in-right');
  animatedElements.forEach(el => observer.observe(el));

  // Animated Counters
  const counterElements = document.querySelectorAll('.stat-num');
  const counterObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const target = entry.target;
        const total = parseInt(target.getAttribute('data-target'), 10);
        let current = 0;
        const increment = Math.ceil(total / 50); // Speed of animation varies based on this division
        const timer = setInterval(() => {
          current += increment;
          if (current >= total) {
            target.textContent = total + (target.getAttribute('data-suffix') || '');
            clearInterval(timer);
          } else {
            target.textContent = current + (target.getAttribute('data-suffix') || '');
          }
        }, 30);
        observer.unobserve(target);
      }
    });
  }, observerOptions);

  counterElements.forEach(el => counterObserver.observe(el));
});
