/**
 * Single source of truth for all portfolio content (barrel re-export).
 * Edit the focused modules to update the site:
 *  - profile-data.ts    → identity, about prose, hero stats, nav links
 *  - skills-data.ts     → tech stack groups
 *  - projects-data.ts   → featured & additional projects
 *  - experience-data.ts → work history, achievements, education, certificates
 */

export { profile, about, navLinks } from "./profile-data";
export { skillGroups } from "./skills-data";
export { projects, type Project } from "./projects-data";
export {
  experiences,
  achievements,
  education,
  certificates,
  type Experience,
} from "./experience-data";
