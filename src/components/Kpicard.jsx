// src/components/KpiCard.jsx
import { KPI_ICONS, ArrowUpIcon, ArrowDownIcon } from "./Icons";

// Turns an array of numbers (0-100 scale) into an SVG polyline "points" string.
function toPoints(values, width = 280, height = 70) {
  const max = Math.max(...values);
  const min = Math.min(...values);
  const range = max - min || 1;
  const step = width / (values.length - 1);

  return values
    .map((v, i) => {
      const x = i * step;
      const y = height - ((v - min) / range) * (height - 10) - 5;
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(" ");
}

export default function KpiCard({ card }) {
  const Icon = KPI_ICONS[card.icon];
  const points = toPoints(card.points);
  const isUp = card.trend === "up";

  return (
    <div className={`kpi-card kpi-card--${card.color}`}>
      <div className="kpi-card-top">
        <span className="kpi-card-label">{card.label}</span>
        <span className={`kpi-icon-badge kpi-icon-badge--${card.color}`}>
          <Icon size={18} />
        </span>
      </div>

      <div className="kpi-card-value">{card.value}</div>

      <div className="kpi-card-bottom">
        <span className={`trend-badge trend-badge--${isUp ? "up" : "down"}`}>
          {isUp ? <ArrowUpIcon /> : <ArrowDownIcon />}
          {card.trendValue}
        </span>

        <svg className="sparkline" viewBox="0 0 280 70" preserveAspectRatio="none">
          <polyline
            points={points}
            fill="none"
            className={`sparkline-line sparkline-line--${card.color}`}
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    </div>
  );
}