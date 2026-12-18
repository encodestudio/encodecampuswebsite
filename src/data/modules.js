import base from "./base.json";

/* The 16 platform modules. Core copy lives in base.json (carried over from the
   original content model); this file layers on the structure the redesigned
   pages need: workflow, cross-links, integrations and the product mock to show. */

export const PILLAR_LABELS = {
  people: "People",
  academics: "Academics",
  administration: "Administration",
  finance: "Finance",
  operations: "Operations",
  communication: "Communication",
  governance: "Governance & intelligence",
};

const EXTRAS = {
  "student-management": {
    mock: "student",
    workflow: ["Admission confirmed", "Student record created", "Class & section allocated", "Fees, transport & library linked", "Alumni transition"],
    connects: ["admissions", "attendance", "examination-assessment", "fees-finance"],
    integrations: ["Data import", "Document storage"],
  },
  admissions: {
    mock: "admissions",
    workflow: ["Enquiry", "Application", "Verification", "Assessment", "Selection", "Confirmation", "Admission"],
    connects: ["student-management", "fees-finance", "communication"],
    integrations: ["Online forms", "Payment gateways"],
  },
  academics: {
    mock: "academics",
    workflow: ["Set up the session", "Define classes & subjects", "Allocate teachers", "Plan & teach", "Track progress"],
    connects: ["timetable-scheduling", "attendance", "examination-assessment"],
    integrations: ["Learning resources"],
  },
  attendance: {
    mock: "attendance",
    workflow: ["Mark attendance", "Detect exceptions", "Notify parents", "Analyse patterns"],
    connects: ["communication", "reports-analytics", "hr-staff"],
    integrations: ["Biometric", "RFID", "Face recognition", "Smart devices"],
  },
  "examination-assessment": {
    mock: "table",
    table: {
      title: "Term 2 · Class VIII · Marks entry",
      kpis: [["Exams configured", "12"], ["Marks entered", "94%"], ["Results published", "8"]],
      columns: ["Student", "Maths", "Science", "English", "Grade"],
      rows: [["Aarav Sharma", "88", "82", "91", "A1"], ["Diya Menon", "76", "84", "79", "A2"], ["Kabir Singh", "64", "58", "70", "B1"], ["Meera Nair", "92", "90", "95", "A1"], ["Rohan Das", "55", "61", "52", "B2"]],
      badgeColumn: 4,
    },
    workflow: ["Configure exams", "Enter marks", "Apply grading & weightage", "Publish results", "Analyse performance"],
    connects: ["academics", "reports-analytics", "communication"],
    integrations: ["Report cards"],
  },
  "fees-finance": {
    mock: "fees",
    workflow: ["Define the fee structure", "Generate invoices", "Collect online or at the counter", "Reconcile & issue receipts", "Remind & report"],
    connects: ["student-management", "communication", "reports-analytics"],
    integrations: ["Payment gateways", "WhatsApp", "SMS", "Email"],
  },
  communication: {
    mock: "comms",
    workflow: ["Compose", "Choose the audience", "Pick channels", "Send or schedule", "Track delivery & reads"],
    connects: ["attendance", "fees-finance", "academics"],
    integrations: ["WhatsApp", "SMS", "Email", "Push notifications"],
  },
  "hr-staff": {
    mock: "hr",
    workflow: ["Onboard staff", "Assign roles", "Track attendance & leave", "Run payroll", "Review performance"],
    connects: ["attendance", "governance-administration"],
    integrations: ["Biometric attendance"],
  },
  "timetable-scheduling": {
    mock: "timetable",
    workflow: ["Define periods", "Allocate teachers & rooms", "Detect conflicts", "Publish", "Manage substitutions"],
    connects: ["academics", "attendance", "hr-staff"],
    integrations: [],
  },
  transport: {
    mock: "transport",
    workflow: ["Set up vehicles & routes", "Allocate students", "Bill transport fees", "Track live", "Alert parents"],
    connects: ["fees-finance", "student-management", "communication"],
    integrations: ["GPS tracking"],
  },
  library: {
    mock: "table",
    table: {
      title: "Library · Circulation today",
      kpis: [["Issued today", "48"], ["Due back", "31"], ["Overdue", "9"]],
      columns: ["Book", "Borrower", "Due", "Status"],
      rows: [["The Discovery of India", "Aarav S. · VIII-A", "12 Dec", "Issued"], ["A Brief History of Time", "Diya M. · X-B", "10 Dec", "Overdue"], ["Wings of Fire", "Kabir S. · IX-A", "15 Dec", "Issued"], ["NCERT Science 8", "Meera N. · VIII-A", "11 Dec", "Returned"]],
      badgeColumn: 3,
    },
    workflow: ["Catalogue", "Issue", "Renew or reserve", "Return", "Collect fines"],
    connects: ["student-management", "fees-finance"],
    integrations: [],
  },
  "inventory-assets": {
    mock: "table",
    table: {
      title: "Inventory · Stock & requests",
      kpis: [["Items tracked", "1,240"], ["Low stock", "14"], ["Open requests", "6"]],
      columns: ["Item", "Category", "In stock", "Status"],
      rows: [["Whiteboard markers", "Stationery", "46", "OK"], ["Projector lamps", "AV", "2", "Low"], ["Lab beakers 250ml", "Science lab", "120", "OK"], ["Sports bibs", "Sports", "8", "Low"]],
      badgeColumn: 3,
    },
    workflow: ["Raise a request", "Approve", "Issue a purchase order", "Receive stock", "Allocate & maintain", "Audit"],
    connects: ["governance-administration", "fees-finance"],
    integrations: [],
  },
  "certificates-documents": {
    mock: "table",
    table: {
      title: "Certificates · Approval queue",
      kpis: [["Requests this week", "23"], ["Awaiting approval", "5"], ["Issued", "18"]],
      columns: ["Certificate", "Student", "Requested", "Status"],
      rows: [["Bonafide", "Aarav Sharma", "Mon", "Issued"], ["Transfer certificate", "Kabir Singh", "Tue", "Pending"], ["Character certificate", "Meera Nair", "Tue", "Issued"], ["Bonafide", "Rohan Das", "Wed", "Pending"]],
      badgeColumn: 3,
    },
    workflow: ["Request", "Approve", "Generate from template", "Issue digitally", "Verify"],
    connects: ["student-management", "governance-administration"],
    integrations: ["Digital verification"],
  },
  "visitor-gate-management": {
    mock: "table",
    table: {
      title: "Gate · Today's log",
      kpis: [["Visitors today", "37"], ["On campus now", "6"], ["Pickups verified", "112"]],
      columns: ["Visitor", "Purpose", "Host", "Status"],
      rows: [["R. Kulkarni", "Admission enquiry", "Front office", "Inside"], ["S. Iyer", "Parent meeting", "Ms. Rao", "Inside"], ["Courier", "Delivery", "Admin", "Left"], ["A. Khan", "Student pickup", "Class VI-B", "Left"]],
      badgeColumn: 3,
    },
    workflow: ["Register the visitor", "Check in", "Issue a gate pass", "Check out", "Keep the security log"],
    connects: ["student-management", "communication"],
    integrations: [],
  },
  "reports-analytics": {
    mock: "dashboard",
    workflow: ["Capture", "Connect", "Visualise", "Alert", "Decide"],
    connects: ["governance-administration", "attendance", "fees-finance"],
    integrations: [],
  },
  "governance-administration": {
    mock: "governance",
    workflow: ["Define roles & policies", "Monitor institutional health", "Detect exceptions", "Escalate approvals", "Audit"],
    connects: ["reports-analytics", "hr-staff", "certificates-documents"],
    integrations: ["SSO", "API access"],
  },
};

export const MODULES = base.FEATURES.map((f, i) => ({
  slug: f.slug,
  name: f.name,
  pillar: f.pillar,
  pillarLabel: PILLAR_LABELS[f.pillar],
  icon: f.icon,
  tagline: f.tagline,
  problem: f.problem,
  solution: f.solution,
  capabilities: f.capabilities,
  benefits: f.benefits,
  seoTitle: f.seo_title,
  seoDescription: f.seo_description,
  order: i,
  ...EXTRAS[f.slug],
}));

export const MODULE_BY_SLUG = Object.fromEntries(MODULES.map((m) => [m.slug, m]));

export const modulesByPillar = (pillar) => MODULES.filter((m) => m.pillar === pillar);
