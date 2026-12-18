/* Pricing model — pure functions shared by the calculator UI and tests.
   Billing unit: active student / learner per month. Teachers, staff,
   administrators and parents are never licensed individually. */

export const MIN_MONTHLY = 3000;

/** price per active student/learner per month, in INR. [lo, hi] = a range. */
export const PRICES = {
  school: { core: 15, professional: 25, enterprise: 40 },
  college: { core: 20, professional: 35, enterprise: [50, 60] },
  coaching: { core: 10, professional: 18, enterprise: 30 },
};

export const PLAN_IDS = ["core", "professional", "enterprise"];

const range = (v) => (Array.isArray(v) ? v : [v, v]);

/**
 * @returns {{unit:[number,number], raw:[number,number], monthly:[number,number],
 *            yearly:[number,number], minimumApplied:boolean, isRange:boolean}}
 */
export function estimate({ institution = "school", plan = "professional", learners = 0 }) {
  const table = PRICES[institution];
  if (!table) throw new Error(`Unknown institution: ${institution}`);
  if (!(plan in table)) throw new Error(`Unknown plan: ${plan}`);

  const n = Math.max(0, Math.floor(Number(learners) || 0));
  const unit = range(table[plan]);
  const raw = unit.map((u) => u * n);
  const monthly = n === 0 ? [0, 0] : raw.map((r) => Math.max(r, MIN_MONTHLY));
  return {
    unit,
    raw,
    monthly,
    yearly: monthly.map((m) => m * 12),
    minimumApplied: n > 0 && raw[0] < MIN_MONTHLY,
    isRange: unit[0] !== unit[1],
  };
}

/** Indian digit grouping, e.g. 300000 -> "3,00,000". */
export function inr(value) {
  return Math.round(Number(value) || 0).toLocaleString("en-IN");
}
