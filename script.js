(function () {
  'use strict';

  var menuToggle = document.querySelector('.menu-toggle');
  var nav = document.getElementById('primary-navigation');
  var navLinks = document.querySelectorAll('.nav-link');

  function setMenuOpen(isOpen) {
    if (!menuToggle || !nav) return;
    menuToggle.setAttribute('aria-expanded', String(isOpen));
    nav.classList.toggle('is-open', isOpen);
  }

  if (menuToggle && nav) {
    menuToggle.addEventListener('click', function () {
      var expanded = menuToggle.getAttribute('aria-expanded') === 'true';
      setMenuOpen(!expanded);
    });

    navLinks.forEach(function (link) {
      link.addEventListener('click', function () {
        setMenuOpen(false);
      });
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && nav.classList.contains('is-open')) {
        setMenuOpen(false);
        menuToggle.focus();
      }
    });
  }

  var form = document.getElementById('contact-form');
  var formStatus = document.getElementById('form-status');
  if (form && formStatus) {
    form.addEventListener('submit', function (event) {
      event.preventDefault();
      var name = (document.getElementById('contact-name').value || '').trim();
      var email = (document.getElementById('contact-email').value || '').trim();
      var message = (document.getElementById('contact-message').value || '').trim();

      if (!name || !email || !message) {
        formStatus.textContent = 'Please fill in your name, email, and message.';
        return;
      }

      var subject = encodeURIComponent('Portfolio inquiry from ' + name);
      var body = encodeURIComponent(message + '\n\nReply to: ' + email);
      window.location.href = 'mailto:saisrinuaddanki.dev@gmail.com?subject=' + subject + '&body=' + body;
      formStatus.textContent = 'Opening your email client to send the message to saisrinuaddanki.dev@gmail.com.';
    });
  }

  var resumeModal = document.getElementById('resume-modal');
  var openResumeBtn = document.getElementById('open-resume-modal');
  var closeModalBtns = document.querySelectorAll('[data-close-modal]');
  var printResumeBtn = document.getElementById('print-resume-btn');

  function openResumeModal() {
    if (!resumeModal) return;
    resumeModal.hidden = false;
    document.body.classList.add('modal-open');
    var closeBtn = resumeModal.querySelector('.modal-close');
    if (closeBtn) closeBtn.focus();
  }

  function closeResumeModal() {
    if (!resumeModal || resumeModal.hidden) return;
    resumeModal.hidden = true;
    document.body.classList.remove('modal-open');
    if (openResumeBtn) openResumeBtn.focus();
  }

  if (openResumeBtn && resumeModal) {
    openResumeBtn.addEventListener('click', openResumeModal);
    closeModalBtns.forEach(function (btn) {
      btn.addEventListener('click', closeResumeModal);
    });
    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && !resumeModal.hidden) {
        closeResumeModal();
      }
    });
  }

  if (printResumeBtn) {
    printResumeBtn.addEventListener('click', function () {
      window.print();
    });
  }

  var prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var revealElements = document.querySelectorAll('.reveal');

  if (!prefersReducedMotion && 'IntersectionObserver' in window && revealElements.length > 0) {
    var observer = new IntersectionObserver(
      function (entries, obs) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: '0px 0px -24px 0px'
      }
    );

    revealElements.forEach(function (el) {
      observer.observe(el);
    });
  } else {
    revealElements.forEach(function (el) {
      el.classList.add('is-visible');
    });
  }
})();
