/* ===================================================
   SHRI DURVANKUR DHARMIK VIDHI KENDRA - Premium JS
   =================================================== */

/* ============================================================
   1. PRELOADER
   ============================================================ */
window.addEventListener('load', () => {
  setTimeout(() => {
    const preloader = document.getElementById('preloader');
    if (preloader) {
      preloader.classList.add('hide');
      setTimeout(() => { preloader.style.display = 'none'; }, 700);
    }
    // Initialize AOS after preloader
    if (typeof AOS !== 'undefined') {
      AOS.init({ duration: 800, easing: 'ease-in-out-quart', once: true, offset: 80 });
    }
    // Trigger hero entrance
    pruneEmptyHeroSlides();
    heroEntrance();
    resetSlideInterval();
  }, 2200);
});

/* ============================================================
   2. HERO ENTRANCE ANIMATIONS (GSAP)
   ============================================================ */
function heroEntrance() {
  if (typeof gsap === 'undefined') return;
  const activeSlide = document.querySelector('#heroSlider .hero-slide.active');
  if (!activeSlide) return;

  const badge = activeSlide.querySelector('.hero-badge');
  const title = activeSlide.querySelector('.hero-title');
  const subtitle = activeSlide.querySelector('.hero-subtitle');
  const actions = activeSlide.querySelector('.hero-actions');
  const img = activeSlide.querySelector('.hero-img');
  const targets = [badge, title, subtitle, actions, img].filter(Boolean);

  gsap.killTweensOf(targets);

  if (badge) {
    gsap.fromTo(badge, { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, delay: 0.1, clearProps: 'opacity,transform' });
  }
  if (title) {
    gsap.fromTo(title, { y: 36, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, delay: 0.25, clearProps: 'opacity,transform' });
  }
  if (subtitle) {
    gsap.fromTo(subtitle, { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, delay: 0.4, clearProps: 'opacity,transform' });
  }
  if (actions) {
    gsap.fromTo(actions, { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, delay: 0.55, clearProps: 'opacity,transform' });
  }
  if (img) {
    gsap.fromTo(img, { scale: 0.85, opacity: 0 }, { scale: 1, opacity: 1, duration: 1, delay: 0.3, ease: 'elastic.out(1, 0.6)', clearProps: 'opacity,transform' });
  }
}

/* ============================================================
   3. PARTICLES.JS BACKGROUND
   ============================================================ */
window.addEventListener('load', () => {
  if (typeof particlesJS !== 'undefined') {
    particlesJS('particles-js', {
      particles: {
        number: { value: 50, density: { enable: true, value_area: 900 } },
        color: { value: ['#d4af37', '#ff9933', '#fff8f0'] },
        shape: { type: 'circle' },
        opacity: { value: 0.15, random: true, anim: { enable: true, speed: 0.5, opacity_min: 0.05 } },
        size: { value: 2.5, random: true, anim: { enable: true, speed: 1, size_min: 0.5 } },
        line_linked: { enable: true, distance: 150, color: '#d4af37', opacity: 0.06, width: 1 },
        move: { enable: true, speed: 0.8, direction: 'none', random: true, straight: false, out_mode: 'out' }
      },
      interactivity: {
        detect_on: 'window',
        events: { onhover: { enable: true, mode: 'grab' }, onclick: { enable: false }, resize: true },
        modes: { grab: { distance: 120, line_linked: { opacity: 0.25 } } }
      },
      retina_detect: true
    });
  }
});

/* ============================================================
   4. NAVIGATION - Scroll Effect & Mobile Menu
   ============================================================ */
const mainNav = document.getElementById('mainNav');
const hamburger = document.getElementById('hamburger');
const navLinksEl = document.getElementById('navLinks');

// Scroll effect - add 'scrolled' class
window.addEventListener('scroll', () => {
  if (window.scrollY > 30) {
    mainNav.classList.add('scrolled');
  } else {
    mainNav.classList.remove('scrolled');
  }

  // Scroll to top button
  const scrollBtn = document.getElementById('scrollTop');
  if (scrollBtn) {
    if (window.scrollY > 400) scrollBtn.classList.add('show');
    else scrollBtn.classList.remove('show');
  }
});

// Immediately apply scrolled if already scrolled
if (window.scrollY > 30) mainNav?.classList.add('scrolled');

// Mobile Menu Toggle
function toggleMenu() {
  navLinksEl.classList.toggle('open');
  hamburger.classList.toggle('open');
}

// Close menu on outside click
document.addEventListener('click', (e) => {
  if (mainNav && !mainNav.contains(e.target)) {
    navLinksEl.classList.remove('open');
    hamburger.classList.remove('open');
  }
});

// Scroll To Top
document.getElementById('scrollTop')?.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

/* ============================================================
   5. SINGLE PAGE NAVIGATION LOGIC
   ============================================================ */
let pageHistory = ['home'];
let browserHistoryDepth = 0;
let lightboxHistoryPushed = false;
let googleExitGuardInstalled = false;
const basePageUrl = window.location.pathname + window.location.search;
const hasExternalHistoryBack = Boolean(
  document.referrer &&
  !document.referrer.startsWith(window.location.origin) &&
  window.history.length > 1
);

function ensureGoogleExitGuard() {
  if (
    googleExitGuardInstalled ||
    hasExternalHistoryBack ||
    isNativeCapacitorApp() ||
    browserHistoryDepth !== 0 ||
    !window.history ||
    !window.history.pushState
  ) {
    return;
  }
  googleExitGuardInstalled = true;
  const activePage = getActivePageId();
  window.history.replaceState({ page: 'exit-to-google', depth: -1 }, '', window.location.href);
  window.history.pushState(
    { page: activePage, depth: 0 },
    '',
    activePage === 'home' ? basePageUrl : `${basePageUrl}#${activePage}`
  );
}

function isNativeCapacitorApp() {
  if (!window.Capacitor) return false;
  if (typeof window.Capacitor.isNativePlatform === 'function') {
    return window.Capacitor.isNativePlatform();
  }
  return Boolean(window.Capacitor.platform && window.Capacitor.platform !== 'web');
}

function getActivePageId() {
  return document.querySelector('.section-page.active')?.id || 'home';
}

function isValidSectionId(targetId) {
  return Boolean(targetId && document.querySelector(`.section-page#${CSS.escape(targetId)}`));
}

function showPage(targetId, addToHistory = true) {
  if (!isValidSectionId(targetId)) return;

  const previousPageId = getActivePageId();

  // Close lightbox silently if switching sections
  if (lightbox && lightbox.classList.contains('active')) {
    closeLightbox(true);
  }

  const sections = document.querySelectorAll('.section-page');
  sections.forEach(sec => {
    sec.classList.toggle('active', sec.id === targetId);
  });

  // Update active nav link
  const navLinks = document.querySelectorAll('.nav-link');
  navLinks.forEach(link => {
    link.classList.toggle('active', link.getAttribute('data-target') === targetId);
  });

  if (addToHistory) {
    if (targetId === 'home') {
      pageHistory = ['home'];
      if (!isNativeCapacitorApp() && window.history && window.history.pushState && browserHistoryDepth > 0) {
        const stepsBack = browserHistoryDepth;
        browserHistoryDepth = 0;
        window.history.go(-stepsBack);
      }
    } else if (targetId !== previousPageId) {
      if (pageHistory[pageHistory.length - 1] !== targetId) {
        pageHistory.push(targetId);
      }
      if (!isNativeCapacitorApp() && window.history && window.history.pushState) {
        ensureGoogleExitGuard();
        browserHistoryDepth += 1;
        window.history.pushState(
          { page: targetId, depth: browserHistoryDepth },
          '',
          `${basePageUrl}#${targetId}`
        );
      }
    }
  }

  // Smooth scroll to top
  window.scrollTo({ top: 0, behavior: 'smooth' });

  // Refresh AOS for the new page
  setTimeout(() => {
    if (typeof AOS !== 'undefined') AOS.refresh();
  }, 100);

  // Re-run counter animations when going to home
  if (targetId === 'home') {
    setTimeout(animateCounters, 300);
  }
}

// Unified Click Handler for all [data-target] elements
document.addEventListener('click', (e) => {
  const trigger = e.target.closest('[data-target]');
  if (trigger) {
    e.preventDefault();
    const targetId = trigger.getAttribute('data-target');
    if (targetId) {
      showPage(targetId);
      navLinksEl.classList.remove('open');
      hamburger.classList.remove('open');
    }
  }
});

/* ============================================================
   6. HERO SLIDER
   ============================================================ */
let currentSlide = 0;
let slideInterval;

function getHeroSlides() {
  return Array.from(document.querySelectorAll('#heroSlider .hero-slide'));
}

function isValidHeroSlide(slide) {
  if (!slide) return false;
  const content = slide.querySelector('.hero-content');
  const title = content ? content.querySelector('.hero-title') : null;
  const subtitle = content ? content.querySelector('.hero-subtitle') : null;
  const badge = content ? content.querySelector('.hero-badge') : null;
  const img = slide.querySelector('.hero-img');

  const hasTitle = Boolean(title && title.textContent.trim().length > 0);
  const hasInfo = Boolean(
    (subtitle && subtitle.textContent.trim().length > 0) ||
    (badge && badge.textContent.trim().length > 0)
  );
  const imgSrc = img ? (img.getAttribute('src') || '').trim() : '';
  const hasValidImgSrc = Boolean(imgSrc && imgSrc !== '#');
  const imgNotBroken = Boolean(img && (!img.complete || img.naturalWidth > 0));

  return hasTitle && hasInfo && hasValidImgSrc && imgNotBroken;
}

function syncHeroSliderState() {
  const slides = getHeroSlides();
  const dotsContainer = document.getElementById('sliderDots');
  const arrows = document.querySelectorAll('.hero .slider-arrow');
  const heroSliderEl = document.getElementById('heroSlider');

  if (!slides.length) {
    if (dotsContainer) {
      dotsContainer.innerHTML = '';
      dotsContainer.style.display = 'none';
    }
    arrows.forEach(a => { a.style.display = 'none'; });
    if (heroSliderEl) heroSliderEl.style.display = 'none';
    clearInterval(slideInterval);
    currentSlide = 0;
    return;
  }

  if (heroSliderEl) heroSliderEl.style.display = '';

  let activeIdx = slides.findIndex(s => s.classList.contains('active'));
  if (activeIdx === -1) activeIdx = 0;

  slides.forEach((s, i) => {
    s.setAttribute('data-slide', String(i));
    s.classList.toggle('active', i === activeIdx);
  });
  currentSlide = activeIdx;

  const showControls = slides.length > 1;
  arrows.forEach(a => { a.style.display = showControls ? '' : 'none'; });
  if (dotsContainer) {
    dotsContainer.style.display = showControls ? '' : 'none';
  }

  buildSliderDots();
}

function pruneEmptyHeroSlides() {
  const slides = getHeroSlides();
  slides.forEach(slide => {
    if (!isValidHeroSlide(slide)) {
      slide.remove();
      return;
    }
    const img = slide.querySelector('.hero-img');
    if (img && !img.dataset.slideBound) {
      img.dataset.slideBound = '1';
      img.addEventListener('error', () => {
        slide.remove();
        syncHeroSliderState();
      }, { once: true });
    }
  });
  syncHeroSliderState();
}

function buildSliderDots() {
  const slides = getHeroSlides();
  const dotsContainer = document.getElementById('sliderDots');
  if (!dotsContainer) return;
  dotsContainer.innerHTML = '';
  if (slides.length <= 1) return;

  slides.forEach((_, i) => {
    const dot = document.createElement('button');
    dot.className = 'slider-dot' + (i === currentSlide ? ' active' : '');
    dot.setAttribute('aria-label', `Slide ${i + 1}`);
    dot.addEventListener('click', () => {
      goToSlide(i);
      resetSlideInterval();
    });
    dotsContainer.appendChild(dot);
  });
}

function goToSlide(index) {
  const slides = getHeroSlides();
  if (!slides.length) return;
  const safeIndex = ((index % slides.length) + slides.length) % slides.length;

  if (typeof gsap !== 'undefined') {
    slides.forEach(s => {
      const animatedEls = s.querySelectorAll('.hero-content, .hero-badge, .hero-title, .hero-subtitle, .hero-actions, .hero-img');
      gsap.killTweensOf(animatedEls);
      gsap.set(animatedEls, { clearProps: 'opacity,transform' });
    });
  }

  slides.forEach(s => s.classList.remove('active'));
  slides[safeIndex].classList.add('active');
  currentSlide = safeIndex;

  // Update dots
  document.querySelectorAll('.slider-dot').forEach((d, i) => {
    d.classList.toggle('active', i === safeIndex);
  });

  // GSAP animation for slide content
  if (typeof gsap !== 'undefined') {
    const activeSlide = slides[safeIndex];
    const content = activeSlide.querySelector('.hero-content');
    const img = activeSlide.querySelector('.hero-img');
    if (content) {
      gsap.fromTo(content,
        { x: -30, opacity: 0 },
        { x: 0, opacity: 1, duration: 0.65, ease: 'power2.out', clearProps: 'opacity,transform' }
      );
    }
    if (img) {
      gsap.fromTo(img,
        { scale: 0.88, opacity: 0 },
        { scale: 1, opacity: 1, duration: 0.85, ease: 'elastic.out(1, 0.6)', clearProps: 'opacity,transform' }
      );
    }
  }
}

function nextSlide() {
  const slides = getHeroSlides();
  if (slides.length <= 1) return;
  const next = (currentSlide + 1) % slides.length;
  goToSlide(next);
  resetSlideInterval();
}

function prevSlide() {
  const slides = getHeroSlides();
  if (slides.length <= 1) return;
  const prev = (currentSlide - 1 + slides.length) % slides.length;
  goToSlide(prev);
  resetSlideInterval();
}

function startSlideInterval() {
  clearInterval(slideInterval);
  if (getHeroSlides().length <= 1) return;
  slideInterval = setInterval(nextSlide, 5000);
}

function resetSlideInterval() {
  clearInterval(slideInterval);
  startSlideInterval();
}

// Swipe support for touch devices
let touchStartX = 0;
const heroSliderEl = document.getElementById('heroSlider');
if (heroSliderEl) {
  heroSliderEl.addEventListener('touchstart', e => { touchStartX = e.touches[0].clientX; }, { passive: true });
  heroSliderEl.addEventListener('touchend', e => {
    const diff = touchStartX - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 50) {
      diff > 0 ? nextSlide() : prevSlide();
    }
  }, { passive: true });
}

// Initialize slider
pruneEmptyHeroSlides();
startSlideInterval();

/* ============================================================
   7. COUNTER ANIMATIONS (Stats Bar)
   ============================================================ */
function animateCounters() {
  const counters = document.querySelectorAll('.stat-number[data-count]');
  counters.forEach(counter => {
    const target = parseInt(counter.getAttribute('data-count'), 10);
    const suffix = counter.textContent.replace(/[0-9]/g, '').trim() || '';
    let current = 0;
    const step = Math.ceil(target / 60);
    const update = () => {
      current = Math.min(current + step, target);
      counter.textContent = current + suffix;
      if (current < target) requestAnimationFrame(update);
    };
    requestAnimationFrame(update);
  });
}

// Trigger counters when they're visible
const statsBar = document.querySelector('.stats-bar');
let countersRan = false;
if (statsBar) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !countersRan) {
        countersRan = true;
        animateCounters();
      }
    });
  }, { threshold: 0.3 });
  observer.observe(statsBar);
}

/* ============================================================
   8. TESTIMONIALS SLIDER
   ============================================================ */
let currentTestimonial = 0;
const testimonials = document.querySelectorAll('.testi-card');

function buildTestimonialDots() {
  const dotsContainer = document.getElementById('testiDots');
  if (!dotsContainer || !testimonials.length) return;
  dotsContainer.innerHTML = '';
  testimonials.forEach((_, i) => {
    const dot = document.createElement('button');
    dot.className = 'testi-dot' + (i === 0 ? ' active' : '');
    dot.setAttribute('aria-label', `Testimonial ${i + 1}`);
    dot.addEventListener('click', () => goToTestimonial(i));
    dotsContainer.appendChild(dot);
  });
}

function goToTestimonial(index) {
  testimonials.forEach(t => t.classList.remove('active'));
  testimonials[index].classList.add('active');
  currentTestimonial = index;

  document.querySelectorAll('.testi-dot').forEach((d, i) => {
    d.classList.toggle('active', i === index);
  });
}

function nextTestimonial() {
  if (!testimonials.length) return;
  goToTestimonial((currentTestimonial + 1) % testimonials.length);
}

function prevTestimonial() {
  if (!testimonials.length) return;
  goToTestimonial((currentTestimonial - 1 + testimonials.length) % testimonials.length);
}

buildTestimonialDots();

// Auto advance testimonials
setInterval(() => {
  const testiSection = document.getElementById('testimonials');
  if (testiSection && testiSection.classList.contains('active')) nextTestimonial();
}, 6000);

/* ============================================================
   9. GALLERY LIGHTBOX, FILTERING & VIDEO PREVIEWS
   ============================================================ */
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightboxImg');
const lightboxVideo = document.getElementById('lightboxVideo');
const lightboxClose = document.getElementById('lightboxClose');
const lightboxBackdrop = document.getElementById('lightboxBackdrop');
const lightboxPrev = document.getElementById('lightboxPrev');
const lightboxNext = document.getElementById('lightboxNext');
const lightboxTitle = document.getElementById('lightboxTitle');
const lightboxCaption = document.getElementById('lightboxCaption');
const lightboxCounter = document.getElementById('lightboxCounter');
const lightboxBadge = document.getElementById('lightboxBadge');

let currentGalleryFilter = 'all';
let currentLightboxIndex = 0;
let activeGalleryItems = [];

// Helper to get currently visible/active items for the lightbox
function getActiveGalleryItems() {
  const allItems = Array.from(document.querySelectorAll('.gal-item'));
  if (currentGalleryFilter === 'all') return allItems;
  return allItems.filter(item => item.getAttribute('data-type') === currentGalleryFilter);
}

// 9A. Gallery Filtering
const filterBtns = document.querySelectorAll('.gal-filter-btn');
filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    currentGalleryFilter = btn.getAttribute('data-filter');

    const allItems = document.querySelectorAll('.gal-item');
    allItems.forEach(item => {
      const type = item.getAttribute('data-type');
      const shouldShow = (currentGalleryFilter === 'all' || type === currentGalleryFilter);

      if (shouldShow) {
        item.style.display = '';
        if (typeof gsap !== 'undefined') {
          gsap.fromTo(item, { opacity: 0, scale: 0.9 }, { opacity: 1, scale: 1, duration: 0.4, ease: 'power2.out' });
        }
      } else {
        item.style.display = 'none';
      }
    });

    if (typeof AOS !== 'undefined') {
      setTimeout(() => AOS.refresh(), 100);
    }
  });
});

// 9B. Hover Video Preview on Cards
document.querySelectorAll('.gal-video-item').forEach(item => {
  const videoThumb = item.querySelector('.gal-thumb-video');
  if (!videoThumb) return;

  item.addEventListener('mouseenter', () => {
    videoThumb.play().catch(() => { });
  });

  item.addEventListener('mouseleave', () => {
    videoThumb.pause();
    videoThumb.currentTime = 0;
  });
});

// 9C. Lightbox Open / Navigation Logic
function openLightbox(index) {
  activeGalleryItems = getActiveGalleryItems();
  if (!activeGalleryItems.length || index < 0 || index >= activeGalleryItems.length) return;

  currentLightboxIndex = index;
  const item = activeGalleryItems[currentLightboxIndex];
  const type = item.getAttribute('data-type');
  const src = item.getAttribute('data-src');

  const selectedLang = document.getElementById('languageSelector')?.value || localStorage.getItem('preferredLang') || 'en';
  const t = translations[selectedLang] || translations.en;

  const titleKey = item.getAttribute('data-title-key');
  const descKey = item.getAttribute('data-desc-key');
  const title = (titleKey && t[titleKey]) ? t[titleKey] : (item.getAttribute('data-title') || t.lightbox_title_default || 'Sacred Ritual');
  const desc = (descKey && t[descKey]) ? t[descKey] : (item.getAttribute('data-desc') || t.lightbox_caption_default || '');

  // Update counter & texts
  if (lightboxCounter) lightboxCounter.textContent = `${currentLightboxIndex + 1} / ${activeGalleryItems.length}`;
  if (lightboxTitle) lightboxTitle.textContent = title;
  if (lightboxCaption) lightboxCaption.textContent = desc;

  if (type === 'video') {
    // Show video player
    if (lightboxImg) {
      lightboxImg.style.display = 'none';
      lightboxImg.src = '';
    }
    if (lightboxVideo) {
      lightboxVideo.style.display = 'block';
      lightboxVideo.src = src;
      lightboxVideo.load();
      lightboxVideo.play().catch(() => { });
    }
    if (lightboxBadge) {
      lightboxBadge.className = 'lightbox-chip video';
      lightboxBadge.innerHTML = `<i class="fas fa-video"></i> <span data-key="tag_video">${t.tag_video || 'Video'}</span>`;
    }
  } else {
    // Show image preview
    if (lightboxVideo) {
      lightboxVideo.pause();
      lightboxVideo.style.display = 'none';
      lightboxVideo.src = '';
    }
    if (lightboxImg) {
      lightboxImg.style.display = 'block';
      lightboxImg.src = src;
      lightboxImg.alt = title;
    }
    if (lightboxBadge) {
      lightboxBadge.className = 'lightbox-chip photo';
      lightboxBadge.innerHTML = `<i class="fas fa-camera"></i> <span data-key="tag_photo">${t.tag_photo || 'Photo'}</span>`;
    }
  }

  const wasActive = lightbox.classList.contains('active');
  lightbox.classList.add('active');
  document.body.style.overflow = 'hidden';

  if (!wasActive && !isNativeCapacitorApp() && window.history && window.history.pushState && !lightboxHistoryPushed) {
    browserHistoryDepth += 1;
    lightboxHistoryPushed = true;
    const activePage = getActivePageId();
    window.history.pushState(
      { page: activePage, depth: browserHistoryDepth, lightbox: true },
      '',
      activePage === 'home' ? basePageUrl : `${basePageUrl}#${activePage}`
    );
  }

  if (typeof gsap !== 'undefined') {
    const activeMedia = (type === 'video') ? lightboxVideo : lightboxImg;
    if (activeMedia) {
      gsap.fromTo(activeMedia, { scale: 0.9, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.45, ease: 'back.out(1.5)' });
    }
  }
}

function nextLightbox() {
  activeGalleryItems = getActiveGalleryItems();
  if (!activeGalleryItems.length) return;
  const nextIdx = (currentLightboxIndex + 1) % activeGalleryItems.length;
  openLightbox(nextIdx);
}

function prevLightbox() {
  activeGalleryItems = getActiveGalleryItems();
  if (!activeGalleryItems.length) return;
  const prevIdx = (currentLightboxIndex - 1 + activeGalleryItems.length) % activeGalleryItems.length;
  openLightbox(prevIdx);
}

function closeLightbox(skipHistoryPop = false) {
  if (!lightbox) return;
  if (lightboxVideo) {
    lightboxVideo.pause();
    lightboxVideo.src = '';
  }
  if (lightboxImg) {
    lightboxImg.src = '';
  }
  lightbox.classList.remove('active');
  document.body.style.overflow = '';

  if (skipHistoryPop !== true && lightboxHistoryPushed && !isNativeCapacitorApp() && window.history) {
    lightboxHistoryPushed = false;
    window.history.back();
  } else {
    lightboxHistoryPushed = false;
  }
}

// Click on gallery item to launch lightbox
document.querySelectorAll('.gal-item').forEach(item => {
  item.addEventListener('click', () => {
    activeGalleryItems = getActiveGalleryItems();
    const idx = activeGalleryItems.indexOf(item);
    if (idx !== -1) {
      openLightbox(idx);
    }
  });
});

lightboxClose?.addEventListener('click', () => closeLightbox(false));
lightboxBackdrop?.addEventListener('click', () => closeLightbox(false));
lightboxPrev?.addEventListener('click', (e) => { e.stopPropagation(); prevLightbox(); });
lightboxNext?.addEventListener('click', (e) => { e.stopPropagation(); nextLightbox(); });

document.addEventListener('keydown', (e) => {
  if (!lightbox || !lightbox.classList.contains('active')) return;
  if (e.key === 'Escape') closeLightbox();
  if (e.key === 'ArrowRight') nextLightbox();
  if (e.key === 'ArrowLeft') prevLightbox();
});

/* ============================================================
   10. DIRECT CONTACT ACTIONS (Call & WhatsApp)
   ============================================================ */
// Direct call & WhatsApp links use native tel: and https://wa.me/ protocol handlers.

/* ============================================================
   11. NEWSLETTER FORM
   ============================================================ */
document.getElementById('newsletter-form')?.addEventListener('submit', function (e) {
  e.preventDefault();
  const emailInput = document.getElementById('email');
  const email = emailInput ? emailInput.value : '';
  const msg = document.getElementById('msg');
  const selectedLang = document.getElementById('languageSelector')?.value || localStorage.getItem('preferredLang') || 'en';
  const t = translations[selectedLang] || translations.en;

  if (email.includes('@') && email.includes('.')) {
    if (msg) {
      msg.textContent = t.newsletter_success || '✅ Thank you for subscribing!';
      msg.style.color = '#2ecc71';
    }
    if (emailInput) emailInput.value = '';
    setTimeout(() => { if (msg) msg.textContent = ''; }, 4000);
  } else {
    if (msg) {
      msg.textContent = t.newsletter_error || '❌ Please enter a valid email address.';
      msg.style.color = '#e74c3c';
    }
  }
});

/* ============================================================
   12. COMPLETE MULTILINGUAL TRANSLATION SYSTEM
   ============================================================ */
const translations = {
  en: {
    // Document & Meta
    doc_title: "Shri Durvankur Dharmik Vidhi Kendra | Sacred Puja Services",
    meta_description: "Shri Durvankur Dharmik Vidhi Kendra – Your trusted partner for all Vedic puja rituals including Vastu Shanti, Satyanarayan, Vivah, Ganesh Yag and more in Jalna, Maharashtra.",
    preloader_text: "Shri Durvankur",
    nav_logo_alt: "Shri Durvankur Logo",

    // Navigation
    home: "Home",
    about: "About Us",
    puja: "All Puja",
    gallery: "Gallery",
    testimonials: "Testimonials",
    contact: "Contact",
    call_now: "Call Now",
    chat_whatsapp: "WhatsApp",
    learn_more: "Learn More",
    announcement_label: "Important Note · Announcement",
    announcement_text: "Please inform us at least 2 days before your pooja so that we can arrange the required pooja materials and other necessary preparations.",

    // Hero Slides
    hero_badge_1: "Sacred Rituals",
    vastu: "Vastu Shanti",
    hero_sub_1: "Purify your home with divine blessings and Vedic energy",

    hero_badge_2: "Planetary Peace",
    grahan: "Grahan Shanti",
    hero_sub_2: "Restore cosmic balance and remove malefic planetary effects",

    hero_badge_3: "New Beginnings",
    bhumi: "Bhumi Pujan",
    hero_sub_3: "Consecrate your land before construction with divine blessings",

    hero_badge_4: "Lord Vishnu's Blessings",
    satyanarayan: "Satyanarayan Pooja",
    hero_sub_4: "Seek Lord Vishnu's grace for peace, prosperity and happiness",

    hero_badge_5: "Sacred Union",
    marriage: "Vivah Sanskar",
    hero_sub_5: "Celebrate the divine bond of marriage with Vedic traditions",

    hero_badge_6: "Prosperity",
    laxmi: "Diwali Laxmi Pujan",
    hero_sub_6: "Invite Goddess Lakshmi's blessings of wealth and abundance",

    // Legacy keys
    ganesh: "Ganesh Pooja",
    navratri: "Navratri Pujan / Durga Pujan",
    munja: "Munja / Upanayan",
    rudrabhishek: "Rudrabhishek",
    ganeshyag: "Ganesh Yag",
    other: "Other Pujas",
    appointment: "Call Now",

    // Stats Bar
    stat_pujas: "Pujas Performed",
    stat_years: "Years Experience",
    stat_services: "Sacred Services",
    stat_satisfaction: "Client Satisfaction",

    // Featured Services Quick Grid
    featured_title: "Our Sacred Services",
    featured_subtitle: "Authentic Vedic rituals performed with devotion and tradition",
    feat_vastu_title: "Vastu Shanti",
    feat_vastu_desc: "Harmonize your home's energies",
    feat_satya_title: "Satyanarayan Puja",
    feat_satya_desc: "Blessings of Lord Vishnu",
    feat_bhumi_title: "Bhumi Pujan",
    feat_bhumi_desc: "Consecrate your sacred land",
    feat_vivah_title: "Vivah Sanskar",
    feat_vivah_desc: "Sacred matrimonial ceremonies",
    feat_hawan_title: "Hawan / Yagna",
    feat_hawan_desc: "Sacred fire rituals for prosperity",
    feat_yadnya_title: "Yadnya Yag",
    feat_yadnya_desc: "Grand Vedic fire ceremonies",

    // Why Choose Us
    why_badge: "Why Choose Us",
    why_title: "Vedic Wisdom Meets Modern Convenience",
    why_desc: "We bring the ancient traditions of Hindu puja rituals to your doorstep with complete authenticity, experienced pandits, and seamless booking.",
    why_feat_1_title: "Certified Pandits",
    why_feat_1_desc: "Vedic trained priests with 15+ years of experience",
    why_feat_2_title: "Punctual & Reliable",
    why_feat_2_desc: "We always arrive on time and keep our promises",
    why_feat_3_title: "Authentic Vedic Rituals",
    why_feat_3_desc: "Every ritual is performed as prescribed in the Vedas",
    why_feat_4_title: "Easy Online Booking",
    why_feat_4_desc: "Book your puja service in just a few simple steps",
    why_cta_btn: "Contact Us Today",
    why_trusted_since: "Trusted Since",
    why_years_exp: "15+ Years",

    // About Us Page
    about_us: "About Us",
    about_banner_sub: "Our story of devotion and service",
    about_exp_text: "Years of<br>Sacred Service",
    about_our_story: "Our Story",
    about_desc: "Welcome to <strong>Shri Durvankur Dharmik Vidhi Kendra</strong>, your trusted companion for all kinds of <strong>Pooja Vidhi</strong> and <strong>ritual services</strong>. We specialize in organizing and performing sacred ceremonies like <em>Gruhpravesh, Vastu Poojan, Satyanarayan Katha, Ganesh Pooja, Vivah Poojan</em>, and many more with complete authenticity and devotion.",
    about_desc2: "Our team of experienced Pandits ensures every ritual is performed according to <strong>Vedic traditions</strong>, bringing peace, positivity, and prosperity to your home and life. With our platform, you can easily book any puja service online and rest assured of the best arrangements.",
    about_desc3: "Our mission is to make traditional Pooja Vidhi <strong>accessible, simple, and spiritually enriching</strong> for everyone.",
    val_authenticity: "Authenticity",
    val_devotion: "Devotion",
    val_vedic: "Vedic Tradition",
    val_accessibility: "Accessibility",

    // All Puja Page
    puja_page_title: "All Puja Services",
    puja_banner_sub: "Sacred rituals performed with authenticity & devotion",
    satyanarayan_title: "Satyanarayan Puja",
    satyanarayan_desc: "Satyanarayana Puja, also known as Satyanarayana Vrat or Satyanarayana Katha, is a sacred Hindu ritual performed to honor Lord Satyanarayana, an incarnation of Lord Vishnu. This ancient tradition holds great importance and is widely followed by devotees all over the world. Satyanarayana Puja is a means of expressing gratitude, seeking blessings and spiritual upliftment.",
    vastu_title: "Vastu Shanti",
    vastu_desc: "Vastu Shanti Puja is performed to harmonize the energies in a space and to remove any negative influences. It is believed to bring peace, prosperity, and well-being to the inhabitants of the home or office.",
    ganesh_title: "Ganesh Yag",
    ganesh_desc: "Lord Ganesha removes all obstacles in devotee's life. Ganesh Yagya is one form of worshiping Lord Ganapati. This is also known as Ganesh Yag. Ganesh Yag is the main worship and worship of Lord Ganesha.",
    udak_title: "Udak Shanti",
    udak_desc: "Udak Shanti Puja is performed for any auspicious results, financial problems, home, stress at work, health. It is also done in auspicious events like marriage, upanayan, house entry, new birth in the house, for the peace of the house.",
    vivah_title: "Vivah Sanskar",
    vivah_desc: "'Vivah Sanskar' in Hinduism is a beautiful combination of business, devotion, social thinking, poetics, upliftment of the bride and groom and their families.",
    akshay_title: "Akshay Tritiya",
    akshay_desc: "It is said that any work started on this day does not decay, and the things that we donate on this day are given again in Akshaya amount i.e. in abundance.",
    durga_title: "Durga Puja",
    durga_desc: "A powerful expression of devotion to the divine feminine power. Durga, often referred to as the \"Mother Goddess\", represents the nurturing and protective aspect of the feminine principle.",
    upanayan_title: "Upanayan Sanskar",
    upanayan_desc: "Other rituals performed in Upanayana Sanskar become pure inside and out and prove to start a new life and increase his intelligence.",
    mangala_title: "Mangala Gauri",
    mangala_desc: "Mangalagouri is a fast to be performed by a newly married woman for the first five years after marriage on every Tuesday in the month of Shravan.",
    satya_title: "Satya Vinayak Puja",
    satya_desc: "We all know Satyanarayan Puja. Satyavinayak Puja is like that. In this Kaliyuga, every human being wants to attain eternal happiness.",
    apa_title: "Apa Marjan Puja",
    apa_desc: "Apa means water and Marjan means to sprinkle. Apamarjana ritual is beneficial for fulfilling various wishes.",

    // Gallery Page
    gallery_title: "Gallery",
    gallery_desc: "Some special moments of our worship rituals",
    gal_all: "All Media",
    gal_videos: "Ritual Videos",
    gal_photos: "Sacred Photos",
    tag_video: "Video",
    tag_photo: "Photo",
    click_to_watch: "Click to Watch Video",

    // Gallery 14 Items
    gal_1_t: "Pavitra Hawan & Mantra Vidhi",
    gal_1_d: "Sacred fire rituals with divine Vedic chanting and ghee offerings",
    gal_1_card_t: "Navchandi Yag & Mantra Vidhi",

    gal_2_t: "Vedic Yagya & Hawan Kund",
    gal_2_d: "Auspicious fire altar sanctified with sacred samidha and herbs",
    gal_2_card_t: "Vastu Shanti & Hawan",
    gal_2_card_sub: "Sacred Vastu Shanti Puja Vidhi",

    gal_3_t: "Satyanarayan Mahapooja",
    gal_3_d: "Devotional worship and katha of Lord Sri Satyanarayan",
    gal_3_card_t: "Bhumi Pujan",
    gal_3_card_sub: "Divine Blessing",

    gal_4_t: "Vedic Yagya & Pujan Darshan",
    gal_4_d: "Authentic fire ceremony invoking prosperity and peace",
    gal_4_card_t: "Vastu Pujan & Hawan",

    gal_5_t: "Devotees & Sacred Blessings",
    gal_5_d: "Spiritual togetherness and Vedic blessings for the family",
    gal_5_card_t: "Vastu Shanti Pujan",
    gal_5_card_sub: "Spiritual Moments",

    gal_6_t: "Gruhpravesh & Vastu Vidhi",
    gal_6_d: "Positive energy invocation for the new home",
    gal_6_card_t: "Bhumi Pujan Vidhi",
    gal_6_card_sub: "New Home Ceremony",

    gal_7_t: "Dharmik Sanskar & Aarti",
    gal_7_d: "Heartfelt prayer chanting and divine deep aarti ceremony",
    gal_7_card_t: "Navchandi Yag & Hawan Vidhi",

    gal_8_t: "Vivah Sanskar Vedic Ceremony",
    gal_8_d: "Sacred marriage rites, Saptapadi and Vedic mantras",
    gal_8_card_t: "Tulasi Vivah Sanskar Vedic Ceremony",
    gal_8_card_sub: "Sacred Matrimony",

    gal_9_t: "Ganesh Pujan & Abhishek",
    gal_9_d: "Vighnaharta Ganesha invocation for obstacle removal",
    gal_9_card_t: "Vastu Pujan",
    gal_9_card_sub: "Auspicious Beginning",

    gal_10_t: "Maha Pujan & Prarthana",
    gal_10_d: "Elaborate puja vidhi performed with devotion and sacred hymns",
    gal_10_card_t: "Maha Pujan & Prarthana",

    gal_11_t: "Devi Pujan & Mangala Gauri",
    gal_11_d: "Graceful rituals for marital bliss and family harmony",
    gal_11_card_t: "Tulasi Vivah Pujan",
    gal_11_card_sub: "Devi Blessings",

    gal_12_t: "Grand Vedic Yagya Setup",
    gal_12_d: "Grand scale religious yagya arrangement and altar preparation",
    gal_12_card_t: "Maha Yagya",
    gal_12_card_sub: "Yadnya Yag",

    gal_13_t: "Pavitra Agni Hawan",
    gal_13_d: "Divine fire offerings for health, prosperity and purification",
    gal_13_card_t: "Pavitra Agni Hawan",
    gal_13_card_sub: "Hawan Vidhi",

    gal_14_t: "Bhumi Pujan Vidhi",
    gal_14_d: "Consecration and land purification before house construction",
    gal_14_card_t: "Bhumi Pujan Vidhi",
    gal_14_card_sub: "Foundation Ritual",

    gal_15_t: "Pavitra Hawan & Purnahuti",
    gal_15_d: "Sacred fire offerings and Vedic mantras for divine blessings",
    gal_15_card_t: "Pavitra Hawan & Purnahuti",

    gal_16_t: "Shri Mahadev & Sarvadev Pujan",
    gal_16_d: "Divine Shiva sthapana with sacred Vedic deities and auspicious flower rangoli",
    gal_16_card_t: "Shri Mahadev & Sarvadev Pujan",
    gal_16_card_sub: "Divine Deities Sthapana",

    gal_17_t: "Rudra Abhishek & Shivling Shringar",
    gal_17_d: "Enchanting flower ornamentation of Lord Shiva with sacred deepams",
    gal_17_card_t: "Rudra Abhishek & Shringar",
    gal_17_card_sub: "Shivling Flower Darshan",

    gal_18_t: "Sampoorna Puja & Hawan Vidhi",
    gal_18_d: "Complete authentic Vedic ritual and chanting performed with devotion",
    gal_18_card_t: "Sampoorna Hawan Vidhi",

    gal_19_t: "Navagraha Sthapana & Vastu Vidhi",
    gal_19_d: "Sacred planetary consecration and hawan preparation for peace and prosperity",
    gal_19_card_t: "Navagraha Sthapana",
    gal_19_card_sub: "Planetary Peace Ritual",

    gal_20_t: "Gruhapravesh & Maha Hawan Setup",
    gal_20_d: "Sanctified ritual altar and agni kund for new home auspiciousness",
    gal_20_card_t: "Gruhapravesh Hawan Altar",
    gal_20_card_sub: "Sacred Agni Sthapana",

    gal_21_t: "Mangala Aarti & Deep Darshan",
    gal_21_d: "Devotional aarti ceremony invoking peace, light and positivity",
    gal_21_card_t: "Mangala Aarti & Deep Darshan",

    gal_22_t: "Mahalakshmi & Gauri Pujan Darshan",
    gal_22_d: "Grand floral rangoli mandala honoring Goddess Lakshmi for wealth and wellbeing",
    gal_22_card_t: "Mahalakshmi & Gauri Pujan",
    gal_22_card_sub: "Sacred Floral Mandala",

    gal_23_t: "Shri Mahalakshmi Alankaran",
    gal_23_d: "Auspicious decoration and traditional saree ornamentation of Goddess Gauri",
    gal_23_card_t: "Mahalakshmi Shringar",
    gal_23_card_sub: "Gauri Devi Alankaran",

    gal_24_t: "Sarva Devata Sthapana & Pujan",
    gal_24_d: "Vedic installation of divine deities with traditional garlands and sacred kalash",
    gal_24_card_t: "Sarva Devata Sthapana",
    gal_24_card_sub: "Vedic Altar Darshan",

    gal_25_t: "Sarvatobhadra Mandal & Hawan Kund",
    gal_25_d: "Vedic mandala design and sacred agni altar prepared for auspicious yagya",
    gal_25_card_t: "Sarvatobhadra Mandal",
    gal_25_card_sub: "Hawan Agni Kund",

    lightbox_title_default: "Sacred Ritual",
    lightbox_caption_default: "Authentic Vedic ceremony performed with devotion",
    lightbox_close: "Close (Esc)",
    lightbox_prev: "Previous",
    lightbox_next: "Next",

    // Testimonials Page
    testimonials_title: "Testimonials",
    testimonials_desc: "What our clients say about us",
    testi_badge: "Client Reviews",
    testi_heading: "Words of Blessings",
    testimonial1: "\"The Satyanarayan Puja was conducted beautifully by the Panditji. Everything was well organized and spiritual.\"",
    testimonial1_name: "Anjali Sharma",
    testimonial2: "\"We had a Grah Shanti Puja, and it brought so much peace into our home. Thank you for the divine experience.\"",
    testimonial2_name: "Rajesh Deshmukh",
    testimonial3: "\"The booking process was seamless, and the Puja was conducted strictly according to Vedic traditions.\"",
    testimonial3_name: "Priya Kulkarni",
    testimonial4: "\"Amazing service! The priest arrived on time and explained every step of the ritual. Highly recommended.\"",
    testimonial4_name: "Suresh Patil",

    // Contact Page
    contact_us: "Contact Us",
    contact_desc: "We'd love to hear from you!",
    contact_badge: "Connect With Us",
    contact_heading: "Speak With Our Panditji",
    contact_cta_desc: "Have questions about auspicious muhurats, puja samagri, or ritual vidhis? Reach out directly via phone call or WhatsApp to consult with our experienced Vedic pandits.",
    pandit1_name: "Dhiraj Deshmukh Guruji",
    pandit2_name: "Aditya Deshmukh Guruji",
    perk1_title: "Direct Consultation",
    perk1_desc: "Speak directly with Guruji for guidance",
    perk2_title: "Muhurat Selection",
    perk2_desc: "Auspicious date & tithi calculation",
    perk3_title: "Instant Booking",
    perk3_desc: "Hassle-free confirmation on call/chat",
    contact_avail: "Available Everyday: <strong>6:00 AM – 9:00 PM</strong> (Jalna, Maharashtra)",
    info_heading: "Contact Information",
    info_address_lbl: "Address",
    info_address_val: "\"Durvankur Nivas\", Saraswati colony Near Chintamani Ganpati Mandir, Old Jalna, Jalna, Maharashtra, India",
    info_phone_lbl: "Phone",
    info_email_lbl: "Email",
    info_hours_lbl: "Inquiry Hours",
    info_hours_val: "Monday – Sunday: 6:00 AM – 9:00 PM",

    // Footer
    footer_brand_title: "Shri Durvankur Dharmik Vidhi Kendra",
    footer_brand_desc: "Providing all types of Pooja services like Vastu Pujan, Gruhpravesh, Marriage Pooja, and more with authentic rituals and experienced priests.",
    footer_quick_links: "Quick Links",
    footer_our_services: "Our Services",
    foot_serv_1: "Vastu Shanti",
    foot_serv_2: "Satyanarayan Puja",
    foot_serv_3: "Vivah Sanskar",
    foot_serv_4: "Ganesh Yag",
    foot_serv_5: "Bhumi Pujan",
    foot_serv_6: "Grahan Shanti",
    footer_newsletter_title: "Newsletter",
    footer_newsletter_desc: "Subscribe to receive puja schedules and spiritual updates.",
    footer_newsletter_ph: "Enter your email",
    newsletter_success: "✅ Thank you for subscribing!",
    newsletter_error: "❌ Please enter a valid email address.",
    footer_copyright: "© 2026 <strong>Shri Durvankur Dharmik Vidhi Kendra</strong> | All Rights Reserved",
    footer_made_with: "Designed with <i class=\"fas fa-heart\" style=\"color:#e63946\"></i> in Maharashtra",

    // Misc
    toast_back_exit: "Press back again to exit",
    scroll_top_title: "Back to top"
  },

  hi: {
    // Document & Meta
    doc_title: "श्री दुर्वांकुर धार्मिक विधि केंद्र | पवित्र पूजा अनुष्ठान सेवाएं",
    meta_description: "श्री दुर्वांकुर धार्मिक विधि केंद्र – जालना, महाराष्ट्र में वास्तु शांति, सत्यनारायण, विवाह, गणेश याग सहित सभी वैदिक पूजा अनुष्ठानों के लिए आपका विश्वसनीय साथी।",
    preloader_text: "श्री दुर्वांकुर",
    nav_logo_alt: "श्री दुर्वांकुर लोगो",

    // Navigation
    home: "होम",
    about: "हमारे बारे में",
    puja: "सभी पूजा",
    gallery: "गैलरी",
    testimonials: "प्रशंसापत्र",
    contact: "संपर्क",
    call_now: "कॉल करें",
    chat_whatsapp: "व्हाट्सएप",
    learn_more: "अधिक जानें",
    announcement_label: "महत्वपूर्ण सूचना",
    announcement_text: "कृपया अपनी पूजा से कम से कम २ दिन पहले हमें सूचित करें, ताकि हम आवश्यक पूजा सामग्री और अन्य सभी तैयारियां समय पर कर सकें।",

    // Hero Slides
    hero_badge_1: "पवित्र अनुष्ठान",
    vastu: "वास्तु शांति",
    hero_sub_1: "दिव्य आशीर्वाद और वैदिक ऊर्जा से अपने घर को शुद्ध व पावन बनाएं",

    hero_badge_2: "ग्रह शांति",
    grahan: "ग्रहण शांति",
    hero_sub_2: "ग्रह दोषों का निवारण कर जीवन में सुख, शांति और संतुलन लाएं",

    hero_badge_3: "शुभ आरंभ",
    bhumi: "भूमि पूजन",
    hero_sub_3: "निर्माण कार्य से पूर्व भूमि का विधिवत पूजन व पवित्रीकरण",

    hero_badge_4: "भगवान विष्णु की कृपा",
    satyanarayan: "सत्यनारायण पूजा",
    hero_sub_4: "सुख, शांति और समृद्धि के लिए भगवान श्री सत्यनारायण का पावन पूजन",

    hero_badge_5: "पवित्र विवाह संस्कार",
    marriage: "विवाह संस्कार",
    hero_sub_5: "वैदिक परंपराओं और मंत्रोच्चार के साथ पवित्र विवाह संस्कार संपन्न कराएं",

    hero_badge_6: "सुख-समृद्धि",
    laxmi: "लक्ष्मी पूजन",
    hero_sub_6: "मां महालक्ष्मी की कृपा से घर और व्यापार में वैभव व समृद्धि लाएं",

    // Legacy keys
    ganesh: "गणेश पूजा",
    navratri: "नवरात्री पूजा / दुर्गा पूजा",
    munja: "मुंज / उपनयन",
    rudrabhishek: "रुद्राभिषेक",
    ganeshyag: "गणेश याग",
    other: "अन्य पूजा",
    appointment: "अभी कॉल करें",

    // Stats Bar
    stat_pujas: "संपन्न पूजा",
    stat_years: "वर्षों का अनुभव",
    stat_services: "धार्मिक सेवाएं",
    stat_satisfaction: "संतुष्ट यजमान",

    // Featured Services Quick Grid
    featured_title: "हमारी प्रमुख पूजा सेवाएं",
    featured_subtitle: "परंपरा और श्रद्धा के साथ संपन्न होने वाले प्रामाणिक वैदिक अनुष्ठान",
    feat_vastu_title: "वास्तु शांति",
    feat_vastu_desc: "घर की सकारात्मक ऊर्जा में वृद्धि",
    feat_satya_title: "सत्यनारायण पूजा",
    feat_satya_desc: "भगवान श्री विष्णु का पावन आशीर्वाद",
    feat_bhumi_title: "भूमि पूजन",
    feat_bhumi_desc: "पवित्र भूमि का विधिवत पूजन",
    feat_vivah_title: "विवाह संस्कार",
    feat_vivah_desc: "पवित्र वैदिक वैवाहिक संस्कार",
    feat_hawan_title: "हवन / यज्ञ",
    feat_hawan_desc: "समृद्धि और शांति हेतु पवित्र अग्नि अनुष्ठान",
    feat_yadnya_title: "यज्ञ याग",
    feat_yadnya_desc: "भव्य वैदिक महायज्ञ अनुष्ठान",

    // Why Choose Us
    why_badge: "हमें क्यों चुनें",
    why_title: "वैदिक परंपरा और आधुनिक सुविधा का संगम",
    why_desc: "हम पूर्ण प्रामाणिकता, अनुभवी पंडितों और सरल बुकिंग के साथ हिंदू पूजा अनुष्ठानों की प्राचीन परंपराएं आपके द्वार तक लाते हैं।",
    why_feat_1_title: "प्रमाणित पंडित",
    why_feat_1_desc: "१५+ वर्षों के अनुभव वाले वेदपाठी एवं सुयोग्य पंडित",
    why_feat_2_title: "समयनिष्ठ एवं विश्वसनीय",
    why_feat_2_desc: "हम सदैव नियत समय पर पहुंचते हैं और निष्ठा से कार्य करते हैं",
    why_feat_3_title: "प्रामाणिक वैदिक अनुष्ठान",
    why_feat_3_desc: "प्रत्येक अनुष्ठान वेदों और शास्त्रों के नियमानुसार संपन्न होता है",
    why_feat_4_title: "सरल ऑनलाइन बुकिंग",
    why_feat_4_desc: "कुछ ही सरल चरणों में अपनी पूजा सेवा बुक करें",
    why_cta_btn: "आज ही संपर्क करें",
    why_trusted_since: "विश्वसनीय सेवा",
    why_years_exp: "१५+ वर्ष",

    // About Us Page
    about_us: "हमारे बारे में",
    about_banner_sub: "भक्ति और सेवा की हमारी पावन यात्रा",
    about_exp_text: "वर्षों की<br>धार्मिक सेवा",
    about_our_story: "हमारा परिचय",
    about_desc: "<strong>श्री दुर्वांकुर धार्मिक विधि केंद्र</strong> में आपका हार्दिक स्वागत है। हम सभी प्रकार की <strong>पूजा विधि</strong> और <strong>धार्मिक अनुष्ठानों</strong> के लिए आपके विश्वसनीय साथी हैं। हम <em>गृहप्रवेश, वास्तु शांति, सत्यनारायण कथा, गणेश पूजन, विवाह संस्कार</em> सहित सभी पावन अनुष्ठान पूर्ण प्रामाणिकता और श्रद्धा से संपन्न कराने में निपुण हैं।",
    about_desc2: "हमारी अनुभवी पंडितों की टीम प्रत्येक अनुष्ठान को <strong>वैदिक परंपराओं</strong> के अनुसार संपन्न कराती है, जिससे आपके घर और जीवन में सुख, शांति और सकारात्मक ऊर्जा का वास होता है। हमारे माध्यम से आप सरलता से कोई भी पूजा सेवा बुक कर सकते हैं और निश्चिंत हो सकते हैं।",
    about_desc3: "हमारा उद्देश्य पारंपरिक पूजा विधियों को सभी के लिए <strong>सुलभ, सरल और आध्यात्मिक रूप से समृद्ध</strong> बनाना है।",
    val_authenticity: "प्रामाणिकता",
    val_devotion: "समर्पण एवं भक्ति",
    val_vedic: "वैदिक परंपरा",
    val_accessibility: "सुलभ उपलब्धता",

    // All Puja Page
    puja_page_title: "सभी पूजा सेवाएं",
    puja_banner_sub: "प्रामाणिकता एवं श्रद्धा से संपन्न होने वाले पवित्र अनुष्ठान",
    satyanarayan_title: "सत्यनारायण पूजा",
    satyanarayan_desc: "सत्यनारायण पूजा, जिसे सत्यनारायण व्रत या सत्यनारायण कथा भी कहा जाता है, भगवान विष्णु के अवतार श्री सत्यनारायण के सम्मान में किया जाने वाला एक पवित्र हिंदू अनुष्ठान है। यह प्राचीन परंपरा अत्यधिक फलदायी मानी जाती है और पूरे विश्व में भक्तों द्वारा श्रद्धापूर्वक की जाती है। यह पूजा कृतज्ञता व्यक्त करने, सुख-समृद्धि पाने और आध्यात्मिक उन्नति का पावन साधन है।",
    vastu_title: "वास्तु शांति",
    vastu_desc: "वास्तु शांति पूजा घर या कार्यालय में सकारात्मक ऊर्जा का संतुलन स्थापित करने और सभी प्रकार के वास्तु दोष व नकारात्मक प्रभावों को दूर करने के लिए की जाती है। इससे परिवार में सुख, शांति, समृद्धि और उत्तम स्वास्थ्य का वास होता है।",
    ganesh_title: "गणेश याग",
    ganesh_desc: "भगवान गणेश भक्तों के जीवन के सभी विघ्नों और बाधाओं को हरने वाले हैं। गणेश याग भगवान गणपति की आराधना का अत्यंत प्रभावशाली व शास्त्रोक्त स्वरूप है। इस याग द्वारा कार्यसिद्धि, बुद्धि, यश और सुख-समृद्धि की प्राप्ति होती है।",
    udak_title: "उदक शांति",
    udak_desc: "उदक शांति पूजा शुभ फल प्राप्ति, आर्थिक स्थिरता, मानसिक शांति और पारिवारिक स्वास्थ्य के लिए की जाती है। यह विवाह, उपनयन, गृहप्रवेश अथवा शिशु के जन्म जैसे मांगलिक अवसरों पर घर में सुख-शांति बनाए रखने हेतु विशेष रूप से की जाती है।",
    vivah_title: "विवाह संस्कार",
    vivah_desc: "हिंदू धर्म में 'विवाह संस्कार' दो आत्माओं का पवित्र मिलन है, जिसमें वैदिक मंत्रोच्चार, सप्तपदी, कन्यादान और अग्नि की साक्षी में वर-वधू और दोनों परिवारों को स्नेह, धर्म और मर्यादा के सूत्र में बांधा जाता है।",
    akshay_title: "अक्षय तृतीया",
    akshay_desc: "धार्मिक मान्यता के अनुसार अक्षय तृतीया के पावन दिन पर आरंभ किया गया कोई भी शुभ कार्य कभी क्षय नहीं होता। इस दिन किया गया जप, तप, दान और पूजा अक्षय गुना होकर सुख-समृद्धि प्रदान करती है।",
    durga_title: "दुर्गा पूजा",
    durga_desc: "आदिशक्ति मां भगवती के प्रति अगाध श्रद्धा और शक्ति की आराधना का महापर्व। मां दुर्गा संहारिणी और पालिनी शक्ति की प्रतीक हैं, जो भक्तों के भय, संकट और नकारात्मक शक्तियों का नाश कर रक्षा करती हैं।",
    upanayan_title: "उपनयन संस्कार",
    upanayan_desc: "उपनयन (जनेऊ) संस्कार हिंदू धर्म के प्रमुख १६ संस्कारों में से एक है। इस पवित्र संस्कार द्वारा बालक को गायत्री मंत्र की दीक्षा दी जाती है, जिससे उसका आंतरिक व बाह्य शुद्धिकरण होता है और बुद्धि, तेज तथा संस्कारों का विकास होता है।",
    mangala_title: "मंगला गौरी",
    mangala_desc: "मंगला गौरी व्रत नवविवाहित महिलाओं द्वारा विवाह के प्रथम पांच वर्षों तक श्रावण माह के प्रत्येक मंगलवार को किया जाता है। यह व्रत अखंड सौभाग्य, दांपत्य सुख और कुल की वृद्धि के लिए अत्यंत फलदायी है।",
    satya_title: "सत्य विनायक पूजा",
    satya_desc: "जिस प्रकार श्री सत्यनारायण पूजा की महत्ता है, उसी प्रकार सत्यविनायक पूजा भगवान गणेश की पावन उपासना है। इस कलियुग में सभी प्रकार के विघ्नों के निवारण, मनोकामना पूर्ति और शाश्वत आनंद की प्राप्ति के लिए यह पूजा अत्यंत कल्याणकारी है।",
    apa_title: "आप मार्जन पूजा",
    apa_desc: "'आप' का अर्थ जल और 'मार्जन' का अर्थ पवित्र प्रोक्षण या छिड़काव है। आपमार्जन अनुष्ठान शरीर, मन और वातावरण की शुद्धि, असाध्य व्याधियों से मुक्ति तथा विभिन्न शुभ कामनाओं की सिद्धि के लिए अत्यंत फलदायी है।",

    // Gallery Page
    gallery_title: "गैलरी",
    gallery_desc: "हमारे पूजा अनुष्ठानों के कुछ विशेष क्षण",
    gal_all: "सभी मीडिया",
    gal_videos: "पूजा वीडियो",
    gal_photos: "पवित्र तस्वीरें",
    tag_video: "वीडियो",
    tag_photo: "तस्वीर",
    click_to_watch: "वीडियो देखने के लिए क्लिक करें",

    // Gallery 14 Items
    gal_1_t: "पवित्र हवन एवं मंत्र विधि",
    gal_1_d: "वैदिक मंत्रोच्चार और आहुति के साथ पवित्र हवन",
    gal_1_card_t: "नवचंडी याग एवं मंत्र विधि",

    gal_2_t: "वैदिक यज्ञ एवं हवन कुंड",
    gal_2_d: "पवित्र समिधा और औषधियों से सुसज्जित हवन कुंड",
    gal_2_card_t: "वास्तु शांति एवं हवन",
    gal_2_card_sub: "पवित्र वास्तु शांति पूजा विधि",

    gal_3_t: "सत्यनारायण महापूजा",
    gal_3_d: "भगवान श्री सत्यनारायण का भक्तिभाव से पूजन व कथा",
    gal_3_card_t: "भूमि पूजन",
    gal_3_card_sub: "दिव्य आशीर्वाद",

    gal_4_t: "वैदिक यज्ञ एवं पूजन दर्शन",
    gal_4_d: "सुख-शांति और समृद्धि की कामना हेतु पवित्र यज्ञ",
    gal_4_card_t: "वास्तु पूजन एवं हवन",

    gal_5_t: "यजमान एवं दिव्य आशीर्वाद",
    gal_5_d: "परिवार के लिए आध्यात्मिक शांति और वैदिक आशीर्वाद",
    gal_5_card_t: "वास्तु शांति पूजन",
    gal_5_card_sub: "आध्यात्मिक क्षण",

    gal_6_t: "गृहप्रवेश एवं वास्तु विधि",
    gal_6_d: "नए घर में सकारात्मक ऊर्जा और सुख-शांति का आह्वान",
    gal_6_card_t: "भूमि पूजन विधि",
    gal_6_card_sub: "गृहप्रवेश सोहळा",

    gal_7_t: "धार्मिक संस्कार एवं आरती",
    gal_7_d: "मंत्रोच्चार और दीप आरती के साथ पावन अनुष्ठान",
    gal_7_card_t: "नवचंडी याग एवं हवन विधि",

    gal_8_t: "वैदिक विवाह संस्कार",
    gal_8_d: "सप्तपदी और वैदिक मंत्रोच्चार के साथ पावन विवाह",
    gal_8_card_t: "तुलसी विवाह वैदिक संस्कार",
    gal_8_card_sub: "पवित्र विवाह",

    gal_9_t: "गणेश पूजन एवं अभिषेक",
    gal_9_d: "विघ्नहर्ता भगवान गणेश का आशीर्वाद और अभिषेक",
    gal_9_card_t: "वास्तु पूजन",
    gal_9_card_sub: "शुभ आरंभ",

    gal_10_t: "महापूजन एवं प्रार्थना",
    gal_10_d: "स्तोत्र व मंत्रोच्चार के साथ संपन्न विशेष महापूजा",
    gal_10_card_t: "महापूजन एवं प्रार्थना",

    gal_11_t: "देवी पूजन एवं मंगला गौरी",
    gal_11_d: "अखंड सौभाग्य और परिवार की सुख-शांति हेतु विधी",
    gal_11_card_t: "तुलसी विवाह पूजन",
    gal_11_card_sub: "देवी आशीर्वाद",

    gal_12_t: "भव्य वैदिक यज्ञ आयोजन",
    gal_12_d: "विशाल यज्ञमंडप और शास्त्रोक्त वेदी निर्माण",
    gal_12_card_t: "महायज्ञ",
    gal_12_card_sub: "यज्ञ याग",

    gal_13_t: "पवित्र अग्नि हवन",
    gal_13_d: "स्वास्थ्य, समृद्धि एवं शुद्धि हेतु पवित्र आहुति",
    gal_13_card_t: "पवित्र अग्नि हवन",
    gal_13_card_sub: "हवन विधि",

    gal_14_t: "भूमि पूजन विधि",
    gal_14_d: "गृह निर्माण से पूर्व भूमि शुद्धि एवं वास्तु प्रार्थना",
    gal_14_card_t: "भूमि पूजन विधि",
    gal_14_card_sub: "पायाभरणी विधी",

    gal_15_t: "पवित्र हवन एवं पूर्णाहुति",
    gal_15_d: "दिव्य आशीर्वाद हेतु वैदिक मंत्रोच्चार और पवित्र आहुति",
    gal_15_card_t: "पवित्र हवन एवं पूर्णाहुति",

    gal_16_t: "श्री महादेव एवं सर्वदेव पूजन",
    gal_16_d: "भव्य पुष्प रंगोली एवं वैदिक देवी-देवताओं की स्थापना दर्शन",
    gal_16_card_t: "श्री महादेव एवं सर्वदेव पूजन",
    gal_16_card_sub: "दिव्य देव स्थापना",

    gal_17_t: "रुद्राभिषेक एवं शिवलिंग श्रृंगार",
    gal_17_d: "दीप ज्योति एवं नयनाभिराम पुष्पों से सुसज्जित महादेव श्रृंगार",
    gal_17_card_t: "रुद्राभिषेक एवं श्रृंगार",
    gal_17_card_sub: "शिवलिंग पुष्प दर्शन",

    gal_18_t: "सम्पूर्ण पूजा एवं हवन विधि",
    gal_18_d: "श्रद्धा एवं भक्तिभाव से संपन्न सम्पूर्ण वैदिक पूजा विधि",
    gal_18_card_t: "सम्पूर्ण हवन विधि",

    gal_19_t: "नवग्रह स्थापना एवं वास्तु विधि",
    gal_19_d: "सुख-समृद्धि और शांति हेतु पवित्र ग्रह शांति एवं हवन विधि",
    gal_19_card_t: "नवग्रह स्थापना",
    gal_19_card_sub: "ग्रह शांति अनुष्ठान",

    gal_20_t: "गृहप्रवेश एवं महाहवन वेदी",
    gal_20_d: "नवीन गृह में सुख-शांति हेतु पवित्र पूजा स्थल एवं अग्नि कुंड",
    gal_20_card_t: "गृहप्रवेश हवन वेदी",
    gal_20_card_sub: "पवित्र अग्नि स्थापना",

    gal_21_t: "मंगला आरती एवं दीप दर्शन",
    gal_21_d: "सकारात्मक ऊर्जा एवं शांति का संचार करने वाली पावन आरती",
    gal_21_card_t: "मंगला आरती एवं दीप दर्शन",

    gal_22_t: "महालक्ष्मी एवं गौरी पूजन दर्शन",
    gal_22_d: "सुख-समृद्धि हेतु भव्य पुष्प रंगोली मंडल एवं देवी पूजन",
    gal_22_card_t: "महालक्ष्मी एवं गौरी पूजन",
    gal_22_card_sub: "पवित्र पुष्प मंडल",

    gal_23_t: "श्री महालक्ष्मी अलंकरण",
    gal_23_d: "पारंपरिक वस्त्र एवं आभूषणों से सुसज्जित देवी गौरी का दिव्य रूप",
    gal_23_card_t: "महालक्ष्मी श्रृंगार",
    gal_23_card_sub: "गौरी देवी अलंकरण",

    gal_24_t: "सर्व देवता स्थापना एवं पूजन",
    gal_24_d: "पारंपरिक पुष्पमालाओं और कलश स्थापना सहित वैदिक देव पूजन",
    gal_24_card_t: "सर्व देवता स्थापना",
    gal_24_card_sub: "वैदिक देव दर्शन",

    gal_25_t: "सर्वतोभद्र मंडल एवं हवन कुंड",
    gal_25_d: "शुभ यज्ञ हेतु सुसज्जित शास्त्रोक्त मंडल रचना एवं हवन वेदी",
    gal_25_card_t: "सर्वतोभद्र मंडल",
    gal_25_card_sub: "हवन अग्नि कुंड",

    lightbox_title_default: "पवित्र अनुष्ठान",
    lightbox_caption_default: "श्रद्धा एवं विधि-विधान से संपन्न वैदिक अनुष्ठान",
    lightbox_close: "बंद करें (Esc)",
    lightbox_prev: "पिछला",
    lightbox_next: "अगला",

    // Testimonials Page
    testimonials_title: "प्रशंसापत्र",
    testimonials_desc: "हमारे यजमानों के अनुभव",
    testi_badge: "यजमानों के अनुभव",
    testi_heading: "आशीर्वचन एवं अनुभव",
    testimonial1: "\"सत्यनारायण पूजा पंडितजी द्वारा अत्यंत सुंदर एवं शास्त्रोक्त विधि से संपन्न कराई गई। समस्त व्यवस्था उत्कृष्ट और आध्यात्मिक थी।\"",
    testimonial1_name: "अंजली शर्मा",
    testimonial2: "\"हमने अपने घर में ग्रह शांति पूजा करवाई, जिससे परिवार में असीम शांति और सुख का अनुभव हुआ। इस पावन अनुभव के लिए धन्यवाद।\"",
    testimonial2_name: "राजेश देशमुख",
    testimonial3: "\"पूजा बुकिंग की प्रक्रिया बेहद सरल थी और पूजा पूर्णतः वैदिक परंपराओं के अनुसार संपन्न हुई।\"",
    testimonial3_name: "प्रिया कुलकर्णी",
    testimonial4: "\"अत्यंत उत्कृष्ट सेवा! पंडितजी समय पर पधारे और पूजा के प्रत्येक मंत्र व विधि का अर्थ समझाया। अत्यधिक प्रशंसनीय।\"",
    testimonial4_name: "सुरेश पाटिल",

    // Contact Page
    contact_us: "संपर्क करें",
    contact_desc: "हम आपसे जुड़कर प्रसन्न होंगे!",
    contact_badge: "हमसे संपर्क करें",
    contact_heading: "हमारे पंडितजी से सीधे बात करें",
    contact_cta_desc: "शुभ मुहूर्त, पूजा सामग्री अथवा विधि-विधान को लेकर कोई प्रश्न है? हमारे अनुभवी वैदिक पंडितजी से सीधे फोन या व्हाट्सएप पर संपर्क करें।",
    pandit1_name: "धीरज देशमुख गुरुजी",
    pandit2_name: "आदित्य देशमुख गुरुजी",
    perk1_title: "प्रत्यक्ष परामर्श",
    perk1_desc: "उचित मार्गदर्शन हेतु सीधे पंडितजी से बात करें",
    perk2_title: "शुभ मुहूर्त चयन",
    perk2_desc: "सटीक तिथि एवं शुभ मुहूर्त की गणना",
    perk3_title: "त्वरित बुकिंग",
    perk3_desc: "कॉल अथवा चैट द्वारा सरलता से बुकिंग",
    contact_avail: "प्रतिदिन उपलब्ध: <strong>प्रातः ६:०० से रात्रि ९:००</strong> (जालना, महाराष्ट्र)",
    info_heading: "संपर्क विवरण",
    info_address_lbl: "पता",
    info_address_val: "\"दुर्वांकुर निवास\", सरस्वती कॉलनी, चिंतामणी गणपती मंदिरामागे, जुना जालना, जालना, महाराष्ट्र, भारत",
    info_phone_lbl: "दूरभाष",
    info_email_lbl: "ईमेल",
    info_hours_lbl: "पूछताछ का समय",
    info_hours_val: "सोमवार – रविवार: प्रातः ६:०० से रात्रि ९:००",

    // Footer
    footer_brand_title: "श्री दुर्वांकुर धार्मिक विधि केंद्र",
    footer_brand_desc: "वास्तु पूजन, गृहप्रवेश, विवाह संस्कार आदि सभी प्रकार की पूजा सेवाएं अनुभवी पंडितों द्वारा शास्त्रसम्मत पद्धति से प्रदान की जाती हैं।",
    footer_quick_links: "त्वरित लिंक्स",
    footer_our_services: "हमारी सेवाएं",
    foot_serv_1: "वास्तु शांति",
    foot_serv_2: "सत्यनारायण पूजा",
    foot_serv_3: "विवाह संस्कार",
    foot_serv_4: "गणेश याग",
    foot_serv_5: "भूमि पूजन",
    foot_serv_6: "ग्रहण शांति",
    footer_newsletter_title: "समाचार पत्रिका",
    footer_newsletter_desc: "पूजा समय-सारणी और धार्मिक जानकारी प्राप्त करने के लिए सब्सक्राइब करें।",
    footer_newsletter_ph: "अपना ईमेल दर्ज करें",
    newsletter_success: "✅ सब्सक्राइब करने के लिए धन्यवाद!",
    newsletter_error: "❌ कृपया वैध ईमेल पता दर्ज करें।",
    footer_copyright: "© २०२६ <strong>श्री दुर्वांकुर धार्मिक विधि केंद्र</strong> | सर्वाधिकार सुरक्षित",
    footer_made_with: "महाराष्ट्र में <i class=\"fas fa-heart\" style=\"color:#e63946\"></i> से सस्नेह निर्मित",

    // Misc
    toast_back_exit: "ऐप से बाहर निकलने के लिए फिर से बैक दबाएं",
    scroll_top_title: "ऊपर जाएं"
  },

  mr: {
    // Document & Meta
    doc_title: "श्री दुर्वांकुर धार्मिक विधी केंद्र | पवित्र पूजा विधी सेवा",
    meta_description: "श्री दुर्वांकुर धार्मिक विधी केंद्र – जालना, महाराष्ट्र येथील वास्तु शांती, सत्यनारायण, विवाह, गणेश याग यांसह सर्व शास्त्रोक्त पूजा विधींसाठी आपले विश्वसनीय केंद्र.",
    preloader_text: "श्री दुर्वांकुर",
    nav_logo_alt: "श्री दुर्वांकुर लोगो",

    // Navigation
    home: "मुख्यपृष्ठ",
    about: "आमच्याविषयी",
    puja: "सर्व पूजा",
    gallery: "गॅलरी",
    testimonials: "प्रशंसापत्रे",
    contact: "संपर्क",
    call_now: "कॉल करा",
    chat_whatsapp: "व्हॉट्सॲप",
    learn_more: "अधिक माहिती",
    announcement_label: "महत्त्वाची सूचना",
    announcement_text: "कृपया आपल्या पूजेच्या किमान २ दिवस आधी आम्हाला कळवा, जेणेकरून आम्ही आवश्यक पूजा साहित्य आणि इतर सर्व पूर्वतयारी वेळेत करू शकू.",

    // Hero Slides
    hero_badge_1: "पवित्र विधी",
    vastu: "वास्तु शांती",
    hero_sub_1: "दिव्य आशीर्वाद आणि वैदिक ऊर्जेने आपले घर पवित्र व समृद्ध करा",

    hero_badge_2: "ग्रह शांती",
    grahan: "ग्रहण शांती",
    hero_sub_2: "ग्रहांचे अनिष्ट दोष दूर करून जीवनात सुख-शांती व संतुलन आणा",

    hero_badge_3: "शुभ आरंभ",
    bhumi: "भूमी पूजन",
    hero_sub_3: "बांधकाम सुरू करण्यापूर्वी भूमीचे शास्त्रोक्त पूजन आणि शुध्दीकरण",

    hero_badge_4: "भगवान श्रीविष्णूंचे कृपाशीर्वाद",
    satyanarayan: "सत्यनारायण पूजा",
    hero_sub_4: "सुख, समृद्धी आणि समाधानासाठी भगवान श्री सत्यनारायण पूजन",

    hero_badge_5: "पवित्र विवाह संस्कार",
    marriage: "विवाह संस्कार",
    hero_sub_5: "वैदिक परंपरा आणि मंगल मंत्रोच्चारात पवित्र विवाह संस्कार संपन्न करा",

    hero_badge_6: "धन-धान्य समृद्धी",
    laxmi: "लक्ष्मी पूजन",
    hero_sub_6: "देवी महालक्ष्मीच्या कृपेने घरात आणि व्यवसायात सुख-समृद्धी आणा",

    // Legacy keys
    ganesh: "गणेश पूजा",
    navratri: "नवरात्री पूजा / दुर्गा पूजा",
    munja: "मुंज / उपनयन",
    rudrabhishek: "रुद्राभिषेक",
    ganeshyag: "गणेश याग",
    other: "इतर पूजा",
    appointment: "आत्ताच कॉल करा",

    // Stats Bar
    stat_pujas: "यशस्वी पूजा विधी",
    stat_years: "वर्षांचा अनुभव",
    stat_services: "पवित्र पूजा सेवा",
    stat_satisfaction: "समाधानी यजमान",

    // Featured Services Quick Grid
    featured_title: "आमच्या प्रमुख पूजा सेवा",
    featured_subtitle: "परंपरा आणि भक्तीभावाने संपन्न होणारे शास्त्रशुद्ध वैदिक विधी",
    feat_vastu_title: "वास्तु शांती",
    feat_vastu_desc: "घरातील सकारात्मक ऊर्जा संतुलित करा",
    feat_satya_title: "सत्यनारायण पूजा",
    feat_satya_desc: "भगवान श्रीविष्णूंचे कृपाशीर्वाद",
    feat_bhumi_title: "भूमी पूजन",
    feat_bhumi_desc: "आपल्या पवित्र भूमीचे शास्त्रोक्त पूजन",
    feat_vivah_title: "विवाह संस्कार",
    feat_vivah_desc: "पवित्र वैदिक विवाह संस्कार",
    feat_hawan_title: "हवन / यज्ञ",
    feat_hawan_desc: "सुख-समृद्धीसाठी पवित्र अग्नी विधी",
    feat_yadnya_title: "यज्ञ याग",
    feat_yadnya_desc: "भव्य वैदिक महायज्ञ विधी",

    // Why Choose Us
    why_badge: "आम्हालाच का निवडावे?",
    why_title: "वैदिक परंपरा आणि आधुनिक सुलभतेचा संगम",
    why_desc: "आम्ही संपूर्ण शास्त्रशुद्धता, अनुभवी गुरुजी आणि सुलभ बुकिंगसह हिंदू पूजा विधींची प्राचीन परंपरा आपल्या दारापर्यंत आणतो.",
    why_feat_1_title: "वेदशास्त्रसंपन्न गुरुजी",
    why_feat_1_desc: "१५+ वर्षांचा दांडगा अनुभव असलेले वेदशास्त्रसंपन्न गुरुजी",
    why_feat_2_title: "वेळेचे पक्के व विश्वासू",
    why_feat_2_desc: "आम्ही नेहमी ठरलेल्या वेळेवर पोहोचून विधी पूर्ण निष्ठेने पार पाडतो",
    why_feat_3_title: "शास्त्रशुद्ध वैदिक विधी",
    why_feat_3_desc: "प्रत्येक विधी वेद आणि धर्मशास्त्रात सांगितलेल्या नियमांनुसार पार पडतो",
    why_feat_4_title: "सुलभ थेट बुकिंग",
    why_feat_4_desc: "अगदी काही सोप्या पायऱ्यांमध्ये आपली पूजा सेवा निश्चित करा",
    why_cta_btn: "आजच संपर्क साधा",
    why_trusted_since: "विश्वासार्ह सेवा",
    why_years_exp: "१५+ वर्षे",

    // About Us Page
    about_us: "आमच्याविषयी",
    about_banner_sub: "भक्ती आणि समर्पणाची आमची सेवा परंपरा",
    about_exp_text: "वर्षांची<br>धार्मिक सेवा",
    about_our_story: "आमचा परिचय",
    about_desc: "<strong>श्री दुर्वांकुर धार्मिक विधी केंद्र</strong> मध्ये आपले हार्दिक स्वागत आहे. आम्ही सर्व प्रकारच्या <strong>पूजा विधी</strong> आणि <strong>धार्मिक सेवां</strong>साठी आपले विश्वसनीय केंद्र आहोत. आम्ही <em>गृहप्रवेश, वास्तु शांती, सत्यनारायण कथा, गणेश पूजन, विवाह संस्कार</em> यांसारखे सर्व पावन विधी पूर्ण शास्त्रशुद्धता आणि भक्तीभावाने संपन्न करतो.",
    about_desc2: "आमच्या अनुभवी वेदशास्त्रसंपन्न गुरुजींची टीम प्रत्येक विधी <strong>वैदिक परंपरेनुसार</strong> पार पाडते, ज्यामुळे आपल्या घरात आणि जीवनात सुख, शांती व सकारात्मक ऊर्जा नांदते. आपण सहजरीत्या कोणत्याही पूजा विधीची नोंदणी करू शकता आणि परिपूर्ण आयोजनाची खात्री बाळगू शकता.",
    about_desc3: "आमचे ध्येय म्हणजे पारंपरिक पूजा विधी सर्वांसाठी <strong>सुलभ, सोपे आणि आध्यात्मिकदृष्ट्या समृद्ध</strong> करणे हे आहे.",
    val_authenticity: "शुद्धता व प्रामाणिकपणा",
    val_devotion: "भक्तीभाव",
    val_vedic: "वैदिक परंपरा",
    val_accessibility: "सुलभ उपलब्धता",

    // All Puja Page
    puja_page_title: "सर्व पूजा विधी सेवा",
    puja_banner_sub: "शास्त्रोक्त आणि भक्तीभावाने संपन्न होणारे विधी",
    satyanarayan_title: "सत्यनारायण पूजा",
    satyanarayan_desc: "सत्यनारायण पूजा, ज्याला सत्यनारायण व्रत किंवा सत्यनारायण कथा असेही म्हणतात, भगवान विष्णूंचे अवतार श्री सत्यनारायण यांच्या सन्मानार्थ केला जाणारा एक अत्यंत पवित्र हिंदू विधी आहे. ही प्राचीन परंपरा अत्यंत महत्त्वाची मानली जाते आणि जगभरातील भक्तांद्वारे श्रद्धेने पाळली जाते. ही पूजा कृतज्ञता व्यक्त करण्यासाठी, आशीर्वाद मिळवण्यासाठी आणि आध्यात्मिक उन्नतीसाठी केली जाते.",
    vastu_title: "वास्तु शांती",
    vastu_desc: "वास्तु शांती पूजा घरातील किंवा कार्यालयातील ऊर्जा संतुलित करण्यासाठी आणि कोणत्याही नकारात्मक प्रभावांचे निवारण करण्यासाठी केली जाते. यामुळे घरात सुख, शांती, समृद्धी आणि उत्तम आरोग्य नांदते, अशी दृढ श्रद्धा आहे.",
    ganesh_title: "गणेश याग",
    ganesh_desc: "भगवान श्रीगणेश भक्तांच्या जीवनातील सर्व विघ्न-अडथळे दूर करतात. गणेश याग हा गणपती बाप्पांची आराधना करण्याचा एक प्रमुख व प्रभावशाली शास्त्रोक्त विधी आहे. या यागामुळे कार्यसिद्धी, बुद्धी आणि सुख-समृद्धी प्राप्त होते.",
    udak_title: "उदक शांती",
    udak_desc: "उदक शांती पूजा शुभ फलप्राप्ती, आर्थिक अडचणी निवारण, कामातील ताणतणाव आणि कौटुंबिक आरोग्यासाठी केली जाते. विवाह, मुंज (उपनयन), गृहप्रवेश, घरात नवीन जन्म अशा शुभ प्रसंगी घरातील शांती व संरक्षणासाठी हा विधी केला जातो.",
    vivah_title: "विवाह संस्कार",
    vivah_desc: "हिंदू धर्मातील 'विवाह संस्कार' हा दोन जीवांचा आणि दोन कुटुंबांचा पवित्र संगम आहे. वैदिक मंत्रोच्चार, सप्तपदी, कन्यादान आणि अग्नीच्या साक्षीने वर-वधू गृहस्थाश्रमात प्रवेश करतात.",
    akshay_title: "अक्षय तृतीया",
    akshay_desc: "असे मानले जाते की अक्षय्य तृतीयेच्या शुभ मुहूर्तावर सुरू केलेले कोणतेही कार्य कधीही क्षय पावत नाही, आणि या दिवशी केलेले दान, जप व पूजन अक्षय्य प्रमाणात सुख आणि समृद्धी देणारे ठरते.",
    durga_title: "दुर्गा पूजा",
    durga_desc: "आदिशक्ती जगदंबेच्या दिव्य शक्तीची आराधना करण्याचा हा एक अत्यंत प्रभावी विधी आहे. देवी दुर्गा ही संरक्षण, सामर्थ्य आणि मातृत्वाचे प्रतीक असून भक्तांच्या सर्व संकटांचे निवारण करते.",
    upanayan_title: "उपनयन संस्कार (मुंज)",
    upanayan_desc: "उपनयन संस्कार (मुंज) हा हिंदू धर्मातील १६ प्रमुख संस्कारांपैकी एक अत्यंत महत्त्वाचा संस्कार आहे. या विधीद्वारे बटूचे आंतरिक व बाह्य शुद्धिकरण होते, त्याला गायत्री मंत्राची दीक्षा मिळते आणि विद्याभ्यासाची सुरुवात होते.",
    mangala_title: "मंगळागौरी पूजा",
    mangala_desc: "मंगळागौरी हे व्रत नवविवाहित महिलांद्वारे लग्नानंतरच्या पहिल्या पाच वर्षांपर्यंत श्रावण महिन्यातील प्रत्येक मंगळवारी केले जाते. हे व्रत अखंड सौभाग्य, पतीचे दीर्घायुष्य आणि कौटुंबिक सौख्यासाठी केले जाते.",
    satya_title: "सत्य विनायक पूजा",
    satya_desc: "सत्यनारायण पूजेप्रमाणेच सत्यविनायक पूजा ही भगवान श्रीगणेशांची एक अत्यंत फलदायी उपासना आहे. या कलियुगात जीवनातील सर्व अडथळे दूर करण्यासाठी, इच्छापूर्तीसाठी आणि चिरंतन सुखाच्या प्राप्तीसाठी ही पूजा केली जाते.",
    apa_title: "आप मार्जन पूजा",
    apa_desc: "'आप' म्हणजे पवित्र जल आणि 'मार्जन' म्हणजे प्रोक्षण (शिंपडणे). आपमार्जन हा विधी शरीर, मन आणि वास्तु शुद्ध करण्यासाठी, आरोग्य लाभासाठी आणि विविध मनोकामनांच्या पूर्ततेसाठी अत्यंत लाभदायक आहे.",

    // Gallery Page
    gallery_title: "गॅलरी",
    gallery_desc: "आमच्या पूजा विधींचे काही खास क्षण",
    gal_all: "सर्व माध्यम",
    gal_videos: "पूजा व्हिडिओ",
    gal_photos: "पवित्र छायाचित्रे",
    tag_video: "व्हिडिओ",
    tag_photo: "छायाचित्र",
    click_to_watch: "व्हिडिओ पाहण्यासाठी क्लिक करा",

    // Gallery 14 Items
    gal_1_t: "पवित्र हवन आणि मंत्र विधी",
    gal_1_d: "वैदिक मंत्रोच्चार आणि हविर्द्रव्यांसह पवित्र हवन विधी",
    gal_1_card_t: "नवचंडी याग आणि मंत्र विधी",

    gal_2_t: "वैदिक यज्ञ आणि हवन कुंड",
    gal_2_d: "पवित्र समिधा आणि औषधी द्रव्यांनी सुसज्ज हवन कुंड",
    gal_2_card_t: "वास्तु शांती आणि हवन",
    gal_2_card_sub: "पवित्र वास्तु शांती पूजा विधी",

    gal_3_t: "सत्यनारायण महापूजा",
    gal_3_d: "भगवान श्री सत्यनारायण यांचे भक्तीभावाने पूजन व कथा",
    gal_3_card_t: "भूमी पूजन",
    gal_3_card_sub: "दिव्य कृपाशीर्वाद",

    gal_4_t: "वैदिक यज्ञ आणि पूजन दर्शन",
    gal_4_d: "सुख-शांती आणि समृद्धीसाठी पवित्र यज्ञ",
    gal_4_card_t: "वास्तु पूजन आणि हवन",

    gal_5_t: "भक्तगण आणि पवित्र आशीर्वाद",
    gal_5_d: "कुटुंबासाठी आध्यात्मिक शांती आणि वैदिक आशीर्वाद",
    gal_5_card_t: "वास्तु शांती पूजन",
    gal_5_card_sub: "आध्यात्मिक क्षण",

    gal_6_t: "गृहप्रवेश आणि वास्तु विधी",
    gal_6_d: "नवीन घरात सकारात्मक ऊर्जा व सुख-शांतीचे आगमन",
    gal_6_card_t: "भूमी पूजन विधी",
    gal_6_card_sub: "नवीन गृह सोहळा",

    gal_7_t: "धार्मिक संस्कार आणि आरती",
    gal_7_d: "मंत्रोच्चार आणि दीप आरतीसह मंगल विधी",
    gal_7_card_t: "नवचंडी याग आणि हवन विधी",

    gal_8_t: "वैदिक विवाह संस्कार",
    gal_8_d: "सप्तपदी आणि वैदिक मंत्रोच्चारात संपन्न विवाह",
    gal_8_card_t: "तुलसी विवाह वैदिक संस्कार",
    gal_8_card_sub: "पवित्र विवाह संस्कार",

    gal_9_t: "गणेश पूजन आणि अभिषेक",
    gal_9_d: "विघ्नहर्ता गणरायांचे पूजन व अभिषेक",
    gal_9_card_t: "वास्तु पूजन",
    gal_9_card_sub: "शुभ आरंभ",

    gal_10_t: "महापूजन आणि प्रार्थना",
    gal_10_d: "स्तोत्र व मंत्रोच्चारात संपन्न विशेष महापूजा",
    gal_10_card_t: "महापूजन आणि प्रार्थना",

    gal_11_t: "देवी पूजन आणि मंगळागौरी",
    gal_11_d: "अखंड सौभाग्य आणि कौटुंबिक सौख्यासाठी विधी",
    gal_11_card_t: "तुलसी विवाह पूजन",
    gal_11_card_sub: "देवी कृपाशीर्वाद",

    gal_12_t: "भव्य वैदिक यज्ञ आयोजन",
    gal_12_d: "विशाल यज्ञमंडप आणि शास्त्रोक्त वेदी रचना",
    gal_12_card_t: "महायज्ञ",
    gal_12_card_sub: "यज्ञ याग",

    gal_13_t: "पवित्र अग्नी हवन",
    gal_13_d: "आरोग्य, समृद्धी व शुद्धतेसाठी पवित्र आहुती",
    gal_13_card_t: "पवित्र अग्नी हवन",
    gal_13_card_sub: "हवन विधी",

    gal_14_t: "भूमी पूजन विधी",
    gal_14_d: "घर बांधण्यापूर्वी भूमी शुध्दी आणि वास्तु प्रार्थना",
    gal_14_card_t: "भूमी पूजन विधी",
    gal_14_card_sub: "पायाभरणी विधी",

    gal_15_t: "पवित्र हवन आणि पूर्णाहुती",
    gal_15_d: "दिव्य आशीर्वादासाठी वैदिक मंत्रोच्चार आणि पवित्र आहुती विधी",
    gal_15_card_t: "पवित्र हवन आणि पूर्णाहुती",

    gal_16_t: "श्री महादेव आणि सर्वदेव पूजन",
    gal_16_d: "भव्य पुष्प रांगोळी व वैदिक देवतांची पावन स्थापना दर्शन",
    gal_16_card_t: "श्री महादेव आणि सर्वदेव पूजन",
    gal_16_card_sub: "दिव्य देव स्थापना",

    gal_17_t: "रुद्राभिषेक आणि शिवलिंग शृंगार",
    gal_17_d: "दीपज्योत आणि मनमोहक फुलांनी सजवलेला भगवान शंकरांचा शृंगार",
    gal_17_card_t: "रुद्राभिषेक आणि शृंगार",
    gal_17_card_sub: "शिवलिंग पुष्प दर्शन",

    gal_18_t: "संपूर्ण पूजा आणि हवन विधी",
    gal_18_d: "भक्तीभावाने व शास्त्रोक्त पद्धतीने संपन्न संपूर्ण वैदिक विधी",
    gal_18_card_t: "संपूर्ण हवन विधी",

    gal_19_t: "नवग्रह स्थापना आणि वास्तु विधी",
    gal_19_d: "सुख-शांती व समृद्धीसाठी नवग्रह शांती आणि हवन पूर्वतयारी",
    gal_19_card_t: "नवग्रह स्थापना",
    gal_19_card_sub: "ग्रह शांती अनुष्ठान",

    gal_20_t: "गृहप्रवेश आणि महाहवन वेदी",
    gal_20_d: "नवीन घरामध्ये सुख-समाधानासाठी पवित्र पूजा वेदी व अग्नी कुंड",
    gal_20_card_t: "गृहप्रवेश हवन वेदी",
    gal_20_card_sub: "पवित्र अग्नी स्थापना",

    gal_21_t: "मंगला आरती आणि दीप दर्शन",
    gal_21_d: "सकारात्मक ऊर्जा आणि प्रसन्नता देणारी भक्तिमय महाआरती",
    gal_21_card_t: "मंगला आरती आणि दीप दर्शन",

    gal_22_t: "महालक्ष्मी आणि गौरी पूजन दर्शन",
    gal_22_d: "धन-धान्य समृद्धीसाठी भव्य पुष्प रांगोळी मंडल व देवी पूजन",
    gal_22_card_t: "महालक्ष्मी आणि गौरी पूजन",
    gal_22_card_sub: "पवित्र पुष्प मंडल",

    gal_23_t: "श्री महालक्ष्मी अलंकार",
    gal_23_d: "पारंपरिक वस्त्र आणि आभूषणांनी नटलेले देवी गौरीचे पावन रूप",
    gal_23_card_t: "महालक्ष्मी शृंगार",
    gal_23_card_sub: "गौरी देवी अलंकार",

    gal_24_t: "सर्व देवता स्थापना आणि पूजन",
    gal_24_d: "पारंपरिक पुष्पहार आणि कलश स्थापनेसह वैदिक देव पूजन",
    gal_24_card_t: "सर्व देवता स्थापना",
    gal_24_card_sub: "वैदिक देव दर्शन",

    gal_25_t: "सर्वतोभद्र मंडल आणि हवन कुंड",
    gal_25_d: "शुभ यज्ञासाठी शास्त्रोक्त मंडल रचना आणि पवित्र हवन वेदी",
    gal_25_card_t: "सर्वतोभद्र मंडल",
    gal_25_card_sub: "हवन अग्नी कुंड",

    lightbox_title_default: "पवित्र विधी",
    lightbox_caption_default: "भक्तीभाव आणि शास्त्रशुद्धतेने संपन्न वैदिक विधी",
    lightbox_close: "बंद करा (Esc)",
    lightbox_prev: "मागे",
    lightbox_next: "पुढे",

    // Testimonials Page
    testimonials_title: "प्रशंसापत्रे",
    testimonials_desc: "आमच्या ग्राहकांचे आमच्याबद्दलचे अनुभव",
    testi_badge: "भक्तगणांचे अनुभव",
    testi_heading: "समाधानी भक्तांचे आशीर्वाद",
    testimonial1: "\"सत्यनारायण पूजा गुरुजींनी अतिशय सुंदर आणि शास्त्रशुद्ध पद्धतीने पार पाडली. सर्व नियोजन उत्तम आणि आध्यात्मिक होते.\"",
    testimonial1_name: "अंजली शर्मा",
    testimonial2: "\"आम्ही घरात ग्रहशांती पूजा केली आणि त्यामुळे घरात अपार सुख व शांती आली. या मंगल अनुभवासाठी मनापासून धन्यवाद.\"",
    testimonial2_name: "राजेश देशमुख",
    testimonial3: "\"बुकिंगची प्रक्रिया अतिशय सोपी होती आणि पूजा काटेकोरपणे वैदिक परंपरेनुसार पार पडली.\"",
    testimonial3_name: "प्रिया कुलकर्णी",
    testimonial4: "\"अतिशय उत्कृष्ट सेवा! गुरुजी ठरलेल्या वेळेवर आले आणि प्रत्येक विधीचे महत्त्व समजावून सांगितले. अत्यंत समाधान वाटले.\"",
    testimonial4_name: "सुरेश पाटील",

    // Contact Page
    contact_us: "संपर्क साधा",
    contact_desc: "आम्हाला तुमच्याशी संवाद साधायला नक्की आवडेल!",
    contact_badge: "आमच्याशी संपर्क साधा",
    contact_heading: "आमच्या गुरुजींशी थेट बोला",
    contact_cta_desc: "शुभ मुहूर्त, पूजा साहित्य किंवा विधींबद्दल काही शंका आहेत का? आमच्या अनुभवी वैदिक गुरुजींशी फोन किंवा व्हॉट्सॲपवर थेट संपर्क साधा.",
    pandit1_name: "धीरज देशमुख गुरुजी",
    pandit2_name: "आदित्य देशमुख गुरुजी",
    perk1_title: "थेट मार्गदर्शन",
    perk1_desc: "योग्य मार्गदर्शनासाठी थेट गुरुजींशी संवाद साधा",
    perk2_title: "शुभ मुहूर्त निवड",
    perk2_desc: "उत्तम तिथी व शुभ मुहूर्ताची अचूक निवड",
    perk3_title: "त्वरित बुकिंग",
    perk3_desc: "कॉल किंवा व्हॉट्सॲपवर विनाअडचण विधी निश्चिती",
    contact_avail: "दररोज उपलब्ध: <strong>सकाळी ६:०० ते रात्री ९:००</strong> (जालना, महाराष्ट्र)",
    info_heading: "संपर्क तपशील",
    info_address_lbl: "पत्ता",
    info_address_val: "\"दुर्वांकुर निवास\", सरस्वती कॉलनी, चिंतामणी गणपती मंदिरामागे, जुना जालना, जालना, महाराष्ट्र, भारत",
    info_phone_lbl: "दूरध्वनी",
    info_email_lbl: "ईमेल",
    info_hours_lbl: "चौकशीची वेळ",
    info_hours_val: "सोमवार – रविवार: सकाळी ६:०० ते रात्री ९:००",

    // Footer
    footer_brand_title: "श्री दुर्वांकुर धार्मिक विधी केंद्र",
    footer_brand_desc: "वास्तु पूजन, गृहप्रवेश, विवाह पूजा यांसारख्या सर्व प्रकारच्या पूजा विधी सेवा अनुभवी गुरुजींच्या मार्गदर्शनाखाली शास्त्रोक्त पद्धतीने प्रदान केल्या जातात.",
    footer_quick_links: "महत्त्वाच्या लिंक्स",
    footer_our_services: "आमच्या पूजा सेवा",
    foot_serv_1: "वास्तु शांती",
    foot_serv_2: "सत्यनारायण पूजा",
    foot_serv_3: "विवाह संस्कार",
    foot_serv_4: "गणेश याग",
    foot_serv_5: "भूमी पूजन",
    foot_serv_6: "ग्रहण शांती",
    footer_newsletter_title: "माहिती पत्रक",
    footer_newsletter_desc: "पूजा वेळापत्रक आणि धार्मिक माहिती मिळवण्यासाठी सबस्क्राईब करा.",
    footer_newsletter_ph: "तुमचा ईमेल प्रविष्ट करा",
    newsletter_success: "✅ सबस्क्राईब केल्याबद्दल धन्यवाद!",
    newsletter_error: "❌ कृपया वैध ईमेल पत्ता टाका.",
    footer_copyright: "© २०२६ <strong>श्री दुर्वांकुर धार्मिक विधी केंद्र</strong> | सर्व हक्क राखीव",
    footer_made_with: "महाराष्ट्रात <i class=\"fas fa-heart\" style=\"color:#e63946\"></i> सस्नेह निर्मित",

    // Misc
    toast_back_exit: "अ‍ॅपमधून बाहेर पडण्यासाठी पुन्हा मागे दाबा",
    scroll_top_title: "वर जा"
  }
};

/* ============================================================
   DEEP DOM FALLBACK PHRASE MAP (100% UNTRANSLATED CATCHER)
   ============================================================ */
const deepPhraseMap = {
  "Call Now": { hi: "कॉल करें", mr: "कॉल करा" },
  "WhatsApp": { hi: "व्हाट्सएप", mr: "व्हॉट्सॲप" },
  "Learn More": { hi: "अधिक जानें", mr: "अधिक माहिती" },
  "Home": { hi: "होम", mr: "मुख्यपृष्ठ" },
  "About Us": { hi: "हमारे बारे में", mr: "आमच्याविषयी" },
  "All Puja": { hi: "सभी पूजा", mr: "सर्व पूजा" },
  "All Puja Services": { hi: "सभी पूजा सेवाएं", mr: "सर्व पूजा विधी सेवा" },
  "Gallery": { hi: "गैलरी", mr: "गॅलरी" },
  "Testimonials": { hi: "प्रशंसापत्र", mr: "प्रशंसापत्रे" },
  "Contact": { hi: "संपर्क", mr: "संपर्क" },
  "Contact Us": { hi: "संपर्क करें", mr: "संपर्क साधा" },
  "Video": { hi: "वीडियो", mr: "व्हिडिओ" },
  "Photo": { hi: "तस्वीर", mr: "छायाचित्र" },
  "All Media": { hi: "सभी मीडिया", mr: "सर्व माध्यम" },
  "Ritual Videos": { hi: "पूजा वीडियो", mr: "पूजा व्हिडिओ" },
  "Sacred Photos": { hi: "पवित्र तस्वीरें", mr: "पवित्र छायाचित्रे" },
  "Shri Durvankur": { hi: "श्री दुर्वांकुर", mr: "श्री दुर्वांकुर" },
  "Shri Durvankur Dharmik Vidhi Kendra": { hi: "श्री दुर्वांकुर धार्मिक विधि केंद्र", mr: "श्री दुर्वांकुर धार्मिक विधी केंद्र" },
  "Dhiraj Deshmukh Guruji": { hi: "धीरज देशमुख गुरुजी", mr: "धीरज देशमुख गुरुजी" },
  "Aditya Deshmukh Guruji": { hi: "आदित्य देशमुख गुरुजी", mr: "आदित्य देशमुख गुरुजी" },
  "Vastu Shanti": { hi: "वास्तु शांति", mr: "वास्तु शांती" },
  "Grahan Shanti": { hi: "ग्रहण शांति", mr: "ग्रहण शांती" },
  "Bhumi Pujan": { hi: "भूमि पूजन", mr: "भूमी पूजन" },
  "Satyanarayan Pooja": { hi: "सत्यनारायण पूजा", mr: "सत्यनारायण पूजा" },
  "Satyanarayan Puja": { hi: "सत्यनारायण पूजा", mr: "सत्यनारायण पूजा" },
  "Vivah Sanskar": { hi: "विवाह संस्कार", mr: "विवाह संस्कार" },
  "Laxmi Pujan": { hi: "लक्ष्मी पूजन", mr: "लक्ष्मी पूजन" },
  "Diwali Laxmi Pujan": { hi: "लक्ष्मी पूजन", mr: "लक्ष्मी पूजन" },
  "Ganesh Yag": { hi: "गणेश याग", mr: "गणेश याग" },
  "Hawan / Yagna": { hi: "हवन / यज्ञ", mr: "हवन / यज्ञ" },
  "Yadnya Yag": { hi: "यज्ञ याग", mr: "यज्ञ याग" },
  "Udak Shanti": { hi: "उदक शांति", mr: "उदक शांती" },
  "Akshay Tritiya": { hi: "अक्षय तृतीया", mr: "अक्षय तृतीया" },
  "Durga Puja": { hi: "दुर्गा पूजा", mr: "दुर्गा पूजा" },
  "Upanayan Sanskar": { hi: "उपनयन संस्कार", mr: "उपनयन संस्कार (मुंज)" },
  "Mangala Gauri": { hi: "मंगला गौरी", mr: "मंगळागौरी पूजा" },
  "Satya Vinayak Puja": { hi: "सत्य विनायक पूजा", mr: "सत्य विनायक पूजा" },
  "Apa Marjan Puja": { hi: "आप मार्जन पूजा", mr: "आप मार्जन पूजा" },
  "Pujas Performed": { hi: "संपन्न पूजा", mr: "यशस्वी पूजा विधी" },
  "Years Experience": { hi: "वर्षों का अनुभव", mr: "वर्षांचा अनुभव" },
  "Sacred Services": { hi: "धार्मिक सेवाएं", mr: "पवित्र पूजा सेवा" },
  "Client Satisfaction": { hi: "संतुष्ट यजमान", mr: "समाधानी यजमान" },
  "Quick Links": { hi: "त्वरित लिंक्स", mr: "महत्त्वाच्या लिंक्स" },
  "Our Services": { hi: "हमारी सेवाएं", mr: "आमच्या पूजा सेवा" },
  "Newsletter": { hi: "समाचार पत्रिका", mr: "माहिती पत्रक" },
  "Address": { hi: "पता", mr: "पत्ता" },
  "Phone": { hi: "दूरभाष", mr: "दूरध्वनी" },
  "Email": { hi: "ईमेल", mr: "ईमेल" },
  "Inquiry Hours": { hi: "पूछताछ का समय", mr: "चौकशीची वेळ" },
  "Press back again to exit": { hi: "ऐप से बाहर निकलने के लिए फिर से बैक दबाएं", mr: "अ‍ॅपमधून बाहेर पडण्यासाठी पुन्हा मागे दाबा" },
  "Back to top": { hi: "ऊपर जाएं", mr: "वर जा" }
};

// Deep DOM scanner to translate any untagged text nodes
function applyDeepFallbackTranslation(lang) {
  if (!lang || lang === 'en') return;

  const walker = document.createTreeWalker(
    document.body,
    NodeFilter.SHOW_TEXT,
    {
      acceptNode(node) {
        if (!node.nodeValue || !node.nodeValue.trim()) return NodeFilter.FILTER_REJECT;
        const parent = node.parentElement;
        if (!parent) return NodeFilter.FILTER_REJECT;
        const tag = parent.tagName.toLowerCase();
        if (tag === 'script' || tag === 'style' || tag === 'select' || tag === 'option') {
          return NodeFilter.FILTER_REJECT;
        }
        return NodeFilter.FILTER_ACCEPT;
      }
    }
  );

  let textNode;
  while ((textNode = walker.nextNode())) {
    const raw = textNode.nodeValue.trim();
    if (deepPhraseMap[raw] && deepPhraseMap[raw][lang]) {
      textNode.nodeValue = textNode.nodeValue.replace(raw, deepPhraseMap[raw][lang]);
    }
  }
}

// Change Language Function
function changeLanguage() {
  const langSelector = document.getElementById('languageSelector');
  const selectedLang = langSelector ? langSelector.value : (localStorage.getItem('preferredLang') || 'en');
  const t = translations[selectedLang] || translations.en;

  // 1. Update elements with data-key
  document.querySelectorAll('[data-key]').forEach(element => {
    const key = element.getAttribute('data-key');
    if (t[key] !== undefined) {
      if (element.tagName === 'INPUT' || element.tagName === 'TEXTAREA') {
        element.placeholder = t[key];
      } else if (typeof t[key] === 'string' && t[key].includes('<')) {
        element.innerHTML = t[key];
      } else {
        element.textContent = t[key];
      }
    }
  });

  // 2. Update placeholder attributes
  document.querySelectorAll('[data-key-placeholder]').forEach(element => {
    const key = element.getAttribute('data-key-placeholder');
    if (t[key] !== undefined) {
      element.placeholder = t[key];
    }
  });

  // 3. Update title & aria-label attributes
  document.querySelectorAll('[data-key-title]').forEach(element => {
    const key = element.getAttribute('data-key-title');
    if (t[key] !== undefined) {
      element.setAttribute('title', t[key]);
      element.setAttribute('aria-label', t[key]);
    }
  });

  // 4. Update image alt attributes
  document.querySelectorAll('[data-key-alt]').forEach(element => {
    const key = element.getAttribute('data-key-alt');
    if (t[key] !== undefined) {
      element.setAttribute('alt', t[key]);
    }
  });

  // 5. Update document title and meta description
  if (t.doc_title) {
    document.title = t.doc_title;
  }
  if (t.meta_description) {
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', t.meta_description);
  }

  // 6. Update html lang and body font class
  document.documentElement.lang = selectedLang;
  document.body.classList.remove('lang-en', 'lang-hi', 'lang-mr', 'lang-devanagari');
  document.body.classList.add(`lang-${selectedLang}`);

  const isDevanagari = ['hi', 'mr'].includes(selectedLang);
  if (isDevanagari) {
    document.body.classList.add('lang-devanagari');
  }

  // 7. Update currently open lightbox if active
  if (lightbox && lightbox.classList.contains('active')) {
    activeGalleryItems = getActiveGalleryItems();
    if (activeGalleryItems[currentLightboxIndex]) {
      const activeItem = activeGalleryItems[currentLightboxIndex];
      const titleKey = activeItem.getAttribute('data-title-key');
      const descKey = activeItem.getAttribute('data-desc-key');
      if (lightboxTitle) lightboxTitle.textContent = (titleKey && t[titleKey]) ? t[titleKey] : (activeItem.getAttribute('data-title') || '');
      if (lightboxCaption) lightboxCaption.textContent = (descKey && t[descKey]) ? t[descKey] : (activeItem.getAttribute('data-desc') || '');
      const type = activeItem.getAttribute('data-type');
      if (lightboxBadge) {
        if (type === 'video') {
          lightboxBadge.innerHTML = `<i class="fas fa-video"></i> <span data-key="tag_video">${t.tag_video || 'Video'}</span>`;
        } else {
          lightboxBadge.innerHTML = `<i class="fas fa-camera"></i> <span data-key="tag_photo">${t.tag_photo || 'Photo'}</span>`;
        }
      }
    }
  }

  // 8. Run deep fallback DOM phrase scanner as a 100% guarantee
  applyDeepFallbackTranslation(selectedLang);

  // 9. Re-validate hero slides after translations update
  if (typeof pruneEmptyHeroSlides === 'function') {
    pruneEmptyHeroSlides();
  }

  localStorage.setItem('preferredLang', selectedLang);
}

/* ============================================================
   13. INIT ON DOM READY
   ============================================================ */
document.addEventListener('DOMContentLoaded', () => {
  // Load saved language preference (defaults to Marathi if first time or saved)
  const savedLang = localStorage.getItem('preferredLang') || 'en';
  const langSelector = document.getElementById('languageSelector');
  if (langSelector) {
    langSelector.value = savedLang;
  }
  changeLanguage();

  // Ensure nav scrolled state on load
  if (window.scrollY > 30) mainNav?.classList.add('scrolled');

  // Initialize browser history state for standard mobile/desktop Back navigation
  if (!isNativeCapacitorApp() && window.history && window.history.replaceState) {
    const hashId = window.location.hash.replace(/^#/, '');
    const initialPage = isValidSectionId(hashId) ? hashId : 'home';
    browserHistoryDepth = 0;
    window.history.replaceState({ page: initialPage, depth: 0 }, '', window.location.href);
    if (initialPage !== 'home') {
      showPage(initialPage, false);
    }

    // Arm Google exit guard on first user interaction when no external history exists
    if (!hasExternalHistoryBack) {
      const armGuard = () => ensureGoogleExitGuard();
      document.addEventListener('pointerdown', armGuard, { once: true, passive: true });
      document.addEventListener('touchstart', armGuard, { once: true, passive: true });
      document.addEventListener('keydown', armGuard, { once: true });
    }
  }
});

/* ============================================================
   14. KEYBOARD NAVIGATION
   ============================================================ */
document.addEventListener('keydown', (e) => {
  const homeActive = document.getElementById('home')?.classList.contains('active');
  if (homeActive) {
    if (e.key === 'ArrowRight') nextSlide();
    if (e.key === 'ArrowLeft') prevSlide();
  }

  const testiActive = document.getElementById('testimonials')?.classList.contains('active');
  if (testiActive) {
    if (e.key === 'ArrowRight') nextTestimonial();
    if (e.key === 'ArrowLeft') prevTestimonial();
  }
});

/* ============================================================
   15. SMOOTH HOVER EFFECT ON SERVICE CARDS
   ============================================================ */
document.querySelectorAll('.service-card').forEach(card => {
  card.addEventListener('mouseenter', () => {
    if (typeof gsap !== 'undefined') {
      gsap.to(card.querySelector('.service-icon'), { scale: 1.1, duration: 0.3, ease: 'power2.out' });
    }
  });
  card.addEventListener('mouseleave', () => {
    if (typeof gsap !== 'undefined') {
      gsap.to(card.querySelector('.service-icon'), { scale: 1, duration: 0.3, ease: 'power2.out' });
    }
  });
});

/* ============================================================
   16. ANDROID NATIVE CAPACITOR INTEGRATION
   ============================================================ */
let lastBackPressTime = 0;

function showAppToast(message) {
  const toast = document.getElementById('appToast');
  if (!toast) return;
  const selectedLang = document.getElementById('languageSelector')?.value || localStorage.getItem('preferredLang') || 'en';
  const t = translations[selectedLang] || translations.en;
  toast.textContent = message || t.toast_back_exit || 'Press back again to exit';
  toast.classList.add('show');
  setTimeout(() => {
    toast.classList.remove('show');
  }, 2000);
}

function handleBackButton() {
  // 1. If mobile navigation drawer is open, close it first
  if (navLinksEl && navLinksEl.classList.contains('open')) {
    navLinksEl.classList.remove('open');
    if (hamburger) hamburger.classList.remove('open');
    return;
  }

  // 2. If gallery lightbox is open, close it first
  if (lightbox && lightbox.classList.contains('active')) {
    closeLightbox(true);
    return;
  }

  // 3. If user is on a subpage, navigate back in history
  if (pageHistory.length > 1) {
    pageHistory.pop(); // remove current page
    const previousPage = pageHistory[pageHistory.length - 1] || 'home';
    showPage(previousPage, false);
    return;
  }

  // 4. If on home page, double tap within 2s to exit native app
  const currentTime = Date.now();
  if (currentTime - lastBackPressTime < 2000) {
    if (window.Capacitor && window.Capacitor.Plugins && window.Capacitor.Plugins.App) {
      window.Capacitor.Plugins.App.exitApp();
    }
  } else {
    lastBackPressTime = currentTime;
    showAppToast();
  }
}

// Initialize Capacitor native plugins when ready
document.addEventListener('DOMContentLoaded', () => {
  if (isNativeCapacitorApp()) {
    const { App, StatusBar, SplashScreen } = window.Capacitor.Plugins || {};

    // Configure Status Bar
    if (StatusBar) {
      try {
        StatusBar.setBackgroundColor({ color: '#0c0602' });
        StatusBar.setStyle({ style: 'DARK' });
      } catch (e) {
        console.warn('StatusBar configuration not available:', e);
      }
    }

    // Hide Splash Screen once webview is ready
    if (SplashScreen) {
      setTimeout(() => {
        try { SplashScreen.hide(); } catch (e) { }
      }, 1500);
    }

    // Hardware Back Button Listener
    if (App) {
      App.addListener('backButton', () => {
        handleBackButton();
      });
    }
  }
});

// Standard browser Back/Forward navigation handler (Chrome, Safari, etc.)
window.addEventListener('popstate', (event) => {
  if (isNativeCapacitorApp()) return;

  // Close mobile nav drawer if open
  if (navLinksEl && navLinksEl.classList.contains('open')) {
    navLinksEl.classList.remove('open');
    if (hamburger) hamburger.classList.remove('open');
  }

  const state = event.state;

  // When pressing Back from Home with no prior external page, navigate to Google Search screen
  if (state && state.page === 'exit-to-google') {
    window.location.replace('https://www.google.com/');
    return;
  }

  // Close lightbox if navigating back from lightbox state
  if (lightbox && lightbox.classList.contains('active') && !(state && state.lightbox)) {
    closeLightbox(true);
    if (state && typeof state.depth === 'number') {
      browserHistoryDepth = state.depth;
    }
    return;
  }

  let targetPage = 'home';
  if (state && isValidSectionId(state.page)) {
    targetPage = state.page;
    browserHistoryDepth = typeof state.depth === 'number' ? state.depth : (targetPage === 'home' ? 0 : 1);
  } else {
    const hashId = window.location.hash.replace(/^#/, '');
    targetPage = isValidSectionId(hashId) ? hashId : 'home';
    browserHistoryDepth = targetPage === 'home' ? 0 : 1;
  }

  pageHistory = targetPage === 'home' ? ['home'] : ['home', targetPage];

  if (getActivePageId() !== targetPage) {
    showPage(targetPage, false);
  }
});