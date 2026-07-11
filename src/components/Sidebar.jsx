// src/components/Sidebar.jsx
import { navItems } from "../data/dashboardData";
import { NAV_ICONS } from "./Icons";
// in Sidebar.jsx, near the top
import gkLogo from "../assets/GK logo.jpeg";

export default function Sidebar({ activeKey, onNavigate, user }) {
  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
<img src={gkLogo} alt="GK logo" className="sidebar-logo" />
        <span className="sidebar-title">Super Admin</span>
      </div>

      <nav className="sidebar-nav">
        {navItems.map((item) => {
          const Icon = NAV_ICONS[item.icon];
          const isActive = item.key === activeKey;
          return (
            <button
              key={item.key}
              className={`nav-item${isActive ? " nav-item--active" : ""}`}
              onClick={() => onNavigate?.(item.key)}
            >
              <Icon className="nav-icon" />
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>

      <div className="sidebar-footer">
        <img className="avatar avatar--sm" src={user.avatarUrl} alt={user.name} />
        <div className="sidebar-footer-text">
          <span className="sidebar-footer-name">{user.name}</span>
          <span className="sidebar-footer-role">{user.role}</span>
        </div>
        <button className="icon-btn" title="Log out">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <path d="M9 4H5a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h4" />
            <path d="M16 17l5-5-5-5" />
            <path d="M21 12H9" />
          </svg>
        </button>
      </div>
    </aside>
  );
}