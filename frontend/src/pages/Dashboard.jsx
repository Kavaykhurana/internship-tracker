import { useEffect } from 'react';
import StatsCard from '../components/StatsCard';
import useApplications from '../hooks/useApplications';

const Dashboard = () => {
  const { stats, statsLoading, error, fetchStats } = useApplications();

  useEffect(() => {
    fetchStats();
  }, [fetchStats]);

  const cards = [
    { label: 'Total Applications', count: stats?.total || 0, icon: '\uD83D\uDCCB', color: '#3b82f6' },
    { label: 'Offers', count: stats?.offers || 0, icon: '\uD83C\uDFC6', color: '#22c55e' },
    { label: 'Interviews', count: stats?.interviews || 0, icon: '\uD83D\uDC64', color: '#eab308' },
    { label: 'Rejections', count: stats?.rejections || 0, icon: '\uD83D\uDE14', color: '#ef4444' },
  ];

  return (
    <div className="page">
      <div className="page-header">
        <h1>Dashboard</h1>
        <p>Overview of your internship journey</p>
      </div>

      {error && <div className="inline-alert">{error}</div>}

      {statsLoading ? (
        <div className="stats-grid">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="stats-card skeleton">
              <div className="skeleton-icon" />
              <div className="skeleton-text">
                <div className="skeleton-line skeleton-count" />
                <div className="skeleton-line skeleton-label" />
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="stats-grid">
          {cards.map((card) => (
            <StatsCard key={card.label} {...card} />
          ))}
        </div>
      )}
    </div>
  );
};

export default Dashboard;
