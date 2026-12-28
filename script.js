(function () {
  'use strict';

  const WHATSAPP_NUMBER = '918248128329';
  const navbar = document.getElementById('navbar');
  const menuBtn = document.getElementById('menu-btn');
  const closeBtn = document.getElementById('close-btn');
  const navMenu = document.getElementById('nav-menu');
  const serviceSelect = document.getElementById('service');
  const budgetSelect = document.getElementById('budget');
  const messageInput = document.getElementById('message');
  const enquiryForm = document.getElementById('enquiry-form');
  const formError = document.getElementById('form-error');
  const formStatus = document.getElementById('form-status');
  const waFloat = document.getElementById('wa-float');
  const contactSection = document.getElementById('contact');

  /* Header scrolled state */
  function updateHeader() {
    if (!navbar) return;
    navbar.classList.toggle('scrolled', window.scrollY > 24);
  }
  updateHeader();
  window.addEventListener('scroll', updateHeader, { passive: true });

  /* Mobile menu controls */
  function openMenu() {
    navMenu.classList.add('open');
    menuBtn.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
    closeBtn.focus();
  }

  function closeMenu() {
    navMenu.classList.remove('open');
    menuBtn.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }

  if (menuBtn && closeBtn && navMenu) {
    menuBtn.addEventListener('click', openMenu);
    closeBtn.addEventListener('click', () => {
      closeMenu();
      menuBtn.focus();
    });
    navMenu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', closeMenu);
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && navMenu.classList.contains('open')) {
        closeMenu();
        menuBtn.focus();
      }
    });
  }

  /* Prefill service buttons */
  document.querySelectorAll('.enquire-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const svc = btn.getAttribute('data-service') || '';
      if (serviceSelect) serviceSelect.value = svc;
      if (contactSection) contactSection.scrollIntoView({ behavior: 'smooth' });
      setTimeout(() => {
        if (messageInput && !messageInput.value.trim()) {
          messageInput.value = `Hi, I'm interested in your ${svc} work and would like to work with you.`;
        }
        document.getElementById('name')?.focus({ preventScroll: true });
      }, 450);
    });
  });

  /* Prefill pricing tier buttons */
  document.querySelectorAll('.plan-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const plan = btn.getAttribute('data-plan') || '';
      if (serviceSelect && !serviceSelect.value) serviceSelect.value = 'Web Design';
      if (budgetSelect) budgetSelect.value = plan;
      if (contactSection) contactSection.scrollIntoView({ behavior: 'smooth' });
      setTimeout(() => {
        if (messageInput && !messageInput.value.trim()) {
          messageInput.value = `Hi, I'm interested in the ${plan} website package and would like to work with you.`;
        }
        document.getElementById('name')?.focus({ preventScroll: true });
      }, 450);
    });
  });

  /* Progressive scroll reveal — elements in view stay visible */
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!prefersReduced && 'IntersectionObserver' in window) {
    document.documentElement.classList.add('js-ready');
    const reveals = document.querySelectorAll('.reveal');
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -30px 0px' }
    );
    reveals.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.95) {
        el.classList.add('is-visible');
      } else {
        el.classList.add('will-reveal');
        io.observe(el);
      }
    });
  }

  /* Hide floating WhatsApp button while Contact section is on screen */
  if (waFloat && contactSection && 'IntersectionObserver' in window) {
    const floatObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          waFloat.classList.toggle('hidden', entry.isIntersecting);
        });
      },
      { threshold: 0.15 }
    );
    floatObserver.observe(contactSection);
  }

  /* Enquiry form validation & WhatsApp redirect */
  if (enquiryForm) {
    enquiryForm.addEventListener('submit', (e) => {
      e.preventDefault();
      formError.textContent = '';
      formStatus.textContent = '';

      const name = (document.getElementById('name')?.value || '').trim();
      const phone = (document.getElementById('phone')?.value || '').trim();
      const service = (serviceSelect?.value || '').trim();
      const budget = (budgetSelect?.value || '').trim();
      const message = (messageInput?.value || '').trim();

      if (!name) {
        formError.textContent = 'Please enter your name.';
        document.getElementById('name')?.focus();
        return;
      }
      if (!phone || phone.replace(/\D/g, '').length < 7) {
        formError.textContent = 'Please enter a valid phone or WhatsApp number.';
        document.getElementById('phone')?.focus();
        return;
      }
      if (!service) {
        formError.textContent = 'Please select a service.';
        serviceSelect?.focus();
        return;
      }
      if (!message) {
        formError.textContent = 'Please share brief project details.';
        messageInput?.focus();
        return;
      }

      const lines = [
        "Hi, I'm interested in your work and would like to work with you",
        '',
        `Name: ${name}`,
        `Phone: ${phone}`,
        `Service: ${service}`,
      ];
      if (budget) lines.push(`Package: ${budget}`);
      lines.push(`Details: ${message}`);

      const waUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join('\n'))}`;
      formStatus.textContent = 'Opening WhatsApp with your project brief...';
      window.open(waUrl, '_blank', 'noopener,noreferrer');
    });
  }
})();
