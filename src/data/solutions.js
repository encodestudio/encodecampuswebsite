import base from "./base.json";
import { MODULES } from "./modules.js";

/* Institution-type pages. Module names in base.json are mapped to module slugs. */
const ALIAS = {
  "Student Information System": "student-management",
  Analytics: "reports-analytics",
  Governance: "governance-administration",
  Timetable: "timetable-scheduling",
};
const byName = Object.fromEntries(MODULES.map((m) => [m.name, m.slug]));
const toSlug = (name) => byName[name] || ALIAS[name] || null;

const EXTRAS = {
  schools: {
    icon: "landmark",
    short: "The complete K–12 lifecycle",
    pricingKey: "school",
    unit: "student",
    audience: "Promoters, principals, administrators, academic heads and finance teams.",
  },
  "colleges-universities": {
    icon: "book",
    short: "Programmes, semesters and departments",
    pricingKey: "college",
    unit: "learner",
    audience: "College management, deans, registrars, departmental heads and examination cells.",
  },
  "coaching-centres": {
    icon: "users",
    short: "Batches, tests and fee cycles",
    pricingKey: "coaching",
    unit: "learner",
    audience: "Coaching-centre owners, centre heads, faculty coordinators and counsellors.",
  },
  "education-groups": {
    icon: "layers",
    short: "Govern many campuses centrally",
    pricingKey: null,
    unit: "learner",
    audience: "Education groups, school chains, multi-campus universities and coaching networks.",
  },
};

export const SOLUTIONS = base.SOLUTIONS.map((s) => ({
  slug: s.slug,
  type: s.institution_type,
  title: s.title,
  headline: s.headline,
  description: s.description,
  problems: s.problems,
  highlights: s.highlights,
  modules: s.modules.map((n) => toSlug(n)).filter(Boolean),
  ...EXTRAS[s.slug],
}));

export const SOLUTION_BY_SLUG = Object.fromEntries(SOLUTIONS.map((s) => [s.slug, s]));
