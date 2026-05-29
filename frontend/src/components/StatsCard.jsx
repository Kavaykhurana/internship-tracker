const StatsCard = ({ label, count, icon, color }) => {
  return (
    <div className="stats-card" style={{ borderLeftColor: color }}>
      <div className="stats-card-icon" style={{ color }}>{icon}</div>
      <div className="stats-card-content">
        <span className="stats-card-count">{count}</span>
        <span className="stats-card-label">{label}</span>
      </div>
    </div>
  );
};

export default StatsCard;
