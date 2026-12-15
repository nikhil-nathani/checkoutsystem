# Checkout System

A three-step e-commerce checkout: delivery details, shipment and payment, then an order confirmation.

- Delivery form with live validation for email, phone number and address, plus optional dropshipper details (and a dropshipping fee)
- Choice of courier and payment method, with the order summary and total updating as you go
- Order ID and delivery estimate on the final step
- Responsive layout down to phone widths

Live demo: https://nikhil-nathani.github.io/checkoutsystem/

## Stack

- React 19 and TypeScript 6
- Vite 8
- styled-components 6 and react-spring 10 (the animated checkbox)
- Vitest 5 and Testing Library for tests
- ESLint 10 with typescript-eslint

## Running it

Needs Node 20 or newer (the test runner needs Node 22.12+).

```bash
npm install
npm run dev       # http://localhost:5173/checkoutsystem/
npm test
npm run lint
npm run build     # outputs to dist/
npm run deploy    # builds and publishes dist/ to GitHub Pages
```

## 2026 update

Upgraded from the original 2022 version, which was built with Create React App and React 18. It now uses Vite, React 19 and TypeScript, and has tests that walk through the full checkout.
