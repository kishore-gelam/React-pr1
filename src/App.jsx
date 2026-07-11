// src/App.jsx
import { useState } from "react";
import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import FilterBar from "./components/Filterbar";
import KpiCard from "./components/KpiCard";
import BranchChart from "./components/BranchChart";
import { kpiCards, branchPerformance, regions, clusters, branches } from "./data/dashboardData";
import "./App.css";
import gklogo from "./assets/GK logo.jpeg";

const currentUser = {
  name: "kishore",
  role: "Super Admin",
  avatarUrl: "https://i.pravatar.cc/64?img=12",
};

export default function App() {
  const [activeNav, setActiveNav] = useState("dashboard");
  const [search, setSearch] = useState("");

  // Filters are controlled state — this is a good first real useState example:
  // each select/input updates one field of this object.
  const [filters, setFilters] = useState({
    region: regions[0],
    cluster: clusters[0],
    branch: branches[3],
    date: new Date().toISOString().slice(0, 10),
  });

  // Data actually shown on screen. In a real app this would come from an API
  // call triggered by handleApplyFilters(); for now it's the same mock data.
  const [appliedFilters, setAppliedFilters] = useState(filters);

  function handleApplyFilters() {
    setAppliedFilters(filters);
    // TODO: call your FastAPI endpoint here, e.g.
    // fetch(`/api/dashboard?region=${filters.region}&branch=${filters.branch}`)
  }

  return (
    <div className="app-shell">
      <Sidebar activeKey={activeNav} onNavigate={setActiveNav} user={currentUser} />

      <div className="app-main">
        <Header
          title="Dashboard"
          user={currentUser}
          searchValue={search}
          onSearchChange={setSearch}
        />

        <main className="app-content">
          <FilterBar filters={filters} onChange={setFilters} onApply={handleApplyFilters} />

          <div className="kpi-grid">
            {kpiCards.map((card) => (
              <KpiCard key={card.key} card={card} />
            ))}
          </div>

          <BranchChart data={branchPerformance} />
        </main>
      </div>
    </div>
  );
}