# Ledger — Expense Tracker

A responsive, frontend-only personal finance tracker built with React. Transactions are saved in your browser's local storage; there is no backend or database.

## Requirements

- Node.js 18 or newer and npm (used only for the local Vite development/build tools)

## Install and run

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (usually `http://localhost:5173`).

## Production build

```bash
npm run build
npm run preview
```

## Features

- Income, expense, and remaining balance summaries
- Add, edit, and delete transactions with category, date, and type
- Search and filter transaction history by category and type
- Responsive dashboard with recent activity and weekly spending
- Browser localStorage persistence

Use the **Income** transaction type for incoming money. Transactions require a name, amount in Indian rupees, category, and date. Expense categories are Food, Shopping, Travel, Education, Bills, Entertainment, and Others. No transactions are preloaded; summaries are calculated only from records you enter and save on this device.
