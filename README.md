# Loan EMI Calculator (React + Vite)

Small EMI calculator built for the Credit Samadhaan Backend Developer sample task.

## Features
- Inputs: loan amount, annual interest rate, tenure (years or months)
- Validation: required, numeric, range checks, whole-number months; inline error messages
- Output: monthly EMI, total interest, total payment (formatted in INR)
- Handles 0% interest edge case
- Calculation logic is a pure function in `src/emi.js`, covered by unit tests

## Formula
`EMI = P × r × (1 + r)^n / ((1 + r)^n − 1)`
where `P` = principal, `r` = annual rate / 12 / 100, `n` = tenure in months.

## Run locally
```bash
npm install
npm run dev      # open http://localhost:5173
npm test         # run unit tests
npm run build    # production build
```

## Structure
```
src/
  emi.js             # calculation, validation, formatting
  emi.test.js        # unit tests (vitest)
  EmiCalculator.jsx  # UI component
  App.jsx, main.jsx, styles.css
```

## Validation limits
Amount ₹10,000 – ₹10,00,00,000 · Rate 0.1% – 36% · Tenure 1 – 360 months
