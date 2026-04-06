# NeoBank — Finance Dashboard UI

> A precision financial command center built with React, inspired by modern neo-banking interfaces like Ramp and Mercury.

**Live:** Run locally with `npm run dev`  
**Author:** Shanmukha Praneet Atmuri (praneetatmuri@gmail.com)

---

## Overview

NeoBank is a clean, interactive finance dashboard that allows users to track financial activity, explore transactions, understand spending patterns, and manage access roles. The design follows Swiss-inspired minimalism — expansive white space, structural borders (no shadows), geometric typography, and surgical color application.

### Design Philosophy
- **High-contrast minimalism** — Pure white backgrounds with structural gray panels
- **Typography-first** — Space Grotesk for display numbers, Plus Jakarta Sans for body
- **Zero visual noise** — No drop shadows, no gradients (except chart fills), structure defined by 1px borders
- **Color as information** — Purple (#5306f9) for primary actions, Emerald for income, Crimson for expenses

---

## Features

### Core Requirements

| Requirement | Implementation |
|---|---|
| **Dashboard Overview** | Summary cards (Balance, Inbound, Outbound), Balance Velocity area chart, Top Outflows donut chart |
| **Transactions Section** | Searchable & filterable ledger with sorting, pagination, category badges, status indicators |
| **Role-Based UI** | Admin/Viewer toggle in sidebar — Admin can add/edit/delete transactions; Viewer is read-only |
| **Insights Section** | Burn rate headline, highest spending category, savings rate, monthly delta bar chart, top merchants |
| **State Management** | React Context + useReducer for global state (transactions, role, filters, active tab) |
| **Responsive Design** | Sidebar collapses on tablet, hides on mobile. Metric grid and charts stack vertically |

### Optional Enhancements (Implemented)

- ✅ **Data Persistence** — LocalStorage saves all state across sessions
- ✅ **Export Functionality** — Export transactions as CSV or JSON
- ✅ **Dark/Light awareness** — Clean light theme (design-intentional)
- ✅ **Animations** — Smooth chart animations, hover transitions
- ✅ **Empty States** — Graceful handling when no data exists
- ✅ **Access Management** — Settings page with team user list, role dropdowns, and locked viewer overlay

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | React 18 (Vite) |
| Charts | Recharts |
| Icons | Google Material Symbols |
| Fonts | Space Grotesk, Plus Jakarta Sans |
| State | React Context + useReducer |
| Styling | Vanilla CSS (custom design system) |
| Persistence | localStorage |
| Currency | INR (₹) |

---

## Project Structure

```
finance-dashboard/
├── index.html              # Entry HTML with fonts & icons
├── package.json
├── vite.config.js
├── README.md
└── src/
    ├── main.jsx            # React entry point
    ├── App.jsx             # App shell with sidebar layout
    ├── index.css           # Complete design system (tokens, components)
    ├── context/
    │   └── AppContext.jsx   # Global state (useReducer + localStorage)
    ├── data/
    │   └── mockData.js      # Transaction generator, formatters, colors
    └── components/
        ├── Sidebar.jsx          # Navigation + admin toggle + user info
        ├── SummaryCards.jsx      # 3 metric cards with trend badges
        ├── BalanceTrend.jsx      # Area chart (balance velocity)
        ├── SpendingBreakdown.jsx # Donut chart (top outflows)
        ├── TransactionList.jsx   # Full ledger with search/filter/sort/export
        ├── Insights.jsx          # Analytics: burn rate, charts, top merchants
        ├── AccessManagement.jsx  # Team access settings (RBAC demo)
        └── TransactionModal.jsx  # Add/edit transaction form
```

---

## Setup & Run

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

The app runs at `http://localhost:5173/`

---

## Screens

### 1. Dashboard Overview
The main view showing financial vitals — three metric cards (Total Balance, 30-day Inbound, 30-day Outbound), a Balance Velocity area chart, a Top Outflows donut chart, and recent transactions.

### 2. Transactions Ledger
Full searchable/filterable transaction history with:
- Text search across descriptions and categories
- Filter pills (All / Inbound / Outbound)
- Category dropdown filter
- Sortable columns (Date, Category, Amount)
- Pagination (10 per page)
- CSV/JSON export
- Admin: inline edit & delete actions

### 3. Financial Insights
Algorithmic breakdown with:
- Dynamic burn rate headline
- Highest spending category with progress bar
- Savings rate with threshold indicator
- Average monthly spending
- Monthly delta bar chart (Income vs Expense)
- Top 5 spending categories with ranked progress bars

### 4. Access Management (Settings)
- **Admin mode:** Team user table with role dropdowns (Admin/Viewer/Accountant) and revoke buttons
- **Viewer mode:** Locked overlay with instruction to enable Admin Mode

---

## State Management Approach

All application state is managed through a single React Context with `useReducer`:

- **Transactions** — Full CRUD operations (add, edit, delete)
- **Role** — `admin` or `viewer`, toggled via sidebar switch
- **Filters** — Search query, type filter, category filter, sort field/order
- **Active Tab** — Current page navigation
- **Persistence** — Entire state serialized to `localStorage` on every change

This approach provides predictable state updates, easy debugging, and clean separation between state logic and UI components.

---

## Key Design Decisions

1. **No Tailwind** — Custom CSS design system with CSS variables for full control over the Swiss-minimal aesthetic
2. **INR Currency** — All amounts displayed in Indian Rupees with `en-IN` locale formatting
3. **Linear chart interpolation** — Sharp angles (no smoothing) on the area chart for data precision
4. **Mock data generator** — Realistic 6-month transaction history with Indian merchants (Swiggy, Flipkart, IRCTC, etc.)
5. **Role simulation** — Frontend-only RBAC via context state, no authentication needed

---

## Author

**Shanmukha Praneet Atmuri**  
praneetatmuri@gmail.com
