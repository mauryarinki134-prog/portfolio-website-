const canvas = document.getElementById('hero-lightpass');
const context = canvas.getContext('2d');
const frameCount = 200;

// Path formatter for the frames
const currentFrame = index => (
  `frames/frame_${index.toString().padStart(6, '0')}.jpg`
);

const images = [];
let imagesLoaded = 0;

// Preload all frames to ensure smooth playback
const preloadImages = () => {
  for (let i = 1; i <= frameCount; i++) {
    const img = new Image();
    img.onload = () => {
        imagesLoaded++;
        if (imagesLoaded === 1) {
            renderFirstFrame();
        }
    };
    img.src = currentFrame(i);
    images.push(img);
  }
};

const renderFirstFrame = () => {
  canvas.width = images[0].width;
  canvas.height = images[0].height;
  context.drawImage(images[0], 0, 0);
};

preloadImages();

// Background Canvas Scrolling Logic
window.addEventListener('scroll', () => {  
  const scrollTop = document.documentElement.scrollTop;
  const maxScrollTop = document.documentElement.scrollHeight - window.innerHeight;
  
  // Guard against division by zero if page is too short (unlikely here)
  const scrollFraction = maxScrollTop > 0 ? scrollTop / maxScrollTop : 0;
  
  const frameIndex = Math.min(
    frameCount - 1,
    Math.floor(scrollFraction * frameCount)
  );
  
  requestAnimationFrame(() => {
    if (images[frameIndex] && images[frameIndex].complete) {
       context.drawImage(images[frameIndex], 0, 0);
    }
  });
});

// Intersection Observer for Element Fade-ins
const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.15
};

const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target); // Only animate once
        }
    });
}, observerOptions);

document.addEventListener('DOMContentLoaded', () => {
    const animatedElements = document.querySelectorAll('.animate-on-scroll');
    animatedElements.forEach(el => observer.observe(el));
});
