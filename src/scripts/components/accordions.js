const transitionDuration = 500;
let professionalExperienceAccordionBound = false;

/**
 * Collapse newly loaded panels without resetting panels already in use.
 * @param {string} selector - Accordion panel selector.
 * @returns {void}
 */
const prepareAccordionPanels = (selector) => {
  document.querySelectorAll(selector).forEach((panel) => {
    if (panel.dataset.open !== undefined) return;
    panel.style.maxHeight = "0";
    panel.style.overflow = "hidden";
    panel.style.opacity = "0";
    panel.dataset.open = "false";
  });
};

/**
 * Recalculate an opening panel after images load, then allow natural height.
 * @param {HTMLElement|null} content - Accordion panel.
 * @returns {void}
 */
const updateOpenPanelHeight = (content) => {
  if (content?.dataset.open !== "true") return;

  content.style.maxHeight = `${content.scrollHeight}px`;
  window.setTimeout(() => {
    if (content.dataset.open === "true") content.style.maxHeight = "none";
  }, transitionDuration);
};

/**
 * Animate a project panel and synchronize its plus/minus image.
 * @param {Object} options - Panel controls.
 * @param {HTMLElement|null} options.content - Content to expand or collapse.
 * @param {HTMLImageElement|null} options.iconImage - Toggle icon.
 * @param {string} options.plusIcon - Collapsed icon URL.
 * @param {string} options.minusIcon - Expanded icon URL.
 * @returns {void}
 */
const togglePanel = ({ content, iconImage, plusIcon, minusIcon }) => {
  if (!content || !iconImage) return;

  const isClosed = content.dataset.open !== "true";

  if (isClosed) {
    content.dataset.open = "true";
    iconImage.src = minusIcon;
    content.style.display = "flex";
    content.style.maxHeight = "0";
    content.style.opacity = "0";

    window.requestAnimationFrame(() => {
      content.style.opacity = "1";
      updateOpenPanelHeight(content);
    });

    content.querySelectorAll("img").forEach((image) => {
      image.addEventListener("load", () => updateOpenPanelHeight(content), { once: true });
    });

    return;
  }

  content.dataset.open = "false";
  iconImage.src = plusIcon;
  content.style.maxHeight =
    content.style.maxHeight === "none" ? `${content.scrollHeight}px` : content.style.maxHeight;
  content.style.opacity = "1";

  window.requestAnimationFrame(() => {
    content.style.opacity = "0";
    content.style.maxHeight = "0";
  });

  window.setTimeout(() => {
    if (content.dataset.open === "false") content.style.display = "none";
  }, transitionDuration);
};

/**
 * Delegate company project toggles once and prepare newly inserted panels.
 * @returns {void}
 */
export const initProfessionalExperienceAccordions = () => {
  if (!professionalExperienceAccordionBound) {
    document.addEventListener("click", (event) => {
      const icon = event.target.closest(
        ".professional-experience-content-body-submain-subtitle-icon",
      );
      if (!icon) return;

      const projectId = icon.id.replace(
        "professional-experience-content-body-submain-subtitle-icon-",
        "",
      );
      const iconImage = document.getElementById(
        `professional-experience-content-body-submain-subtitle-icon-img-${projectId}`,
      );
      const content = document.getElementById(
        `professional-experience-content-body-submain-${projectId}`,
      );

      togglePanel({
        content,
        iconImage,
        plusIcon: "./assets/third-section/Icons/Plus.svg",
        minusIcon: "./assets/third-section/Icons/Minus.svg",
      });
    });
    professionalExperienceAccordionBound = true;
  }

  prepareAccordionPanels(".professional-experience-content-body-submain");
};

/**
 * Connect creative portfolio toggles to their matching gallery panels.
 * @returns {void}
 */
export const initCreativePortfolioAccordions = () => {
  const projectIds = ["graphic", "web", "mobile", "presentation", "3d", "painting"];

  projectIds.forEach((projectId) => {
    const icon = document.getElementById(
      `creative-portfolio-content-body-box-layout-work-icon-${projectId}`,
    );
    const iconImage = document.getElementById(
      `creative-portfolio-content-body-box-layout-work-icon-${projectId}`,
    );
    const content = document.getElementById(
      `creative-portfolio-content-body-box-work-group-${projectId}`,
    );

    icon?.addEventListener("click", () => {
      togglePanel({
        content,
        iconImage,
        plusIcon: "./assets/sixth-section/Icons/Plus.svg",
        minusIcon: "./assets/sixth-section/Icons/Minus.svg",
      });
    });
  });

  prepareAccordionPanels(".creative-portfolio-content-body-box-work-group");
};
