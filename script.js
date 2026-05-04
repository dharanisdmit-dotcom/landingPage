/* ===========================
   NexusAI Landing Page — Script
   =========================== */

document.addEventListener('DOMContentLoaded', () => {

  /* --- Sticky Header on Scroll --- */
  const header = document.getElementById('header');
  window.addEventListener('scroll', () => {
    header.classList.toggle('scrolled', window.scrollY > 50);
  });

  /* --- Mobile Hamburger Toggle --- */
  const hamburger = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobile-menu');

  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    mobileMenu.classList.toggle('active');
    document.body.style.overflow = mobileMenu.classList.contains('active') ? 'hidden' : '';
  });

  // Close mobile menu when a link is clicked
  mobileMenu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('active');
      mobileMenu.classList.remove('active');
      document.body.style.overflow = '';
    });
  });

  /* --- Scroll Reveal Animation --- */
  const revealElements = document.querySelectorAll('.reveal');
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  revealElements.forEach(el => revealObserver.observe(el));

  /* --- Button Actions --- */
  const comingSoon = (e) => {
    e.preventDefault();
    alert("This feature is coming soon!");
  };

  document.getElementById('btn-login')?.addEventListener('click', comingSoon);
  document.getElementById('btn-signup')?.addEventListener('click', comingSoon);
  document.getElementById('mobile-cta')?.addEventListener('click', comingSoon);
  document.getElementById('hero-cta-primary')?.addEventListener('click', comingSoon);
});
