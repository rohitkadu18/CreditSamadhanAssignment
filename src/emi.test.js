import { describe, it, expect } from "vitest";
import { calculateEmi, validate } from "./emi.js";

describe("calculateEmi", () => {
  it("matches a known value (10 lakh, 10%, 12 months)", () => {
    const { emi } = calculateEmi(1000000, 10, 12);
    expect(emi).toBeCloseTo(87915.89, 1);
  });
  it("handles 0% interest", () => {
    const r = calculateEmi(120000, 0, 12);
    expect(r.emi).toBe(10000);
    expect(r.totalInterest).toBe(0);
  });
});

describe("validate", () => {
  it("accepts good input", () => {
    expect(validate({ amount: 500000, rate: 9, months: 60 })).toEqual({});
  });
  it("rejects empty, negative and fractional tenure", () => {
    const e = validate({ amount: "", rate: -1, months: 2.5 });
    expect(e.amount).toBeDefined();
    expect(e.rate).toBeDefined();
    expect(e.months).toBeDefined();
  });
});
