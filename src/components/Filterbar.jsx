// src/components/FilterBar.jsx
import { CalendarIcon } from "./Icons";
import { regions, clusters, branches } from "../data/dashboardData";

export default function FilterBar({ filters, onChange, onApply }) {
  const handle = (field) => (e) => onChange({ ...filters, [field]: e.target.value });

  return (
    <section className="filter-bar">
      <div className="filter-field">
        <label>Region</label>
        <select value={filters.region} onChange={handle("region")}>
          {regions.map((r) => (
            <option key={r} value={r}>{r}</option>
          ))}
        </select>
      </div>

      <div className="filter-field">
        <label>Cluster</label>
        <select value={filters.cluster} onChange={handle("cluster")}>
          {clusters.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
      </div>

      <div className="filter-field">
        <label>Branch</label>
        <select value={filters.branch} onChange={handle("branch")}>
          {branches.map((b) => (
            <option key={b} value={b}>{b}</option>
          ))}
        </select>
      </div>

      <div className="filter-field">
        <label>Date</label>
        <div className="date-input">
          <CalendarIcon />
          <input
            type="date"
            value={filters.date}
            onChange={handle("date")}
          />
        </div>
      </div>

      <button className="btn-primary" onClick={onApply}>
        Apply Filters
      </button>
    </section>
  );
}