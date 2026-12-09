import { useMemo, useState } from "react";
import { calculateEmi, validate, formatINR, LIMITS } from "./emi.js";

export default function EmiCalculator() {
  const [amount, setAmount] = useState("500000");
  const [rate, setRate] = useState("9.5");
  const [tenure, setTenure] = useState("5");
  const [unit, setUnit] = useState("years"); // "years" | "months"

  const months = useMemo(() => {
    if (tenure === "" || !Number.isFinite(Number(tenure))) return tenure;
    return unit === "years" ? Number(tenure) * 12 : Number(tenure);
  }, [tenure, unit]);

  const errors = useMemo(() => validate({ amount, rate, months }), [amount, rate, months]);
  const isValid = Object.keys(errors).length === 0;

  const result = useMemo(
    () => (isValid ? calculateEmi(Number(amount), Number(rate), Number(months)) : null),
    [isValid, amount, rate, months]
  );

  return (
    <section className="card" aria-labelledby="title">
      <h1 id="title">Loan EMI Calculator</h1>

      <Field
        id="amount"
        label="Loan amount (₹)"
        value={amount}
        onChange={setAmount}
        error={errors.amount}
        min={LIMITS.amount.min}
        max={LIMITS.amount.max}
        step="1000"
      />
      <Field
        id="rate"
        label="Interest rate (% per year)"
        value={rate}
        onChange={setRate}
        error={errors.rate}
        min={LIMITS.rate.min}
        max={LIMITS.rate.max}
        step="0.1"
      />

      <div className="field">
        <label htmlFor="tenure">Tenure</label>
        <div className="row">
          <input
            id="tenure"
            type="number"
            inputMode="decimal"
            value={tenure}
            onChange={(e) => setTenure(e.target.value)}
            aria-invalid={Boolean(errors.months)}
            aria-describedby={errors.months ? "tenure-error" : undefined}
            className={errors.months ? "invalid" : ""}
          />
          <select value={unit} onChange={(e) => setUnit(e.target.value)} aria-label="Tenure unit">
            <option value="years">Years</option>
            <option value="months">Months</option>
          </select>
        </div>
        {errors.months && (
          <p id="tenure-error" className="error" role="alert">
            {errors.months}
          </p>
        )}
      </div>

      <div className="results" aria-live="polite">
        {result ? (
          <>
            <Result label="Monthly EMI" value={formatINR(result.emi)} big />
            <Result label="Total interest" value={formatINR(result.totalInterest)} />
            <Result label="Total payment" value={formatINR(result.totalPayment)} />
          </>
        ) : (
          <p className="hint">Enter valid values to see your EMI.</p>
        )}
      </div>
    </section>
  );
}

function Field({ id, label, value, onChange, error, ...rest }) {
  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      <input
        id={id}
        type="number"
        inputMode="decimal"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
        className={error ? "invalid" : ""}
        {...rest}
      />
      {error && (
        <p id={`${id}-error`} className="error" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}

function Result({ label, value, big }) {
  return (
    <div className={`result ${big ? "big" : ""}`}>
      <span>{label}</span>
      <strong>{value}</strong>
    </div>
  );
}
