const track = document.querySelector('.slider-track');
const slides = Array.from(document.querySelectorAll('.slide'));
const prevButton = document.querySelector('.prev');
const nextButton = document.querySelector('.next');
const dots = Array.from(document.querySelectorAll('.dot'));
const slideCount = slides.length;
let currentIndex = 0;
let autoplayInterval = null;
const AUTOPLAY_DELAY = 5000;

const updateSlider = (index) => {
  const normalizedIndex = (index + slideCount) % slideCount;
  currentIndex = normalizedIndex;
  const offset = normalizedIndex * -100;
  track.style.transform = `translateX(${offset}%)`;

  dots.forEach((dot, dotIndex) => {
    dot.classList.toggle('active', dotIndex === normalizedIndex);
  });
};

const moveNext = () => updateSlider(currentIndex + 1);
const movePrev = () => updateSlider(currentIndex - 1);

const startAutoplay = () => {
  stopAutoplay();
  autoplayInterval = setInterval(() => {
    moveNext();
  }, AUTOPLAY_DELAY);
};

const stopAutoplay = () => {
  if (autoplayInterval) {
    clearInterval(autoplayInterval);
    autoplayInterval = null;
  }
};

nextButton.addEventListener('click', () => {
  moveNext();
  startAutoplay();
});

prevButton.addEventListener('click', () => {
  movePrev();
  startAutoplay();
});

dots.forEach((dot, index) => {
  dot.addEventListener('click', () => {
    updateSlider(index);
    startAutoplay();
  });
});

track.addEventListener('transitionend', () => {
  slides.forEach((slide, index) => {
    slide.classList.toggle('active', index === currentIndex);
  });
});

document.addEventListener('visibilitychange', () => {
  if (document.hidden) {
    stopAutoplay();
  } else {
    startAutoplay();
  }
});

updateSlider(0);
startAutoplay();
