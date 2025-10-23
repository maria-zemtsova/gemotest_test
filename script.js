document.addEventListener('DOMContentLoaded', () => {
  // Carousel configuration
  const SCROLL_SPEED = 3;
  const ANIMATION_INTERVAL = 100;
  const MOBILE_WIDTH = 256;

  // Get carousel elements using original class names from HTML
  const carouselContainer = document.querySelector('.medical-services__service-card-container');
  const serviceCards = document.querySelectorAll('.medical-services__service-card');
  
  // Exit if elements not found
  if (!carouselContainer || serviceCards.length === 0) {
    console.warn('Carousel elements not found');
    return;
  }

  // Calculate animation parameters
  const totalWidth = carouselContainer.scrollWidth;
  const maxScroll = totalWidth - MOBILE_WIDTH;
  let currentPosition = 0;

  // Start animation loop
  const animation = setInterval(() => {
    // Update scroll position
    currentPosition -= SCROLL_SPEED;
    
    // Reset to start when reaching the end (infinite loop)
    if (currentPosition <= -maxScroll) {
      currentPosition = 0;
    }
    
    // Apply movement to first card only
    serviceCards[0].style.marginLeft = `${currentPosition}px`;
  }, ANIMATION_INTERVAL);

  // Performance optimization: pause when page is not visible
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      clearInterval(animation);
    }
  });
});