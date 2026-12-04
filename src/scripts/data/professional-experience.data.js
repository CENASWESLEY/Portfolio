/**
 * @typedef {Object} ExperienceCompany
 * @property {string} id - Stable company identifier used by panels.
 * @property {string} shortName - Company abbreviation.
 * @property {string} companyName - Full company name.
 * @property {string} role - Job title.
 * @property {string} period - Employment dates.
 * @property {string} year - Compact year label.
 * @property {string} employmentType - Employment arrangement.
 * @property {string} summary - Brief work summary.
 * @property {string} accentColor - Company brand accent.
 * @property {string} logo - Local logo URL.
 * @property {string} source - Trusted local HTML partial URL.
 */

/** @type {ExperienceCompany[]} */
export const professionalExperienceCompanies = [
  {
    id: "seagate",
    shortName: "Seagate",
    companyName: "Seagate Technology",
    role: "Software Engineer",
    period: "31 August 2025 - Present",
    year: "2025 - Present",
    employmentType: "Full-time",
    summary: "Reliability software, Python tooling, automation, and full-stack engineering tools.",
    accentColor: "#6bd957",
    logo: "./assets/professional-experience/logos/seagate-logo.png",
    source: "src/sections/professional-experience/companies/seagate.html",
  },
  {
    id: "mea",
    shortName: "MEA",
    companyName: "Metropolitan Electricity Authority",
    role: "Cooperative Education",
    period: "01 April 2024 - October 2024",
    year: "2024",
    employmentType: "Co-op",
    summary: "IoT projects connecting electrical engineering, web applications, and mobile apps.",
    accentColor: "#f26716",
    logo: "./assets/professional-experience/logos/mea-logo.jpg",
    source: "src/sections/professional-experience/companies/mea.html",
  },
];
