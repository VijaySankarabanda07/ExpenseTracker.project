# ExpenseFlow Frontend — React + Vite Dashboard

The interactive web interface for **ExpenseFlow**, built with **React 19**, **Vite 8**, **Axios**, and **Recharts**. It connects to the Spring Boot backend at `http://localhost:9999/expense` to manage and visualize personal expenses.

---

## Features

- **Dashboard Summary Cards:** Displays total spending (`₹`), total transaction count, and number of active categories.
- **Add & Edit Form:** Supports creating new expenses and editing existing records inline with form validation.
- **Data Visualizations (Recharts):**
  - **Category Breakdown:** Pie chart of spending per category.
  - **Monthly Trend:** Bar chart aggregating expenses by month (`YYYY-MM`).
- **Expense History Table:**
  - Filter by category (`Food`, `Transport`, `Shopping`, `Bills`, `Entertainment`, `Health`, `Other`)
  - Sort by date (`Newest first` / `Oldest first`)
  - Reset filters, view filtered total, delete single entries, clear all entries, or export visible rows to `expenseflow-report.csv`.
- **Resilient UX:** Inline loading indicator, success banners, and error alerts with a one-click **Retry** button.

---

## Tech Stack

- **React** `19.3.1`
- **Vite** `8.4.3`
- **Axios** `1.22.0`
- **Recharts** `3.11.3`

---

## Backend Connection

Configured in `src/App.jsx`:

```javascript
const API_BASE_URL = 'http://localhost:9999/expense';
```

Make sure the Spring Boot backend is running on port `9999` before using the dashboard.

---

## Scripts

```bash
# Install dependencies
npm install

# Start development server (http://localhost:5173)
npm run dev

# Run ESLint checks
npm run lint

# Build for production
npm run build

# Preview production build
npm run preview
```
