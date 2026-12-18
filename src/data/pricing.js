import base from "./base.json";

export { PRICES, MIN_MONTHLY } from "../lib/pricing.js";

export const TIERS = [
  {
    id: "core",
    name: "Core",
    blurb: "Essential institutional operations — for institutions digitising their basics.",
    cta: { label: "Get started", to: "/demo" },
    features: base.PLAN_FEATURES.core,
  },
  {
    id: "professional",
    name: "Professional",
    blurb: "The complete institution platform — the sweet spot for most institutions.",
    cta: { label: "Book a demo", to: "/demo" },
    popular: true,
    features: base.PLAN_FEATURES.professional,
  },
  {
    id: "enterprise",
    name: "Enterprise",
    blurb: "Advanced governance and scale — for large schools, chains, colleges and groups.",
    cta: { label: "Talk to sales", to: "/contact" },
    features: base.PLAN_FEATURES.enterprise,
  },
];

export const PRICING_TABS = [
  { id: "school", label: "Schools", short: "Schools", unit: "student" },
  { id: "college", label: "Colleges & universities", short: "Colleges", unit: "learner" },
  { id: "coaching", label: "Coaching centres", short: "Coaching", unit: "learner" },
];

/* Plan comparison matrix (blueprint §4.1). true = included, false = not included. */
export const MATRIX = [
  { group: "Foundation", rows: [
    ["Student management", true, true, true],
    ["Admissions", true, true, true],
    ["Attendance", true, true, true],
    ["Certificates", "Basic", true, true],
  ]},
  { group: "Academics & learning", rows: [
    ["Academics", "Basic", "Advanced", "Advanced"],
    ["Examinations", "Basic", "Advanced", "Advanced"],
  ]},
  { group: "Operations & people", rows: [
    ["Fees", "Basic", "Advanced", "Advanced"],
    ["Communication", "Basic", "Advanced", "Advanced"],
    ["HR", false, true, true],
    ["Payroll", false, true, true],
    ["Library", false, true, true],
    ["Transport", false, true, true],
    ["Inventory", false, true, true],
  ]},
  { group: "Intelligence & governance", rows: [
    ["Analytics", "Basic", "Advanced", "Advanced"],
    ["Automation", false, true, true],
    ["Data quality", false, true, true],
    ["Governance", "Basic", "Advanced", "Enterprise"],
    ["Multi-campus", false, "Limited", true],
  ]},
  { group: "Platform", rows: [
    ["API / integrations", "Standard", "Advanced", "Enterprise"],
    ["Support", "Standard", "Priority", "Dedicated"],
  ]},
];

export const PRICING_RULES = [
  "Billing unit: active student or learner, per month.",
  "Teachers, administrators, management, staff and parents are not individually licensed.",
  "Minimum subscription of ₹3,000 per month.",
  "Prices are shown before applicable GST.",
  "Variable third-party usage — SMS, WhatsApp above the included allowance, payment-gateway charges, excess storage and premium integrations — may be billed separately.",
];
