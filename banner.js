<!-- Hero Banner Slider -->
<section class="hero-banner" id="heroBanner">
  <div class="hero-slide hero-slide-active">
    <img src="graduate.png" alt="Gradient Flowers" class="hero-img">
  </div>

  <div class="hero-slide">
    <img src="spring.png" alt="Spring Blooms" class="hero-img">
  </div>

  <!-- Navigation dots -->
  <div class="hero-dots">
    <button class="hero-dot active" data-slide="0" aria-label="Slide 1"></button>
    <button class="hero-dot" data-slide="1" aria-label="Slide 2"></button>
  </div>
</section>

---------------------------------------css--------------------------------------------------------
.hero-banner {
  position: relative;
  width: 100%;
  overflow: hidden;
  margin-top: 68px;
  background: #0d0d0d;
}

.hero-slide {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  opacity: 0;
  transition: opacity 0.8s ease-in-out;
  display: flex;
  align-items: center;
  justify-content: center;
}

.hero-slide-active {
  opacity: 1;
  z-index: 10;
  position: relative;
}

.hero-img {
  width: 100%;
  height: auto;
  display: block;
  object-fit: contain;
  z-index: 1;
}


/* Navigation Dots */
.hero-dots {
  position: absolute;
  bottom: 20px;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  gap: 12px;
  z-index: 15;
}

.hero-dot {
  width: 12px;
  height: 12px;
  border-radius: 50%;
  background: rgba(255,255,255,0.4);
  border: 2px solid transparent;
  cursor: pointer;
  transition: all 0.3s ease;
}

.hero-dot.active {
  background: #4ADE80;
  transform: scale(1.3);
}

.hero-dot:hover {
  background: rgba(74, 222, 128, 0.8);
}

/* Responsive Hero Banner */
@media (max-width: 768px) {
  /* Images scale responsively */
}

@media (max-width: 480px) {
  /* Images scale responsively */
}
------------------------------------------------JS-----------------------------------------------------
// hero-banner.js – implements simple slider with autoplay, dots, and swipe support

const heroBanner = document.getElementById('heroBanner');
const heroSlides = document.querySelectorAll('.hero-slide');
const heroDots = document.querySelectorAll('.hero-dot');

let currentSlide = 0;
let autoplayInterval;

function showSlide(index) {
  // Remove active class from all slides and dots
  heroSlides.forEach(slide => slide.classList.remove('hero-slide-active'));
  heroDots.forEach(dot => dot.classList.remove('active'));

  // Add active class to current slide and dot
  heroSlides[index].classList.add('hero-slide-active');
  heroDots[index].classList.add('active');

  currentSlide = index;
}

function nextSlide() {
  const next = (currentSlide + 1) % heroSlides.length;
  showSlide(next);
}

function prevSlide() {
  const prev = (currentSlide - 1 + heroSlides.length) % heroSlides.length;
  showSlide(prev);
}

function startAutoplay() {
  autoplayInterval = setInterval(nextSlide, 3000);
}

function resetAutoplay() {
  clearInterval(autoplayInterval);
  startAutoplay();
}

// Dot navigation click handlers
heroDots.forEach(dot => {
  dot.addEventListener('click', () => {
    const slideIndex = parseInt(dot.dataset.slide, 10);
    showSlide(slideIndex);
    resetAutoplay();
  });
});

// Swipe support for mobile
let touchStartX = 0;
let touchEndX = 0;

if (heroBanner) {
  heroBanner.addEventListener('touchstart', e => {
    touchStartX = e.changedTouches[0].screenX;
  }, false);

  heroBanner.addEventListener('touchend', e => {
    touchEndX = e.changedTouches[0].screenX;
    handleSwipe();
  }, false);
}

function handleSwipe() {
  const swipeThreshold = 50;
  if (touchStartX - touchEndX > swipeThreshold) {
    // Swiped left
    nextSlide();
  } else if (touchEndX - touchStartX > swipeThreshold) {
    // Swiped right
    prevSlide();
  }
  resetAutoplay();
}

// Start autoplay on load
startAutoplay();

// Pause autoplay on hover and resume on leave
heroBanner.addEventListener('mouseenter', () => {
  clearInterval(autoplayInterval);
});

heroBanner.addEventListener('mouseleave', () => {
  startAutoplay();
});