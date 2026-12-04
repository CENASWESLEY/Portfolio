/**
 * Prepare full-size image triggers and bind the shared preview dialog once.
 * Repeated calls decorate newly fetched company images without duplicating listeners.
 * @returns {void}
 */
export const initImagePopup = () => {
  const popup = document.getElementById("global-popup");
  const popupImage = document.getElementById("global-popup-img");
  const closeButton = document.querySelector(".image-popup-close");

  if (!popup || !popupImage || !closeButton) return;

  document.querySelectorAll("img.clickable-img").forEach((image) => {
    if (image.closest("a, button")) return;
    image.tabIndex = 0;
    image.setAttribute("role", "button");
    image.setAttribute("aria-label", `View full-size image: ${image.alt || "project preview"}`);
  });
  if (popup.dataset.initialized === "true") return;
  popup.dataset.initialized = "true";

  let previousFocus = null;
  let previousOverflow = "";

  /**
   * Display the selected artwork and move keyboard focus into the dialog.
   * @param {HTMLImageElement} image - Full-size image trigger.
   * @returns {void}
   */
  const openPopup = (image) => {
    previousFocus = document.activeElement;
    previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    popupImage.src = image.src;
    popupImage.alt = image.alt;
    popup.setAttribute("aria-hidden", "false");
    popup.style.display = "block";
    closeButton.focus();
  };

  /**
   * Close the dialog, restore scrolling, and return focus to the original trigger.
   * @returns {void}
   */
  const closePopup = () => {
    popup.style.display = "none";
    popup.setAttribute("aria-hidden", "true");
    document.body.style.overflow = previousOverflow;
    previousFocus?.focus();
  };

  document.addEventListener("click", (event) => {
    if (!event.target?.matches("img.clickable-img")) return;
    openPopup(event.target);
  });

  document.addEventListener("keydown", (event) => {
    if (popup.getAttribute("aria-hidden") === "false") {
      if (event.key === "Escape") closePopup();
      if (event.key === "Tab") {
        event.preventDefault();
        closeButton.focus();
      }
      return;
    }
    if (!["Enter", " "].includes(event.key)) return;
    if (!event.target?.matches('img.clickable-img[role="button"]')) return;
    event.preventDefault();
    openPopup(event.target);
  });

  closeButton.addEventListener("click", closePopup);
  popup.addEventListener("click", (event) => {
    if (event.target === popup) closePopup();
  });
};
