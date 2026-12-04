import { getElements } from "./dom.js";

/**
 * Populate the shell's local HTML slots before feature initializers query them.
 * Sources are repository-owned partials, never user-provided HTML.
 * @returns {Promise<void>} Resolves once every section has been inserted.
 * @throws {Error} When a section cannot be fetched.
 */
export const loadSectionModules = async () => {
  const modules = getElements("[data-src]");

  await Promise.all(
    modules.map(async (moduleElement) => {
      const source = moduleElement.dataset.src;
      const response = await window.fetch(source);

      if (!response.ok) {
        throw new Error(`Unable to load section module: ${source}`);
      }

      moduleElement.innerHTML = await response.text();
    }),
  );
};
