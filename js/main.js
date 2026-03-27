

document.addEventListener('DOMContentLoaded', function () {


  const hamburger = document.querySelector('.hamburger');
  const navLinks = document.querySelector('.nav-links');
  const navLinksAll = document.querySelectorAll('.nav-links a');

  if (hamburger && navLinks) {
    hamburger.addEventListener('click', function () {
      hamburger.classList.toggle('active');
      navLinks.classList.toggle('open');

      document.body.style.overflow = navLinks.classList.contains('open') ? 'hidden' : '';

      const isOpen = navLinks.classList.contains('open');
      hamburger.setAttribute('aria-expanded', isOpen);
    });


    navLinksAll.forEach(function (link) {
      link.addEventListener('click', function () {
        hamburger.classList.remove('active');
        navLinks.classList.remove('open');
        document.body.style.overflow = '';
        hamburger.setAttribute('aria-expanded', 'false');
      });
    });


    document.addEventListener('click', function (e) {
      if (!hamburger.contains(e.target) && !navLinks.contains(e.target) && navLinks.classList.contains('open')) {
        hamburger.classList.remove('active');
        navLinks.classList.remove('open');
        document.body.style.overflow = '';
        hamburger.setAttribute('aria-expanded', 'false');
      }
    });
  }


  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  navLinksAll.forEach(function (link) {
    const linkPage = link.getAttribute('href');
    if (linkPage === currentPage) {
      link.classList.add('active');
    }
  });


  const navbar = document.querySelector('.navbar');
  if (navbar) {
    window.addEventListener('scroll', function () {
      if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }
    });
  }

  const revealElements = document.querySelectorAll('.reveal');
  if (revealElements.length > 0) {
    var revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          revealObserver.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    });

    revealElements.forEach(function (el) {
      revealObserver.observe(el);
    });
  }


  const backToTopBtn = document.querySelector('.back-to-top');
  if (backToTopBtn) {
    window.addEventListener('scroll', function () {
      if (window.scrollY > 400) {
        backToTopBtn.classList.add('visible');
      } else {
        backToTopBtn.classList.remove('visible');
      }
    });

    backToTopBtn.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }


  const newsletterForm = document.getElementById('newsletter-form');
  if (newsletterForm) {
    newsletterForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var emailInput = newsletterForm.querySelector('input[type="email"]');
      var email = emailInput.value.trim();

      if (validateEmail(email)) {
        showToast('Thank you for subscribing!', 'success');
        emailInput.value = '';
      } else {
        showToast('Please enter a valid email address.', 'error');
      }
    });
  }


  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    var charCounter = document.getElementById('char-counter');
    var messageField = document.getElementById('message');


    if (messageField && charCounter) {
      messageField.addEventListener('input', function () {
        var length = messageField.value.length;
        charCounter.textContent = length + ' / 500 characters';
        if (length > 500) {
          charCounter.style.color = 'var(--danger)';
        } else {
          charCounter.style.color = 'var(--text-dark)';
        }
      });
    }

    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var isValid = true;


      var nameField = document.getElementById('name');
      if (nameField && nameField.value.trim().length < 2) {
        showFieldError(nameField, 'Please enter your name (at least 2 characters).');
        isValid = false;
      } else if (nameField) {
        clearFieldError(nameField);
      }


      var emailField = document.getElementById('email');
      if (emailField && !validateEmail(emailField.value.trim())) {
        showFieldError(emailField, 'Please enter a valid email address.');
        isValid = false;
      } else if (emailField) {
        clearFieldError(emailField);
      }


      var subjectField = document.getElementById('subject');
      if (subjectField && subjectField.value.trim().length < 3) {
        showFieldError(subjectField, 'Please enter a subject (at least 3 characters).');
        isValid = false;
      } else if (subjectField) {
        clearFieldError(subjectField);
      }


      if (messageField && messageField.value.trim().length < 10) {
        showFieldError(messageField, 'Please enter a message (at least 10 characters).');
        isValid = false;
      } else if (messageField) {
        clearFieldError(messageField);
      }

      if (isValid) {
        showToast('Message sent successfully! We will get back to you soon.', 'success');
        contactForm.reset();
        if (charCounter) {
          charCounter.textContent = '0 / 500 characters';
        }
      }
    });
  }


  const searchInput = document.getElementById('collection-search');
  const filterButtons = document.querySelectorAll('.filter-btn[data-genre]');
  const collectionCards = document.querySelectorAll('.collection-card');

  if (searchInput) {
    searchInput.addEventListener('input', function () {
      var searchTerm = searchInput.value.toLowerCase().trim();
      filterCollectionCards(searchTerm, getActiveGenre());
    });
  }

  if (filterButtons.length > 0) {
    filterButtons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        filterButtons.forEach(function (b) { b.classList.remove('active'); });
        btn.classList.add('active');
        var searchTerm = searchInput ? searchInput.value.toLowerCase().trim() : '';
        filterCollectionCards(searchTerm, btn.getAttribute('data-genre'));
      });
    });
  }

  function getActiveGenre() {
    var activeBtn = document.querySelector('.filter-btn[data-genre].active');
    return activeBtn ? activeBtn.getAttribute('data-genre') : 'all';
  }

  function filterCollectionCards(searchTerm, genre) {
    collectionCards.forEach(function (card) {
      var title = card.getAttribute('data-title').toLowerCase();
      var cardGenre = card.getAttribute('data-genre').toLowerCase();
      var matchesSearch = title.includes(searchTerm);
      var matchesGenre = genre === 'all' || cardGenre === genre.toLowerCase();

      if (matchesSearch && matchesGenre) {
        card.style.display = '';
        card.style.animation = 'fadeInUp 0.4s ease';
      } else {
        card.style.display = 'none';
      }
    });


    var visibleCards = document.querySelectorAll('.collection-card[style=""], .collection-card:not([style])');
    var noResults = document.getElementById('no-results');
    if (noResults) {
      var hasVisible = false;
      collectionCards.forEach(function (card) {
        if (card.style.display !== 'none') {
          hasVisible = true;
        }
      });
      noResults.style.display = hasVisible ? 'none' : 'block';
    }
  }


  const genreFilterBtns = document.querySelectorAll('.genre-filter-btn');
  const genreCards = document.querySelectorAll('.genre-card-item');

  if (genreFilterBtns.length > 0) {
    genreFilterBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        genreFilterBtns.forEach(function (b) { b.classList.remove('active'); });
        btn.classList.add('active');
        var filter = btn.getAttribute('data-filter');

        genreCards.forEach(function (card) {
          if (filter === 'all' || card.getAttribute('data-category') === filter) {
            card.style.display = '';
            card.style.animation = 'fadeInUp 0.4s ease';
          } else {
            card.style.display = 'none';
          }
        });
      });
    });
  }


  const galleryItems = document.querySelectorAll('.gallery-item');
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxClose = document.querySelector('.lightbox-close');

  if (galleryItems.length > 0 && lightbox) {
    galleryItems.forEach(function (item) {
      item.addEventListener('click', function () {
        var img = item.querySelector('img');
        if (img && lightboxImg) {
          lightboxImg.src = img.src;
          lightboxImg.alt = img.alt;
          lightbox.classList.add('active');
          document.body.style.overflow = 'hidden';
        }
      });
    });

    function closeLightbox() {
      lightbox.classList.remove('active');
      document.body.style.overflow = '';
    }

    if (lightboxClose) {
      lightboxClose.addEventListener('click', closeLightbox);
    }

    lightbox.addEventListener('click', function (e) {
      if (e.target === lightbox) {
        closeLightbox();
      }
    });


    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && lightbox.classList.contains('active')) {
        closeLightbox();
      }
    });
  }


  const faqItems = document.querySelectorAll('.faq-question');
  faqItems.forEach(function (question) {
    question.addEventListener('click', function () {
      var faqItem = question.parentElement;
      var answer = faqItem.querySelector('.faq-answer');
      var isActive = faqItem.classList.contains('active');


      document.querySelectorAll('.faq-item').forEach(function (item) {
        item.classList.remove('active');
        item.querySelector('.faq-answer').style.maxHeight = null;
      });


      if (!isActive) {
        faqItem.classList.add('active');
        answer.style.maxHeight = answer.scrollHeight + 'px';
      }
    });
  });


  const countdownEl = document.getElementById('event-countdown');
  if (countdownEl) {

    var nextEventDate = new Date();
    nextEventDate.setDate(nextEventDate.getDate() + 12);
    nextEventDate.setHours(19, 0, 0, 0);

    function updateCountdown() {
      var now = new Date().getTime();
      var distance = nextEventDate.getTime() - now;

      if (distance < 0) {
        countdownEl.innerHTML = '<p style="color: var(--accent); font-weight: 600;">The event has started!</p>';
        return;
      }

      var days = Math.floor(distance / (1000 * 60 * 60 * 24));
      var hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      var minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
      var seconds = Math.floor((distance % (1000 * 60)) / 1000);

      var daysEl = document.getElementById('countdown-days');
      var hoursEl = document.getElementById('countdown-hours');
      var minutesEl = document.getElementById('countdown-minutes');
      var secondsEl = document.getElementById('countdown-seconds');

      if (daysEl) daysEl.textContent = padZero(days);
      if (hoursEl) hoursEl.textContent = padZero(hours);
      if (minutesEl) minutesEl.textContent = padZero(minutes);
      if (secondsEl) secondsEl.textContent = padZero(seconds);
    }

    updateCountdown();
    setInterval(updateCountdown, 1000);
  }


  const readMoreBtns = document.querySelectorAll('.read-more-btn');
  readMoreBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var excerpt = btn.previousElementSibling;
      if (excerpt && excerpt.classList.contains('review-excerpt')) {
        excerpt.classList.toggle('expanded');
        btn.textContent = excerpt.classList.contains('expanded') ? 'Read Less' : 'Read More';
      }
    });
  });


  const statNumbers = document.querySelectorAll('.stat-number');
  if (statNumbers.length > 0) {
    var statsObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          statsObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });

    statNumbers.forEach(function (el) {
      statsObserver.observe(el);
    });
  }

  function animateCounter(el) {
    var target = parseInt(el.getAttribute('data-count'), 10);
    var suffix = el.getAttribute('data-suffix') || '';
    var duration = 2000;
    var startTime = null;

    function step(timestamp) {
      if (!startTime) startTime = timestamp;
      var progress = Math.min((timestamp - startTime) / duration, 1);

      var eased = 1 - (1 - progress) * (1 - progress);
      var current = Math.floor(eased * target);
      el.textContent = current.toLocaleString() + suffix;
      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        el.textContent = target.toLocaleString() + suffix;
      }
    }

    requestAnimationFrame(step);
  }


  const blogReadMoreBtns = document.querySelectorAll('.blog-read-more');
  blogReadMoreBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var blogExcerpt = btn.previousElementSibling;
      if (blogExcerpt) {
        blogExcerpt.classList.toggle('expanded');
        btn.textContent = blogExcerpt.classList.contains('expanded') ? 'Read Less' : 'Read More';
      }
    });
  });


  const testimonialTrack = document.querySelector('.testimonial-track');
  const testimonialSlides = document.querySelectorAll('.testimonial-slide');
  const prevBtn = document.querySelector('.testimonial-prev');
  const nextBtn = document.querySelector('.testimonial-next');

  if (testimonialTrack && testimonialSlides.length > 0) {
    var currentSlide = 0;
    var totalSlides = testimonialSlides.length;

    function goToSlide(index) {
      if (index < 0) index = totalSlides - 1;
      if (index >= totalSlides) index = 0;
      currentSlide = index;
      testimonialTrack.style.transform = 'translateX(-' + (currentSlide * 100) + '%)';
    }

    if (prevBtn) {
      prevBtn.addEventListener('click', function () {
        goToSlide(currentSlide - 1);
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener('click', function () {
        goToSlide(currentSlide + 1);
      });
    }


    setInterval(function () {
      goToSlide(currentSlide + 1);
    }, 5000);
  }


  function validateEmail(email) {
    var re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
  }


  function showFieldError(field, message) {
    field.classList.add('error');
    field.classList.remove('success');
    var errorEl = field.parentElement.querySelector('.error-message');
    if (errorEl) {
      errorEl.textContent = message;
      errorEl.classList.add('show');
    }
  }


  function clearFieldError(field) {
    field.classList.remove('error');
    field.classList.add('success');
    var errorEl = field.parentElement.querySelector('.error-message');
    if (errorEl) {
      errorEl.classList.remove('show');
    }
  }


  function showToast(message, type) {

    var existingToast = document.querySelector('.form-toast');
    if (existingToast) {
      existingToast.remove();
    }

    var toast = document.createElement('div');
    toast.className = 'form-toast ' + type;
    toast.textContent = message;
    toast.setAttribute('role', 'alert');
    document.body.appendChild(toast);


    setTimeout(function () {
      toast.classList.add('show');
    }, 10);


    setTimeout(function () {
      toast.classList.remove('show');
      setTimeout(function () {
        toast.remove();
      }, 300);
    }, 4000);
  }


  function padZero(num) {
    return num < 10 ? '0' + num : num;
  }

});
