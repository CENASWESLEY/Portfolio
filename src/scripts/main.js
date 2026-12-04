import { initAos } from "./components/aos.js";
import { initChannelHub } from "./components/channel-hub.js";
import {
  initCreativePortfolioAccordions,
  initProfessionalExperienceAccordions,
} from "./components/accordions.js";
import { initCaseStudySwipers } from "./components/case-studies.js";
import { initChannelDragList, initChannelSwipers, initVideoPlayer } from "./components/channel.js";
import { initHeroScrollEffects, initSocialLogoMarquee } from "./components/hero.js";
import { initImagePopup } from "./components/image-popup.js";
import { initPortfolioGallery } from "./components/portfolio-gallery.js";
import { initProfessionalExperience } from "./components/professional-experience.js";
import { onReady } from "./utils/dom.js";
import { loadSectionModules } from "./utils/sections.js";

/**
 * Load section markup before attaching feature behavior; company profiles load last.
 * @returns {Promise<void>} Resolves when the portfolio is initialized.
 */
const initializeApp = async () => {
  await loadSectionModules();

  initAos();
  initHeroScrollEffects();
  initSocialLogoMarquee();
  initImagePopup();
  initCaseStudySwipers();
  initCreativePortfolioAccordions();
  initPortfolioGallery();
  initChannelDragList();
  initVideoPlayer();
  initChannelSwipers();
  initChannelHub({
    onYouTubeVisible: () => {
      document.querySelectorAll(".channel-hub .swiper").forEach((element) => {
        element.swiper?.update();
      });
    },
  });
  await initProfessionalExperience({
    onCompanyLoaded: () => {
      initProfessionalExperienceAccordions();
      initImagePopup();
    },
  });
};

onReady(() => {
  initializeApp().catch((error) => {
    console.error("Portfolio initialization failed.", error);
  });
});
