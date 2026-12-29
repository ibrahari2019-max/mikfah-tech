/**
 * CLON Technology — Main Interactive Script
 * Pure Vanilla JavaScript with smooth Framer-style IntersectionObserver choreography.
 */
(function () {
  'use strict';

  var core = window.ClonCore;
  var projects = window.CLON_PROJECTS || [];

  /* --------------------------------------------------------------------------
     1. Sticky Header Scroll State
     -------------------------------------------------------------------------- */
  function initHeaderScroll() {
    var header = document.querySelector('.site-header');
    if (!header) return;

    function updateScrollState() {
      header.classList.toggle('is-scrolled', window.scrollY > 12);
    }

    updateScrollState();
    window.addEventListener('scroll', updateScrollState, { passive: true });
  }

  /* --------------------------------------------------------------------------
     2. Mobile Navigation Drawer
     -------------------------------------------------------------------------- */
  function initMobileMenu() {
    var toggle = document.getElementById('mobileMenuToggle');
    var drawer = document.getElementById('mobileNavDrawer');
    if (!toggle || !drawer) return;

    var icon = toggle.querySelector('i');

    function setOpen(open) {
      drawer.classList.toggle('is-open', open);
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Close navigation menu' : 'Open navigation menu');
      document.body.style.overflow = open ? 'hidden' : '';
      if (icon) {
        icon.className = open ? 'bi bi-x-lg' : 'bi bi-list';
      }
    }

    toggle.addEventListener('click', function () {
      setOpen(!drawer.classList.contains('is-open'));
    });

    drawer.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        setOpen(false);
      });
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && drawer.classList.contains('is-open')) {
        setOpen(false);
        toggle.focus();
      }
    });

    window.addEventListener('resize', function () {
      if (window.innerWidth >= 992 && drawer.classList.contains('is-open')) {
        setOpen(false);
      }
    });
  }

  /* --------------------------------------------------------------------------
     3. Framer-Style Staggered Scroll Reveals (IntersectionObserver)
     -------------------------------------------------------------------------- */
  function initScrollReveal() {
    var elements = document.querySelectorAll('.reveal, .reveal-scale');
    if (!elements.length) return;

    var prefersReduced = window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced || !('IntersectionObserver' in window)) {
      elements.forEach(function (el) {
        el.classList.add('is-visible');
      });
      return;
    }

    // Apply optional staggered delays from data-delay attribute
    elements.forEach(function (el) {
      var delay = el.getAttribute('data-delay');
      if (delay) {
        el.style.setProperty('--reveal-delay', delay + 'ms');
      }
    });

    var observer = new IntersectionObserver(function (entries, obs) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.1,
      rootMargin: '0px 0px -36px 0px'
    });

    elements.forEach(function (el) {
      observer.observe(el);
    });
  }

  /* --------------------------------------------------------------------------
     4. Project Category Filters (projects.html)
     -------------------------------------------------------------------------- */
  function initProjectFilters() {
    var filterBar = document.querySelector('.filter-bar');
    var projectItems = document.querySelectorAll('.showcase-item[data-category]');
    var countEl = document.getElementById('projectCountText');
    if (!filterBar || !projectItems.length) return;

    var buttons = filterBar.querySelectorAll('.filter-btn');

    function applyFilter(category) {
      var visibleCount = 0;

      projectItems.forEach(function (item) {
        var itemCategory = item.getAttribute('data-category');
        var matches = category === 'all' || itemCategory === category;
        item.classList.toggle('is-hidden', !matches);
        if (matches) {
          visibleCount += 1;
          item.classList.add('is-visible');
        }
      });

      buttons.forEach(function (btn) {
        var isActive = btn.getAttribute('data-filter') === category;
        btn.classList.toggle('active', isActive);
        btn.setAttribute('aria-pressed', String(isActive));
      });

      if (countEl) {
        countEl.textContent = visibleCount === 1
          ? 'Showing 1 project'
          : 'Showing ' + visibleCount + ' projects';
      }
    }

    buttons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        applyFilter(btn.getAttribute('data-filter') || 'all');
      });
    });

    applyFilter('all');
  }

  /* --------------------------------------------------------------------------
     5. Project Detail Modal (index.html & projects.html)
     -------------------------------------------------------------------------- */
  function initProjectModal() {
    var triggers = document.querySelectorAll('[data-project-id]');
    var backdrop = document.getElementById('projectModalBackdrop');
    if (!triggers.length || !backdrop) return;

    var closeBtn = document.getElementById('projectModalClose');
    var titleEl = document.getElementById('modalProjectTitle');
    var metaEl = document.getElementById('modalProjectMeta');
    var imgEl = document.getElementById('modalProjectImage');
    var noteEl = document.getElementById('modalProjectNote');
    var overviewEl = document.getElementById('modalProjectOverview');
    var problemEl = document.getElementById('modalProjectProblem');
    var solutionEl = document.getElementById('modalProjectSolution');
    var featuresEl = document.getElementById('modalProjectFeatures');
    var techEl = document.getElementById('modalProjectTech');

    var lastFocused = null;

    function findProject(id) {
      for (var i = 0; i < projects.length; i += 1) {
        if (projects[i].id === id) return projects[i];
      }
      return null;
    }

    function openModal(projectId, triggerEl) {
      var project = findProject(projectId);
      if (!project) return;

      lastFocused = triggerEl || document.activeElement;

      if (titleEl) titleEl.textContent = project.title;
      if (metaEl) {
        metaEl.innerHTML = '';
        var clsSpan = document.createElement('span');
        clsSpan.className = 'meta-category';
        clsSpan.textContent = project.classification;
        var sep = document.createElement('span');
        sep.className = 'sep';
        sep.setAttribute('aria-hidden', 'true');
        sep.textContent = '·';
        var ctxSpan = document.createElement('span');
        ctxSpan.textContent = project.contextLine;
        metaEl.appendChild(clsSpan);
        metaEl.appendChild(sep);
        metaEl.appendChild(ctxSpan);
      }

      if (imgEl) {
        imgEl.src = project.image;
        imgEl.alt = project.imageAlt;
      }
      if (noteEl) noteEl.textContent = project.imageNote;
      if (overviewEl) overviewEl.textContent = project.overview;
      if (problemEl) problemEl.textContent = project.problem;
      if (solutionEl) solutionEl.textContent = project.solution;

      if (featuresEl) {
        featuresEl.innerHTML = '';
        project.features.forEach(function (feature) {
          var li = document.createElement('li');
          var icon = document.createElement('i');
          icon.className = 'bi bi-check2';
          icon.setAttribute('aria-hidden', 'true');
          var text = document.createElement('span');
          text.textContent = feature;
          li.appendChild(icon);
          li.appendChild(text);
          featuresEl.appendChild(li);
        });
      }

      if (techEl) {
        techEl.textContent = project.technologies.join(' · ');
      }

      backdrop.classList.add('is-open');
      backdrop.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';

      if (closeBtn) closeBtn.focus();
    }

    function closeModal() {
      backdrop.classList.remove('is-open');
      backdrop.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
      if (lastFocused && typeof lastFocused.focus === 'function') {
        lastFocused.focus();
      }
    }

    triggers.forEach(function (trigger) {
      trigger.addEventListener('click', function () {
        openModal(trigger.getAttribute('data-project-id'), trigger);
      });
    });

    if (closeBtn) closeBtn.addEventListener('click', closeModal);

    backdrop.addEventListener('click', function (event) {
      if (event.target === backdrop) closeModal();
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && backdrop.classList.contains('is-open')) {
        closeModal();
      }
    });
  }

  /* --------------------------------------------------------------------------
     6. Contact Form Validation & Direct Dispatch (contact.html)
     -------------------------------------------------------------------------- */
  function initContactForm() {
    var form = document.getElementById('clonContactForm');
    if (!form || !core) return;

    var resultBox = document.getElementById('enquiryPreparedBox');
    var mailtoLink = document.getElementById('preparedMailtoLink');
    var whatsappLink = document.getElementById('preparedWhatsAppLink');
    var summaryEl = document.getElementById('preparedSummaryText');
    var resetBtn = document.getElementById('resetEnquiryBtn');

    var fieldIds = ['fullName', 'email', 'phone', 'organisation', 'service', 'description'];

    function readValues() {
      return {
        fullName: (document.getElementById('fullName') || {}).value || '',
        email: (document.getElementById('email') || {}).value || '',
        phone: (document.getElementById('phone') || {}).value || '',
        organisation: (document.getElementById('organisation') || {}).value || '',
        service: (document.getElementById('service') || {}).value || '',
        description: (document.getElementById('description') || {}).value || ''
      };
    }

    function clearErrors() {
      fieldIds.forEach(function (id) {
        var field = document.getElementById(id);
        var errorEl = document.getElementById(id + 'Error');
        if (field) {
          field.classList.remove('is-invalid');
          field.removeAttribute('aria-invalid');
        }
        if (errorEl) errorEl.textContent = '';
      });
    }

    function showErrors(errors) {
      var firstInvalid = null;
      Object.keys(errors).forEach(function (id) {
        var field = document.getElementById(id);
        var errorEl = document.getElementById(id + 'Error');
        if (field) {
          field.classList.add('is-invalid');
          field.setAttribute('aria-invalid', 'true');
          if (!firstInvalid) firstInvalid = field;
        }
        if (errorEl) errorEl.textContent = errors[id];
      });
      if (firstInvalid) firstInvalid.focus();
    }

    form.addEventListener('submit', function (event) {
      event.preventDefault();
      clearErrors();

      var values = readValues();
      var validation = core.validateEnquiryForm(values);

      if (!validation.valid) {
        if (resultBox) resultBox.hidden = true;
        showErrors(validation.errors);
        return;
      }

      if (mailtoLink) mailtoLink.href = core.buildMailtoLink(values);
      if (whatsappLink) whatsappLink.href = core.buildWhatsAppLink(values);
      if (summaryEl) {
        summaryEl.textContent = 'Enquiry prepared for ' + values.service.trim() +
          ' from ' + values.fullName.trim() + '. Choose Email or WhatsApp below to send your message directly — nothing is stored on a server.';
      }
      if (resultBox) {
        resultBox.hidden = false;
        resultBox.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
    });

    fieldIds.forEach(function (id) {
      var field = document.getElementById(id);
      if (!field) return;
      field.addEventListener('input', function () {
        if (field.classList.contains('is-invalid')) {
          field.classList.remove('is-invalid');
          field.removeAttribute('aria-invalid');
          var errorEl = document.getElementById(id + 'Error');
          if (errorEl) errorEl.textContent = '';
        }
      });
    });

    if (resetBtn) {
      resetBtn.addEventListener('click', function () {
        form.reset();
        clearErrors();
        if (resultBox) resultBox.hidden = true;
        var firstField = document.getElementById('fullName');
        if (firstField) firstField.focus();
      });
    }
  }

  /* --------------------------------------------------------------------------
     7. Graceful Image Fallbacks
     -------------------------------------------------------------------------- */
  function initImageFallbacks() {
    document.querySelectorAll('img[data-fallback-title]').forEach(function (img) {
      img.addEventListener('error', function () {
        if (img.dataset.fallbackApplied) return;
        img.dataset.fallbackApplied = 'true';
        var parent = img.parentElement;
        if (!parent) return;

        var box = document.createElement('div');
        box.className = 'img-fallback';
        var label = document.createElement('strong');
        label.textContent = img.getAttribute('data-fallback-title') || 'MIKFAH TECH Project Preview';
        box.appendChild(label);

        img.style.display = 'none';
        parent.appendChild(box);
      });
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    initHeaderScroll();
    initMobileMenu();
    initScrollReveal();
    initProjectFilters();
    initProjectModal();
    initContactForm();
    initImageFallbacks();
  });
}());
