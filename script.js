/**
 * STARTUP IDEA VALIDATOR AI — script.js
 * jQuery + vanilla JS: form validation, scroll animations,
 * FAQ accordion, back-to-top, AI processing simulation
 */

$(function () {

  /* ============================================================
     SCROLL ANIMATIONS — IntersectionObserver
     ============================================================ */
  const observerOpts = { threshold: 0.12, rootMargin: '0px 0px -40px 0px' };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, observerOpts);

  document.querySelectorAll('.fade-up, .fade-in, .stagger').forEach(el => observer.observe(el));


  /* ============================================================
     BACK TO TOP
     ============================================================ */
  const $btt = $('#back-to-top');

  $(window).on('scroll', function () {
    if ($(this).scrollTop() > 400) {
      $btt.addClass('visible');
    } else {
      $btt.removeClass('visible');
    }
  });

  $btt.on('click', function () {
    $('html, body').animate({ scrollTop: 0 }, 500, 'swing');
  });


  /* ============================================================
     SMOOTH SCROLL for anchor links
     ============================================================ */
  $(document).on('click', 'a[href^="#"]', function (e) {
    const target = $(this).attr('href');
    if (target.length > 1 && $(target).length) {
      e.preventDefault();
      $('html, body').animate({ scrollTop: $(target).offset().top - 80 }, 600);
    }
  });


  /* ============================================================
     NAVBAR scroll effect
     ============================================================ */
  $(window).on('scroll', function () {
    if ($(this).scrollTop() > 50) {
      $('.navbar-custom').css('padding', '8px 0');
    } else {
      $('.navbar-custom').css('padding', '14px 0');
    }
  });


  /* ============================================================
     FAQ ACCORDION
     ============================================================ */
  $(document).on('click', '.faq-question', function () {
    const $item = $(this).closest('.faq-item');
    const isOpen = $item.hasClass('open');

    // close all
    $('.faq-item').removeClass('open').find('.faq-answer').slideUp(220);

    if (!isOpen) {
      $item.addClass('open').find('.faq-answer').slideDown(220);
    }
  });


  /* ============================================================
     COUNTER ANIMATION
     ============================================================ */
  function animateCounter($el) {
    const target = parseInt($el.data('target'), 10);
    const suffix = $el.data('suffix') || '';
    let current = 0;
    const increment = Math.ceil(target / 60);

    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        current = target;
        clearInterval(timer);
      }
      $el.text(current + suffix);
    }, 24);
  }

  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter($(entry.target));
        counterObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  document.querySelectorAll('[data-target]').forEach(el => counterObserver.observe(el));


  /* ============================================================
     IDEA SUBMISSION FORM VALIDATION (submit-idea.html)
     ============================================================ */
  $('#idea-form').on('submit', function (e) {
    e.preventDefault();
    let valid = true;

    // Reset errors
    $('.form-error').hide().text('');

    // Startup Name
    const name = $('#startup-name').val().trim();
    if (name.length < 2) {
      showError('#startup-name', 'Please enter a startup name (at least 2 characters).');
      valid = false;
    }

    // Idea Description
    const desc = $('#idea-description').val().trim();
    if (desc.length < 50) {
      showError('#idea-description', 'Please describe your idea in at least 50 characters.');
      valid = false;
    }

    // Industry
    if (!$('#industry').val()) {
      showError('#industry', 'Please select an industry/category.');
      valid = false;
    }

    // Target Audience
    const audience = $('#target-audience').val().trim();
    if (audience.length < 5) {
      showError('#target-audience', 'Please describe your target audience.');
      valid = false;
    }

    // Budget
    if (!$('#budget').val()) {
      showError('#budget', 'Please select your estimated budget.');
      valid = false;
    }

    if (valid) {
      // Store form data in sessionStorage
      const formData = {
        name: name,
        description: desc,
        industry: $('#industry').find(':selected').text(),
        audience: audience,
        budget: $('#budget').find(':selected').text(),
        timestamp: new Date().toISOString()
      };
      sessionStorage.setItem('ideaData', JSON.stringify(formData));

      // Redirect to dashboard
      window.location.href = 'dashboard.html';
    }
  });

  // Real-time validation feedback
  $('#idea-form input, #idea-form textarea, #idea-form select').on('input change', function () {
    const id = '#' + $(this).attr('id');
    $(id).css('border-color', '');
    $(id).next('.form-error').hide();
  });


  /* ============================================================
     CONTACT FORM VALIDATION (contact.html)
     ============================================================ */
  $('#contact-form').on('submit', function (e) {
    e.preventDefault();
    let valid = true;

    $('.form-error').hide();

    const fname = $('#contact-name').val().trim();
    if (fname.length < 2) {
      showError('#contact-name', 'Please enter your full name.');
      valid = false;
    }

    const email = $('#contact-email').val().trim();
    if (!isValidEmail(email)) {
      showError('#contact-email', 'Please enter a valid email address.');
      valid = false;
    }

    const subject = $('#contact-subject').val().trim();
    if (subject.length < 3) {
      showError('#contact-subject', 'Please enter a subject.');
      valid = false;
    }

    const message = $('#contact-message').val().trim();
    if (message.length < 20) {
      showError('#contact-message', 'Please enter a message (at least 20 characters).');
      valid = false;
    }

    if (valid) {
      showSuccessToast('Message sent! We\'ll get back to you within 24 hours.');
      $('#contact-form')[0].reset();
    }
  });


  /* ============================================================
     DASHBOARD — AI Analysis Simulation (dashboard.html)
     ============================================================ */
  if ($('#loading-overlay').length) {
    runAISimulation();
  }

  function runAISimulation() {
    const steps = [
      'Parsing idea structure…',
      'Scanning market databases…',
      'Identifying competitors…',
      'Running SWOT analysis…',
      'Calculating risk vectors…',
      'Generating growth model…',
      'Compiling AI suggestions…',
      'Finalising report…'
    ];

    let stepIndex = 0;
    let progress = 0;

    const $fill     = $('#loader-progress-fill');
    const $stepText = $('#loader-step');
    const $overlay  = $('#loading-overlay');

    const stepInterval = setInterval(() => {
      if (stepIndex < steps.length) {
        $stepText.fadeOut(100, function () {
          $(this).text(steps[stepIndex]).fadeIn(100);
        });
        progress = Math.round((stepIndex + 1) / steps.length * 100);
        $fill.css('width', progress + '%');
        stepIndex++;
      } else {
        clearInterval(stepInterval);
        setTimeout(() => {
          $overlay.fadeOut(600, () => {
            $overlay.remove();
            populateDashboard();
          });
        }, 500);
      }
    }, 520);
  }

  function populateDashboard() {
    // Retrieve stored data or use defaults
    let data;
    try {
      data = JSON.parse(sessionStorage.getItem('ideaData')) || getDefaultData();
    } catch (e) {
      data = getDefaultData();
    }

    // Populate idea name
    $('#idea-title').text(data.name || 'Your Startup Idea');
    $('#idea-industry').text(data.industry || 'Technology');
    $('#idea-audience').text(data.audience || 'General Consumer');
    $('#idea-budget').text(data.budget || 'Moderate');

    // Score (deterministic from name length for demo)
    const score = generateScore(data);
    animateScoreCircle(score);

    // Animate progress bars with slight delay
    setTimeout(() => {
      $('.progress-bar[data-width]').each(function () {
        $(this).css('width', $(this).data('width') + '%');
      });
      $('.risk-bar-fill[data-width]').each(function () {
        $(this).css('width', $(this).data('width') + '%');
      });
      $('.comp-strength-fill[data-width]').each(function () {
        $(this).css('width', $(this).data('width') + '%');
      });
    }, 300);

    // Trigger scroll animations on newly visible elements
    document.querySelectorAll('.fade-up, .stagger').forEach(el => {
      el.classList.add('visible');
    });

    // Add to history
    addToHistory(data, score);
  }

  function generateScore(data) {
    // Pseudo-random but stable score based on input
    const base = 62;
    const extra = (data.name || '').length % 20 + (data.description || '').length % 10;
    return Math.min(Math.max(base + extra, 55), 94);
  }

  function animateScoreCircle(score) {
    const circumference = 339;
    const offset = circumference - (score / 100) * circumference;
    $('#score-value').text(score);

    setTimeout(() => {
      $('#score-arc').css('stroke-dashoffset', offset);
    }, 200);

    // Color the label based on score
    const color = score >= 80 ? 'var(--accent-green)' : score >= 65 ? 'var(--accent-cyan)' : 'var(--accent-pink)';
    $('#score-value').css({ 'color': color, '-webkit-text-fill-color': color });
  }

  function addToHistory(data, score) {
    let history;
    try {
      history = JSON.parse(localStorage.getItem('ideaHistory')) || [];
    } catch (e) {
      history = [];
    }

    history.unshift({
      name: data.name,
      industry: data.industry,
      score: score,
      date: new Date().toLocaleDateString()
    });

    history = history.slice(0, 5); // keep last 5
    try { localStorage.setItem('ideaHistory', JSON.stringify(history)); } catch (e) {}

    renderHistory(history);
  }

  function renderHistory(history) {
    const $tbody = $('#history-tbody');
    $tbody.empty();

    if (!history || history.length === 0) {
      $tbody.append('<tr><td colspan="4" style="color:var(--text-muted);text-align:center;padding:20px;">No previous analyses</td></tr>');
      return;
    }

    history.forEach((item, i) => {
      const colorClass = item.score >= 80 ? 'var(--accent-green)' : item.score >= 65 ? 'var(--accent-cyan)' : 'var(--accent-pink)';
      $tbody.append(`
        <tr>
          <td>${escapeHtml(item.name)}</td>
          <td>${escapeHtml(item.industry)}</td>
          <td><strong style="color:${colorClass}">${item.score}/100</strong></td>
          <td>${escapeHtml(item.date)}</td>
        </tr>
      `);
    });
  }

  function getDefaultData() {
    return {
      name: 'Sample Startup',
      description: 'An AI-powered platform for entrepreneurs.',
      industry: 'Technology',
      audience: 'Startup founders and entrepreneurs',
      budget: '$10,000 – $50,000',
      timestamp: new Date().toISOString()
    };
  }

  // Load history on dashboard page even without new submission
  if ($('#history-tbody').length) {
    try {
      const h = JSON.parse(localStorage.getItem('ideaHistory')) || [];
      renderHistory(h);
    } catch (e) {}
  }


  /* ============================================================
     UTILITIES
     ============================================================ */
  function showError(selector, message) {
    $(selector)
      .css('border-color', '#FF6B8A')
      .closest('.form-group')
      .find('.form-error')
      .text(message)
      .fadeIn(200);
  }

  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  function escapeHtml(str) {
    return $('<div>').text(str).html();
  }

  function showSuccessToast(msg) {
    const $toast = $(`
      <div style="
        position:fixed; bottom:28px; left:50%; transform:translateX(-50%);
        background:linear-gradient(135deg,#7B5CF5,#00D4FF);
        color:#fff; padding:14px 28px; border-radius:12px;
        font-family:'Space Grotesk',sans-serif; font-weight:500;
        z-index:10000; box-shadow:0 8px 32px rgba(123,92,245,0.4);
        font-size:0.9rem; white-space:nowrap;
      ">✓ &nbsp;${msg}</div>
    `);
    $('body').append($toast);
    $toast.hide().fadeIn(300);
    setTimeout(() => $toast.fadeOut(400, () => $toast.remove()), 3500);
  }

  // Expose globally (used by dashboard inline)
  window.showSuccessToast = showSuccessToast;

}); // end document ready