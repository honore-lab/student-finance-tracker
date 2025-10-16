# 💰 Student Finance Tracker

A responsive, accessible web app that helps students track their spending, categorize transactions, and visualize their finances.  
Built using **vanilla HTML, CSS, and JavaScript**, this app demonstrates clean modular design, regex validation, sorting, and persistence via `localStorage`.

---

##  Live Demo
[GitHub Pages Link](https://honore-lab.github.io/student-finance-tracker)

---

##  Project Overview

**Chosen Theme:** Student Finance Tracker  
**Purpose:** Help students manage their daily expenses, visualize spending trends, and stay within their budget.

### Core Features
- Add, edit, and delete transactions
- Sort and filter transactions by date, amount, or description
- Regex-powered live search
- Dashboard with total spending, top category, and 7-day trend
- Local storage persistence (auto-saves data)
- Import/export data as JSON (with validation)
- Currency management and caps in settings
- Accessible (keyboard navigation, ARIA live regions, focus styles)
- Responsive design for mobile, tablet, and desktop

---

##  Data Model

Each record follows this structure:

```json
{
  "id": "txn_001",
  "description": "Lunch at cafeteria",
  "amount": 12.50,
  "category": "Food",
  "date
