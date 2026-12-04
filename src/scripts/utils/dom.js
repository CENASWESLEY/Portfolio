/**
 * Run an initializer once the document can be queried.
 * @param {() => void} callback - Synchronous entry point for the feature.
 * @returns {void}
 */
export const onReady = (callback) => {
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", callback, { once: true });
    return;
  }

  callback();
};

/**
 * Find the first matching element within an optional scope.
 * @param {string} selector - CSS selector.
 * @param {Document|Element} [parent=document] - Query scope.
 * @returns {Element|null} First match, or null when absent.
 */
export const getElement = (selector, parent = document) => parent.querySelector(selector);

/**
 * Find matching elements as an array for iteration.
 * @param {string} selector - CSS selector.
 * @param {Document|Element} [parent=document] - Query scope.
 * @returns {Element[]} Matching elements in document order.
 */
export const getElements = (selector, parent = document) => [...parent.querySelectorAll(selector)];
