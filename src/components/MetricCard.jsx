export default function MetricCard({ label, value, unit, color, trend, trendDir }) {
  return (
    <div className={`metric-card ${color}`}>
      <div className="metric-label">{label}</div>
      <div className="metric-value">{value}</div>
      {unit && <div className="metric-unit">{unit}</div>}
      {trend && (
        <div className={`metric-trend ${trendDir}`}>
          {trendDir === 'up' ? '↑' : trendDir === 'down' ? '↓' : '–'} {trend}
        </div>
      )}
    </div>
  );
}
