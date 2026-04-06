# Finance Dashboard UI

A clean, responsive Finance Dashboard UI built with React, Vite, Tailwind CSS, and Recharts.

## Features

- Dashboard overview with summary cards (Total Balance, Income, Expenses)
- Time-based visualizations (line and bar charts)
- Categorical visualization (spending breakdown pie)
- Transactions list with filtering, search, and role-based actions
- Role simulation: Viewer (read-only) and Admin (add/delete/export)
- Insights section with basic analysis and recommendations
- Dark mode and data persistence using localStorage
- Export data as CSV or JSON

## Tech Stack

- React
- Vite
- Tailwind CSS
- Recharts
- lucide-react (icons)

## Setup

1. Install dependencies:

   npm install

2. Run dev server:

   npm run dev

3. Build:

   npm run build

4. Preview production build:

   npm run preview

## Project Structure

- src/
  - components/ - React components for dashboard, charts, transactions, admin
  - context/ - FinanceContext for global state (transactions, role, filters)
  - App.jsx - App wrapper with dark mode toggle
  - main.jsx - Entry

## Screenshots

![Dashboard Overview](./images/dashboard-overview.png)

![Transactions View](./images/transactions-view.png)

## Notes

- All data is stored in browser `localStorage`.
- Role switching is available in the header.
- This project uses mock data but is structured to connect to an API.

---

Good luck with your submission!