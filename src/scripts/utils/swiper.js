/**
 * Initialize the optional CDN slider without blocking the rest of the page.
 * @param {string} selector - Slider container selector.
 * @param {Object} options - Options passed to Swiper.
 * @returns {Object|null} Slider instance, or null when unavailable.
 */
export const createSwiper = (selector, options) => {
  if (!window.Swiper) return null;

  try {
    return new window.Swiper(selector, options);
  } catch (error) {
    console.warn(`Swiper could not initialize for ${selector}.`, error);
    return null;
  }
};

/**
 * Create a non-looping thumbnail gallery with external navigation buttons.
 * @param {Object} options - Gallery configuration.
 * @param {string} options.selector - Slider container selector.
 * @param {string} options.nextButton - Next button selector.
 * @param {string} options.previousButton - Previous button selector.
 * @param {number} options.slidesPerView - Visible thumbnail count.
 * @param {number} [options.spaceBetween=6] - Gap between slides in pixels.
 * @param {Object} [options.breakpoints] - Optional viewport-specific Swiper options.
 * @returns {Object|null} Slider instance, or null when unavailable.
 */
export const createGallerySwiper = ({
  selector,
  nextButton,
  previousButton,
  slidesPerView,
  spaceBetween = 6,
  breakpoints,
}) =>
  createSwiper(selector, {
    slidesPerView,
    spaceBetween,
    breakpoints,
    navigation: {
      nextEl: nextButton,
      prevEl: previousButton,
    },
    loop: false,
    grabCursor: true,
    watchOverflow: true,
  });
