// src/data/dashboardData.js
// Central place for all dashboard mock data.
// Later you can replace these arrays with data fetched from your FastAPI backend.

export const navItems = [
  { key: "dashboard", label: "Dashboard", icon: "grid" },
  { key: "hierarchy", label: "Hierarchy Management", icon: "map" },
  { key: "users", label: "User Management", icon: "users" },
  { key: "scheme", label: "Scheme Management", icon: "bank" },
  { key: "forms", label: "Forms Management", icon: "doc" },
  { key: "routes", label: "Routes Management", icon: "route" },
  { key: "circulars", label: "Circulars", icon: "megaphone" },
];

export const regions = ["NTR", "Krishna", "Guntur", "Eluru"];
export const clusters = ["Beta-02", "Alpha-01", "Gamma-03"];
export const branches = ["Branch 1", "Branch 2", "Branch 3", "Branch 4"];

// Sparkline points are just relative y-values (0-100), the chart scales them.
export const kpiCards = [
  {
    key: "business",
    label: "Total Business",
    value: "₹84.2M",
    trend: "up",
    trendValue: "12.4%",
    color: "blue",
    icon: "briefcase",
    points: [20, 35, 25, 45, 40, 60, 55, 75, 70, 90],
  },
  {
    key: "disbursement",
    label: "Total Disbursement",
    value: "₹62.8M",
    trend: "up",
    trendValue: "8.1%",
    color: "green",
    icon: "dollar",
    points: [15, 30, 20, 40, 30, 55, 45, 65, 60, 80],
  },
  {
    key: "collection",
    label: "Total Collection",
    value: "₹108.4M",
    trend: "down",
    trendValue: "2.3%",
    color: "red",
    icon: "check",
    points: [80, 60, 70, 45, 55, 30, 40, 20, 35, 15],
  },
];

// Branch performance breakdown (values in ₹ millions)
export const branchPerformance = [
  { branch: "BH-01", business: 18, disbursement: 11, collection: 8 },
  { branch: "BH-02", business: 27, disbursement: 20, collection: 14 },
  { branch: "BH-03", business: 15, disbursement: 9, collection: 5 },
  { branch: "BH-04", business: 22, disbursement: 16, collection: 11 },
];