/* Illustrative figures used by the product mock-ups across the site.
   All numbers are sample data, and every mock is labelled as such. */

export const DASH = {
  kpis: [
    { label: "Students", value: 12480, delta: "+3.4%", up: true, spark: [11800, 11900, 12050, 12120, 12300, 12390, 12480] },
    { label: "Attendance", value: 94.2, suffix: "%", decimals: 1, delta: "+1.8%", up: true, spark: [91.8, 92.4, 91.9, 93.1, 93.6, 94.0, 94.2] },
    { label: "Fee collection", value: 86.4, suffix: "%", decimals: 1, delta: "₹1.08 Cr", up: true, spark: [62, 68, 71, 77, 81, 84, 86.4] },
    { label: "Data quality", value: 96, suffix: "%", delta: "Excellent", up: true, spark: [92, 93, 93, 94, 95, 95, 96] },
  ],
  attendance: { labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"], data: [92.1, 93.4, 91.8, 94.6, 95.2, 93.1] },
  fees: [
    { label: "Apr", value: 72 }, { label: "May", value: 65 }, { label: "Jun", value: 81 },
    { label: "Jul", value: 88 }, { label: "Aug", value: 84 }, { label: "Sep", value: 86 },
  ],
  health: [
    { label: "Academic performance", value: 92, tone: "ok" },
    { label: "Attendance compliance", value: 98, tone: "ok" },
    { label: "Fee collection", value: 91, tone: "warn" },
    { label: "Data quality", value: 96, tone: "ok" },
  ],
};

export const FINANCE = {
  demand: "₹1.25 Cr", collected: "₹1.08 Cr", outstanding: "₹17 L", overdue: "₹8.2 L", rate: 86.4,
  ageing: [
    { label: "0–30 days", value: 9.1 }, { label: "31–60 days", value: 4.6 },
    { label: "61–90 days", value: 2.1 }, { label: "90+ days", value: 1.2 },
  ],
  payments: [
    ["Aarav Sharma · VIII-A", "₹12,500", "UPI"],
    ["Diya Menon · X-B", "₹18,200", "Card"],
    ["Kabir Singh · IX-A", "₹9,800", "Counter"],
  ],
};

export const ACADEMICS = {
  cards: [["Class average", "78.4%"], ["Attendance", "94.8%"], ["Students at risk", "23"], ["Top improvement", "+12.4%"]],
  subjects: [
    { label: "Mathematics", value: 82 }, { label: "Science", value: 76 }, { label: "English", value: 88 },
    { label: "Social Science", value: 71 }, { label: "Second language", value: 79 },
  ],
  insight: "Mathematics performance has improved 8.2% over the previous assessment cycle.",
};

export const ADMISSIONS = {
  funnel: [
    { label: "Enquiries", value: 1840 }, { label: "Applications", value: 1210 }, { label: "Verification", value: 960 },
    { label: "Assessment", value: 720 }, { label: "Selection", value: 540 }, { label: "Admission", value: 468 },
  ],
  sources: [
    { label: "Website", value: 38 }, { label: "Walk-in", value: 27 }, { label: "Referral", value: 21 }, { label: "Campaign", value: 14 },
  ],
};

export const GOVERNANCE = {
  score: 94,
  bars: [
    { label: "Student data", value: 96 }, { label: "Attendance", value: 98 }, { label: "Fee collection", value: 91 },
    { label: "Exam completion", value: 100 }, { label: "Staff data completeness", value: 94 },
  ],
  counters: [["Critical alerts", "03"], ["Pending approvals", "12"], ["Data exceptions", "18"]],
  alerts: [
    { tone: "crit", text: "Class IX-B attendance below 85% for 3 days" },
    { tone: "warn", text: "14 fee accounts overdue beyond 30 days" },
    { tone: "warn", text: "Transfer-certificate approval past SLA" },
  ],
  quality: [["Completeness", "96%"], ["Duplicates", "12"], ["Missing documents", "28"], ["Freshness", "98%"]],
  provenance: ["Parent submitted", "Admin verified", "Imported from legacy system", "Last updated 2 hours ago"],
};

export const ATTENDANCE = {
  rows: ["VI-A", "VII-B", "VIII-A", "IX-B", "X-A"],
  cols: ["Mon", "Tue", "Wed", "Thu", "Fri"],
  values: [
    [96, 95, 97, 96, 94],
    [93, 94, 92, 95, 93],
    [97, 96, 96, 98, 97],
    [88, 84, 82, 86, 90],
    [95, 96, 94, 95, 97],
  ],
};

export const TIMETABLE = {
  days: ["Mon", "Tue", "Wed", "Thu", "Fri"],
  periods: [
    ["Maths", "Science", "English", "Maths", "Hindi"],
    ["English", "Maths", "Science", "Social", "Maths"],
    ["Science", "Hindi", "Maths", "English", "Science"],
    ["Social", "English", "Social", "Science", "English"],
    ["Hindi", "Art", "PE", "Hindi", "Social"],
  ],
  conflict: [2, 1],
};

export const TRANSPORT = {
  routes: [
    { name: "Route 4 · Kothrud", students: 38, status: "On time", tone: "ok", eta: "07:42" },
    { name: "Route 7 · Baner", students: 41, status: "5 min late", tone: "warn", eta: "07:55" },
    { name: "Route 2 · Aundh", students: 36, status: "On time", tone: "ok", eta: "07:38" },
  ],
};

export const HR = {
  headcount: [
    { label: "Teaching", value: 62, color: "var(--blue)" },
    { label: "Support", value: 18, color: "var(--cyan)" },
    { label: "Admin", value: 14, color: "#7c9cf5" },
    { label: "Management", value: 6, color: "var(--navy-600)" },
  ],
  leave: [["R. Iyer", "Casual leave · 2 days", "Pending"], ["S. Patil", "Medical leave · 3 days", "Approved"], ["M. Rao", "Casual leave · 1 day", "Pending"]],
};

export const PEOPLE_VIEWS = {
  management: { label: "Management", line: "See the institution.", items: ["Live dashboard", "Governance & alerts", "Analytics", "Approvals"] },
  teacher: { label: "Teachers", line: "Run your classroom.", items: ["Timetable", "Attendance", "Homework", "Marks entry"] },
  parent: { label: "Parents", line: "Stay connected.", items: ["Attendance", "Fees & receipts", "Homework & results", "Transport tracking"] },
};
