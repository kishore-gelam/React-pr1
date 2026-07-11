// src/components/BranchChart.jsx
// A grouped bar chart (business / disbursement / collection per branch) with a
// dashed trend-line connecting the "business" bars, similar to the reference
// dashboard. Built with plain CSS bars + one SVG overlay for the line, so it
// needs no charting library.

const Y_AXIS_STEPS = [30, 25, 20, 15, 10, 5, 0]; // in millions, top -> bottom
const MAX_VALUE = 30;
const SERIES = [
  { key: "business", className: "bar--business" },
  { key: "disbursement", className: "bar--disbursement" },
  { key: "collection", className: "bar--collection" },
];

export default function BranchChart({ data }) {
  const groupWidth = 100 / data.length;

  // Center (as % of chart width) of the "business" bar in each group, used to
  // plot the dashed trend line + dot markers over the bars.
  const linePoints = data.map((row, i) => {
    const leftPct = i * groupWidth + groupWidth / 6; // business bar is the 1st of 3
    const topPct = 100 - (row.business / MAX_VALUE) * 100;
    return { x: leftPct, y: topPct };
  });

  const polylinePoints = linePoints.map((p) => `${p.x},${p.y}`).join(" ");

  return (
    <section className="branch-chart-card">
      <div className="branch-chart-header">
        <div>
          <h2>Branch Performance Breakdown</h2>
          <p>Comparative analysis of key financial vectors across sub-branches</p>
        </div>
        <ul className="legend">
          <li><span className="legend-dot legend-dot--business" />Business</li>
          <li><span className="legend-dot legend-dot--disbursement" />Disbursement</li>
          <li><span className="legend-dot legend-dot--collection" />Collection</li>
        </ul>
      </div>

      <div className="chart-body">
        <div className="y-axis">
          {Y_AXIS_STEPS.map((step) => (
            <span key={step}>{step}M</span>
          ))}
        </div>

        <div className="chart-area">
          {/* horizontal gridlines */}
          <div className="gridlines">
            {Y_AXIS_STEPS.map((step) => (
              <div key={step} className="gridline" />
            ))}
          </div>

          {/* dashed trend line + dots, drawn in percentage-based SVG space */}
          <svg className="trend-overlay" viewBox="0 0 100 100" preserveAspectRatio="none">
            <polyline
              points={polylinePoints}
              fill="none"
              stroke="var(--blue)"
              strokeWidth="0.6"
              strokeDasharray="2 2"
              vectorEffect="non-scaling-stroke"
            />
          </svg>
          {linePoints.map((p, i) => (
            <span
              key={i}
              className="trend-dot"
              style={{ left: `${p.x}%`, top: `${p.y}%` }}
            />
          ))}

          {/* bars */}
          <div className="bars-row">
            {data.map((row) => (
              <div className="bar-group" key={row.branch}>
                {SERIES.map((s) => (
                  <div
                    key={s.key}
                    className={`bar ${s.className}`}
                    style={{ height: `${(row[s.key] / MAX_VALUE) * 100}%` }}
                    title={`${s.key}: ${row[s.key]}M`}
                  />
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="x-axis">
        <span className="x-axis-spacer" />
        {data.map((row) => (
          <span key={row.branch}>{row.branch}</span>
        ))}
      </div>
    </section>
  );
}