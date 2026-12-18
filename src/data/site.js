/* Global site constants, navigation and footer structure. */

export const SITE = {
  name: "Encode Campus",
  url: "https://encodecampus.encodestudio.in",
  category: "Education Operating & Governance Platform",
  tagline: "One Institution. One Platform. One Source of Truth.",
  headline: "The Operating System for Modern Education.",
  supporting:
    "Encode Campus connects students, teachers, administrators, parents, academics, finance, operations and leadership in one intelligent platform.",
  parent: "Encode Studio",
  parentUrl: "https://encodestudio.in",
  year: 2026,
  ogImage: "/og-image.png",
};

/** Mega-menu / drawer structure. `feature` is the highlighted card in a mega menu. */
export const NAV = [
  {
    label: "Product",
    to: "/platform",
    columns: [
      {
        title: "Platform",
        links: [
          { label: "Platform overview", to: "/platform", desc: "Seven pillars, one data model", icon: "layers" },
          { label: "Analytics", to: "/analytics", desc: "Live dashboards for every leader", icon: "chart" },
          { label: "Governance", to: "/governance", desc: "Health, exceptions and audit", icon: "landmark" },
          { label: "Security & privacy", to: "/security", desc: "Isolation, access and audit", icon: "lock" },
        ],
      },
      {
        title: "Core modules",
        links: [
          { label: "Student management", to: "/features/student-management", desc: "One connected student record", icon: "user" },
          { label: "Admissions", to: "/features/admissions", desc: "Enquiry to enrolment", icon: "clipboard" },
          { label: "Academics", to: "/features/academics", desc: "Classes, curriculum, progress", icon: "book" },
          { label: "Attendance", to: "/features/attendance", desc: "Daily and period-wise", icon: "check" },
        ],
      },
      {
        title: "Run the institution",
        links: [
          { label: "Fees & finance", to: "/features/fees-finance", desc: "Due, collected, outstanding", icon: "receipt" },
          { label: "Communication", to: "/features/communication", desc: "App, SMS, email, WhatsApp", icon: "message" },
          { label: "HR & staff", to: "/features/hr-staff", desc: "People, leave and payroll", icon: "users" },
          { label: "All 16 modules", to: "/features", desc: "Explore the full platform", icon: "grid" },
        ],
      },
    ],
    feature: {
      eyebrow: "See it in action",
      title: "Take the product tour",
      body: "Walk through the platform as a principal, teacher or parent.",
      to: "/product-tour",
    },
  },
  {
    label: "Solutions",
    to: "/solutions",
    columns: [
      {
        title: "By institution",
        links: [
          { label: "Schools", to: "/solutions/schools", desc: "The complete K–12 lifecycle", icon: "landmark" },
          { label: "Colleges & universities", to: "/solutions/colleges-universities", desc: "Programmes, semesters, departments", icon: "book" },
          { label: "Coaching centres", to: "/solutions/coaching-centres", desc: "Batches, tests and fee cycles", icon: "users" },
          { label: "Education groups", to: "/solutions/education-groups", desc: "Govern many campuses centrally", icon: "layers" },
        ],
      },
    ],
    feature: {
      eyebrow: "Multi-campus?",
      title: "Central governance",
      body: "One view across every institution in your group.",
      to: "/solutions/education-groups",
    },
  },
  { label: "Why Encode Campus", to: "/why-encode-campus" },
  {
    label: "Resources",
    to: "/resources",
    columns: [
      {
        title: "Learn",
        links: [
          { label: "Guides & articles", to: "/resources", desc: "Practical writing for leadership", icon: "book" },
          { label: "Product tour", to: "/product-tour", desc: "Role-by-role walkthrough", icon: "spark" },
          { label: "FAQ", to: "/faq", desc: "Product, data, pricing, operations", icon: "message" },
        ],
      },
    ],
  },
  { label: "Pricing", to: "/pricing" },
];

export const FOOTER = [
  {
    title: "Platform",
    links: [
      { label: "Platform overview", to: "/platform" },
      { label: "All modules", to: "/features" },
      { label: "Analytics", to: "/analytics" },
      { label: "Governance", to: "/governance" },
      { label: "Security", to: "/security" },
    ],
  },
  {
    title: "Solutions",
    links: [
      { label: "Schools", to: "/solutions/schools" },
      { label: "Colleges & universities", to: "/solutions/colleges-universities" },
      { label: "Coaching centres", to: "/solutions/coaching-centres" },
      { label: "Education groups", to: "/solutions/education-groups" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Product tour", to: "/product-tour" },
      { label: "Guides & articles", to: "/resources" },
      { label: "Why Encode Campus", to: "/why-encode-campus" },
      { label: "Pricing", to: "/pricing" },
      { label: "FAQ", to: "/faq" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", to: "/about" },
      { label: "Contact", to: "/contact" },
      { label: "Book a demo", to: "/demo" },
    ],
  },
];

export const LEGAL_LINKS = [
  { label: "Privacy", to: "/privacy" },
  { label: "Terms", to: "/terms" },
  { label: "Security", to: "/security" },
];

/* The seven platform pillars (blueprint §2.1 Section 6). */
export const PILLARS = [
  { key: "people", title: "People", icon: "users", items: ["Students", "Parents", "Teachers", "Staff"], blurb: "Everything begins with people — one profile, many roles." },
  { key: "academics", title: "Academics", icon: "book", items: ["Classes", "Subjects", "Curriculum", "Exams"], blurb: "Sessions, timetables, lesson plans and results in one engine." },
  { key: "administration", title: "Administration", icon: "clipboard", items: ["Admissions", "Documents", "Certificates", "Workflows"], blurb: "Approvals and paperwork without the paper." },
  { key: "finance", title: "Finance", icon: "receipt", items: ["Fees", "Payments", "Receipts", "Dues"], blurb: "Know what is due, collected and outstanding." },
  { key: "operations", title: "Operations", icon: "box", items: ["Transport", "Library", "Inventory", "Visitors"], blurb: "The daily running of the campus, connected." },
  { key: "communication", title: "Communication", icon: "message", items: ["Notices", "Email", "SMS", "WhatsApp", "Push"], blurb: "The right message to the right people, tracked end to end." },
  { key: "governance", title: "Governance", icon: "landmark", items: ["Dashboards", "Alerts", "Audit", "Data quality"], blurb: "Live institutional health, exceptions and control." },
];

export const PROBLEMS = [
  { title: "Scattered data", body: "Student and institutional information lives across spreadsheets, registers and disconnected applications." },
  { title: "Manual work", body: "Teams repeatedly enter, reconcile and verify the same information." },
  { title: "Delayed visibility", body: "Management receives reports after the fact instead of seeing the institution live." },
  { title: "Communication gaps", body: "Important information doesn't always reach the right people at the right time." },
  { title: "Limited visibility", body: "Leadership sees individual departments rather than the whole institution." },
  { title: "Reactive management", body: "Problems are discovered only after they have already become operational issues." },
];

export const DIFFERENTIATORS = [
  { title: "One source of truth", body: "Connected institutional data instead of dozens of disconnected records.", icon: "link" },
  { title: "Built for education", body: "Designed around real education workflows, not a generic ERP.", icon: "book" },
  { title: "Governance by design", body: "Management visibility and control are built in, not an afterthought.", icon: "landmark" },
  { title: "Automation", body: "Reduce repetitive administrative work with rules, alerts and workflows.", icon: "bolt" },
  { title: "Data quality", body: "Know whether your institutional data can actually be trusted.", icon: "shield" },
  { title: "Scalable architecture", body: "Start with one institution and grow to many campuses and institution types.", icon: "layers" },
];

export const COMPARISON = [
  ["Modules", "Connected platform"],
  ["Records", "Connected data"],
  ["Reports", "Live intelligence"],
  ["Manual workflows", "Automation"],
  ["Department management", "Institutional governance"],
  ["Data storage", "Data quality + provenance"],
];

export const OLD_VS_NEW = [
  ["Multiple spreadsheets", "One connected platform"],
  ["Separate systems", "Unified data"],
  ["Manual reports", "Live dashboards"],
  ["Reactive administration", "Alerts & automation"],
  ["Data duplication", "A single student record"],
  ["Limited visibility", "Institutional governance"],
  ["Department silos", "Connected workflows"],
  ["Manual communication", "Multi-channel communication"],
  ["Delayed decisions", "Real-time insights"],
];

export const STORY = [
  { key: "manage", title: "Manage", body: "Run admissions, academics, attendance, fees and operations from one place — every team in the same system." },
  { key: "connect", title: "Connect", body: "One student record and one staff record flow through every module. Nothing is entered twice, nothing contradicts." },
  { key: "automate", title: "Automate", body: "Rules watch the institution for you — attendance dips, overdue fees, missing data — and trigger the right workflow." },
  { key: "understand", title: "Understand", body: "Dashboards turn everyday activity into insight for management, academic leaders, finance and HR." },
  { key: "govern", title: "Govern", body: "A live view of institutional health, exceptions, approvals and data quality — with an audit trail behind it." },
];

export const AUTOMATIONS = [
  { tag: "Attendance", icon: "check", when: "Attendance falls below threshold", then: "Alert the parent and the administrator" },
  { tag: "Fees", icon: "receipt", when: "A fee becomes overdue", then: "Start the reminder workflow and notify the parent" },
  { tag: "Academics", icon: "book", when: "Student performance declines", then: "Flag the student and raise an academic alert" },
  { tag: "Data", icon: "shield", when: "Required information is missing", then: "Create a data-quality exception" },
  { tag: "Governance", icon: "landmark", when: "An approval exceeds its SLA", then: "Escalate to management" },
];

export const IMPLEMENTATION = [
  { title: "Configure", body: "Create your organisation and configure the institution." },
  { title: "Import", body: "Bring in existing student and staff data." },
  { title: "Set up", body: "Classes, subjects, fees, roles and workflows." },
  { title: "Train", body: "Hands-on training for administrators and staff." },
  { title: "Launch", body: "Go live across the institution." },
  { title: "Govern", body: "Management starts running on dashboards and insights.", highlight: true },
];

export const INSTITUTION_TYPES = [
  { value: "school", label: "School" },
  { value: "college", label: "College / University" },
  { value: "coaching", label: "Coaching centre" },
  { value: "group", label: "Education group / multi-campus" },
];
