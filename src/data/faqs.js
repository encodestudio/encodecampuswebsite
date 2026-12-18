import base from "./base.json";

export const FAQ_CATEGORIES = {
  product: "Product",
  data: "Data",
  pricing: "Pricing",
  operations: "Operations",
  enterprise: "Enterprise",
};

export const FAQS = base.FAQS.map(([category, question, answer]) => ({
  category,
  categoryLabel: FAQ_CATEGORIES[category],
  question,
  answer,
}));

/** The handful shown on the homepage. */
export const HOME_FAQS = [0, 1, 7, 8, 4, 6, 12, 3].map((i) => FAQS[i]).filter(Boolean);
