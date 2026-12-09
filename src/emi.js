// Pure calculation + validation logic (kept separate from UI so it is easy to test).

export const LIMITS = {
  amount: { min: 10000, max: 100000000 },   // Rs 10,000 to Rs 10 crore
  rate: { min: 0.1, max: 36 },              // % per year
  months: { min: 1, max: 360 },             // up to 30 years
};

/**
 * EMI = P * r * (1+r)^n / ((1+r)^n - 1)
 * P = principal, r = monthly rate (annual / 12 / 100), n = months.
 * If r = 0, EMI is simply P / n.
 */
export function calculateEmi(principal, annualRate, months) {
  const r = annualRate / 12 / 100;
  let emi;
  if (r === 0) {
    emi = principal / months;
  } else {
    const f = Math.pow(1 + r, months);
    emi = (principal * r * f) / (f - 1);
  }
  const totalPayment = emi * months;
  const totalInterest = totalPayment - principal;
  return { emi, totalInterest, totalPayment };
}

/** Returns an object of error messages keyed by field. Empty object = valid. */
export function validate({ amount, rate, months }) {
  const errors = {};
  const check = (key, value, label, unit = "", integer = false) => {
    const { min, max } = LIMITS[key];
    if (value === "" || value === null || value === undefined) {
      errors[key] = `${label} is required`;
    } else if (!Number.isFinite(Number(value))) {
      errors[key] = `${label} must be a number`;
    } else if (integer && !Number.isInteger(Number(value))) {
      errors[key] = `${label} must be a whole number`;
    } else if (Number(value) < min || Number(value) > max) {
      errors[key] = `${label} must be between ${min.toLocaleString("en-IN")}${unit} and ${max.toLocaleString("en-IN")}${unit}`;
    }
  };
  check("amount", amount, "Loan amount");
  check("rate", rate, "Interest rate", "%");
  check("months", months, "Tenure", " months", true);
  return errors;
}

export const formatINR = (n) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 2,
  }).format(n);
