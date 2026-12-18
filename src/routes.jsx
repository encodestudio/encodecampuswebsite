import { matchPath } from "react-router-dom";

import Home from "./pages/Home.jsx";
import Platform from "./pages/Platform.jsx";
import Features from "./pages/Features.jsx";
import FeatureDetail from "./pages/FeatureDetail.jsx";
import Solutions from "./pages/Solutions.jsx";
import SolutionDetail from "./pages/SolutionDetail.jsx";
import Pricing from "./pages/Pricing.jsx";
import Governance from "./pages/Governance.jsx";
import Analytics from "./pages/Analytics.jsx";
import Security from "./pages/Security.jsx";
import WhyEncodeCampus from "./pages/WhyEncodeCampus.jsx";
import ProductTour from "./pages/ProductTour.jsx";
import Resources from "./pages/Resources.jsx";
import Article from "./pages/Article.jsx";
import Faq from "./pages/Faq.jsx";
import About from "./pages/About.jsx";
import Contact from "./pages/Contact.jsx";
import Demo from "./pages/Demo.jsx";
import { Privacy, Terms } from "./pages/Legal.jsx";
import NotFound from "./pages/NotFound.jsx";

import { SITE } from "./data/site.js";
import { MODULES, MODULE_BY_SLUG } from "./data/modules.js";
import { SOLUTIONS, SOLUTION_BY_SLUG } from "./data/solutions.js";
import { ARTICLES, ARTICLE_BY_SLUG } from "./data/resources.js";
import { FAQS } from "./data/faqs.js";
import { breadcrumbLd, faqLd, organizationLd, softwareLd } from "./lib/seo.js";

const strip = (t) => t.replace(/\s*\|\s*Encode Campus$/, "");

/**
 * Single source of truth for pages. Each entry:
 *   pattern  react-router path
 *   paths()  concrete URLs to prerender (defaults to [pattern])
 *   meta()   <title>, description, JSON-LD — used for prerendering and client navigation
 */
export const ROUTES = [
  {
    pattern: "/", Component: Home,
    meta: () => ({
      title: SITE.category,
      description: "Manage students, academics, attendance, fees, staff, communication, operations, analytics and institutional governance with Encode Campus.",
      jsonLd: [organizationLd, softwareLd],
    }),
  },
  { pattern: "/platform", Component: Platform, meta: () => ({ title: "Platform Overview", description: "One platform for every part of your institution — people, academics, administration, finance, communication, operations and governance." }) },
  { pattern: "/features", Component: Features, meta: () => ({ title: "All Modules", description: `Explore all ${MODULES.length} Encode Campus modules — student management, admissions, academics, attendance, examinations, fees, communication, HR, timetable, transport, library, inventory, certificates, visitor management, analytics and governance.` }) },
  {
    pattern: "/features/:slug", Component: FeatureDetail,
    paths: () => MODULES.map((m) => `/features/${m.slug}`),
    meta: ({ slug }) => {
      const m = MODULE_BY_SLUG[slug];
      return m
        ? { title: strip(m.seoTitle), description: m.seoDescription, jsonLd: [breadcrumbLd([{ name: "Modules", path: "/features" }, { name: m.name, path: `/features/${m.slug}` }])] }
        : { title: "Module not found", description: "This module could not be found.", noindex: true };
    },
  },
  { pattern: "/solutions", Component: Solutions, meta: () => ({ title: "Solutions", description: "Encode Campus for schools, colleges and universities, coaching centres and multi-campus education groups." }) },
  {
    pattern: "/solutions/:slug", Component: SolutionDetail,
    paths: () => SOLUTIONS.map((s) => `/solutions/${s.slug}`),
    meta: ({ slug }) => {
      const s = SOLUTION_BY_SLUG[slug];
      return s
        ? { title: `${s.title} — Education Software`, description: `${s.headline} ${s.description}`.slice(0, 300), jsonLd: [breadcrumbLd([{ name: "Solutions", path: "/solutions" }, { name: s.title, path: `/solutions/${s.slug}` }])] }
        : { title: "Solution not found", description: "This page could not be found.", noindex: true };
    },
  },
  { pattern: "/pricing", Component: Pricing, meta: () => ({ title: "Pricing", description: "Simple pricing that scales with your institution. Pay for active students or learners — not individual users. Schools from ₹15 per student per month." }) },
  { pattern: "/governance", Component: Governance, meta: () => ({ title: "Education Governance Platform", description: "Give leadership a real-time view of institutional health, exceptions, data quality, approvals and critical operational indicators." }) },
  { pattern: "/analytics", Component: Analytics, meta: () => ({ title: "Education Analytics & Reports", description: "Turn institutional data into decisions with role-based dashboards for management, academics, finance and HR." }) },
  { pattern: "/security", Component: Security, meta: () => ({ title: "Security & Privacy", description: "Role-based access control, organisation-level isolation, secure authentication, audit logs, encryption, backups and data-retention controls." }) },
  { pattern: "/why-encode-campus", Component: WhyEncodeCampus, meta: () => ({ title: "Why Encode Campus", description: "More than an ERP. Our modules work together because they are built on a connected education data architecture." }) },
  { pattern: "/product-tour", Component: ProductTour, meta: () => ({ title: "Product Tour", description: "See Encode Campus in action — choose a role and walk through the screens that person actually uses." }) },
  { pattern: "/resources", Component: Resources, meta: () => ({ title: "Guides & Articles", description: "Practical guides and leadership writing for institutions moving to a connected education platform." }) },
  {
    pattern: "/resources/:slug", Component: Article,
    paths: () => ARTICLES.map((a) => `/resources/${a.slug}`),
    meta: ({ slug }) => {
      const a = ARTICLE_BY_SLUG[slug];
      return a
        ? { title: a.title, description: a.excerpt, jsonLd: [breadcrumbLd([{ name: "Resources", path: "/resources" }, { name: a.title, path: `/resources/${a.slug}` }])] }
        : { title: "Article not found", description: "This article could not be found.", noindex: true };
    },
  },
  { pattern: "/faq", Component: Faq, meta: () => ({ title: "FAQ", description: "Answers to common questions about Encode Campus — product, data, pricing, operations and enterprise.", jsonLd: [faqLd(FAQS)] }) },
  { pattern: "/about", Component: About, meta: () => ({ title: "About", description: "Encode Campus is the Education Operating & Governance Platform — built for schools today, designed for the entire education ecosystem." }) },
  { pattern: "/contact", Component: Contact, meta: () => ({ title: "Contact", description: "Talk to the Encode Campus team about the platform, pricing, security or implementation." }) },
  { pattern: "/demo", Component: Demo, meta: () => ({ title: "Book a Demo", description: "See Encode Campus on your institution's data. Book a 30-minute walkthrough with an education specialist." }) },
  { pattern: "/privacy", Component: Privacy, meta: () => ({ title: "Privacy Policy", description: "What the Encode Campus website collects when you contact us, and what we do with it." }) },
  { pattern: "/terms", Component: Terms, meta: () => ({ title: "Terms of Use", description: "The ground rules for using the Encode Campus website." }) },
];

export const NOT_FOUND = {
  pattern: "*", Component: NotFound,
  meta: () => ({ title: "Page not found", description: "This page isn't part of the Encode Campus website.", noindex: true }),
};

/** Concrete paths to prerender (plus meta) — used by the build script and sitemap. */
export function allPaths() {
  return ROUTES.flatMap((r) => (r.paths ? r.paths() : [r.pattern]));
}

/** Find the route definition + params for a URL path. */
export function resolveRoute(pathname) {
  for (const def of ROUTES) {
    const m = matchPath({ path: def.pattern, end: true }, pathname);
    if (m) return { def, params: m.params };
  }
  return { def: NOT_FOUND, params: {} };
}

export const metaFor = (pathname) => {
  const { def, params } = resolveRoute(pathname);
  return { ...def.meta(params), path: pathname };
};
