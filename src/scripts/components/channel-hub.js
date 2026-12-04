import { channelPlatforms } from "../data/channels.data.js";

/**
 * Render portrait artwork without adding individual video links.
 * @param {HTMLElement} gallery - Container to replace.
 * @param {import("../data/channels.data.js").ChannelCover[]} covers - Cover artwork.
 * @returns {void}
 */
const renderCovers = (gallery, covers) => {
  gallery.replaceChildren();
  covers.forEach((cover) => {
    const figure = document.createElement("figure");
    const image = document.createElement("img");
    image.src = cover.src;
    image.alt = cover.alt || cover.title || "";
    image.loading = "lazy";
    image.width = 720;
    image.height = 1280;
    figure.append(image);
    if (cover.title) {
      const caption = document.createElement("figcaption");
      caption.textContent = cover.title;
      figure.append(caption);
    }
    gallery.append(figure);
  });
};

/**
 * Bind platform tabs, account selection, profile links, and grouped cover galleries.
 * @param {Object} [options={}] - Integration callbacks.
 * @param {() => void} [options.onYouTubeVisible] - Refresh sliders after revealing YouTube.
 * @returns {void}
 */
export const initChannelHub = ({ onYouTubeVisible } = {}) => {
  const root = document.querySelector(".channel-hub");
  if (!root) return;

  const tabs = [...root.querySelectorAll("[data-channel-platform]")];
  const select = root.querySelector("[data-channel-account]");
  const gallery = root.querySelector("[data-channel-gallery]");
  const gallerySections = root.querySelector("[data-channel-gallery-sections]");
  const rememberedAccounts = new Map();
  let activePlatform = channelPlatforms[0];

  /**
   * Replace account content and clear sections or links from the previous account.
   * @returns {void}
   */
  const renderAccount = () => {
    const account = activePlatform.accounts.find((item) => item.id === select.value);
    if (!account) return;
    rememberedAccounts.set(activePlatform.id, account.id);
    root.querySelector("[data-channel-name]").textContent = account.name;
    root.querySelector("[data-channel-description]").textContent = account.description;
    const profileLink = root.querySelector("[data-channel-profile]");
    profileLink.hidden = !account.profileUrl;
    if (account.profileUrl) {
      profileLink.href = account.profileUrl;
    } else {
      profileLink.removeAttribute("href");
    }
    root.querySelector("[data-channel-link-label]").textContent = `Visit ${activePlatform.label}`;
    root.querySelector("[data-channel-gallery-title]").textContent = account.galleryTitle || "";
    root.querySelector("[data-channel-gallery-category]").textContent =
      account.galleryCategory || "";

    const covers = account.covers || [];
    root.querySelector("[data-channel-empty]").hidden = covers.length > 0;
    renderCovers(gallery, covers);
    gallerySections.replaceChildren();
    (account.gallerySections || []).forEach((group) => {
      const section = document.createElement("section");
      section.className = "channel-gallery-section";
      section.setAttribute("aria-label", group.title);
      const heading = document.createElement("div");
      heading.className = "channel-gallery-heading";
      const title = document.createElement("h3");
      title.textContent = group.title;
      const category = document.createElement("span");
      category.textContent = group.category || "";
      heading.append(title, category);
      const groupGallery = document.createElement("div");
      groupGallery.className = "channel-cover-gallery";
      renderCovers(groupGallery, group.covers || []);
      section.append(heading, groupGallery);
      gallerySections.append(section);
    });
    if (covers.length === 0) {
      // Static slots reserve the gallery layout until the owner supplies cover art.
      for (let index = 0; index < 6; index += 1) {
        const slot = document.createElement("div");
        slot.className = "channel-cover-placeholder";
        slot.setAttribute("aria-hidden", "true");
        gallery.append(slot);
      }
    }
    // Switching galleries changes the positions of animated sections further down the page.
    window.requestAnimationFrame(() => window.AOS?.refresh());
  };

  /**
   * Reveal a platform, restore its last account, and pause or resume the iframe.
   * @param {string} platformId - Configured platform identifier.
   * @returns {void}
   */
  const activatePlatform = (platformId) => {
    const nextPlatform = channelPlatforms.find((platform) => platform.id === platformId);
    if (!nextPlatform) return;
    activePlatform = nextPlatform;
    tabs.forEach((tab) => {
      const selected = tab.dataset.channelPlatform === platformId;
      tab.setAttribute("aria-selected", String(selected));
      tab.tabIndex = selected ? 0 : -1;
      root.querySelector(`#${tab.getAttribute("aria-controls")}`).hidden = !selected;
    });
    select.replaceChildren();
    activePlatform.accounts.forEach((account) => {
      const option = document.createElement("option");
      option.value = account.id;
      option.textContent = account.name;
      select.append(option);
    });
    select.value = rememberedAccounts.get(platformId) || activePlatform.accounts[0].id;
    renderAccount();

    const player = root.querySelector("#channel-content-body-video");
    if (platformId !== "youtube" && player?.hasAttribute("src")) {
      player.dataset.pausedSrc = player.src;
      player.removeAttribute("src");
    } else if (platformId === "youtube") {
      if (player?.dataset.pausedSrc) {
        player.src = player.dataset.pausedSrc;
        delete player.dataset.pausedSrc;
      }
      onYouTubeVisible?.();
    }
  };

  tabs.forEach((tab, index) => {
    tab.addEventListener("click", () => activatePlatform(tab.dataset.channelPlatform));
    tab.addEventListener("keydown", (event) => {
      let nextIndex;
      if (event.key === "ArrowRight") nextIndex = (index + 1) % tabs.length;
      if (event.key === "ArrowLeft") nextIndex = (index + tabs.length - 1) % tabs.length;
      if (event.key === "Home") nextIndex = 0;
      if (event.key === "End") nextIndex = tabs.length - 1;
      if (nextIndex === undefined) return;
      event.preventDefault();
      tabs[nextIndex].focus();
      activatePlatform(tabs[nextIndex].dataset.channelPlatform);
    });
  });
  select.addEventListener("change", renderAccount);
  activatePlatform(activePlatform.id);
};
