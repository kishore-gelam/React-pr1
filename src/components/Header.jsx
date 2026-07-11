// src/components/Header.jsx
import { SearchIcon, BellIcon } from "./Icons";

export default function Header({ title, user, searchValue, onSearchChange }) {
  return (
    <header className="header">
      <h1 className="header-title">{title}</h1>

      <div className="header-actions">
        <div className="search-box">
          <SearchIcon className="search-icon" />
          <input
            type="text"
            placeholder="Search..."
            value={searchValue}
            onChange={(e) => onSearchChange?.(e.target.value)}
          />
        </div>

        <button className="icon-btn icon-btn--ring" title="Notifications">
          <BellIcon />
        </button>

        <img className="avatar" src={user.avatarUrl} alt={user.name} />
      </div>
    </header>
  );
}