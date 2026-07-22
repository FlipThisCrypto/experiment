import React from 'react';
import { useDashboard } from '../context/DashboardContext';
import '../styles/dashboard.css';

export const Dashboard: React.FC = () => {
  const { metrics, activity, loading } = useDashboard();

  if (loading) {
    return (
      <div className="dashboard" role="alert" aria-live="polite">
        <h2>Loading dashboard data...</h2>
      </div>
    );
  }

  return (
    <div className="dashboard" role="main" aria-label="Dashboard Overview">
      <h2>Dashboard</h2>
      <section aria-labelledby="metrics-heading" className="dashboard-metrics">
        <h2 id="metrics-heading" className="visually-hidden">Metrics</h2>
        <div
          className="metric-card"
          role="article"
          aria-label={`${metrics.sessions} Outreach Sessions`}
        >
          <h3>Outreach Sessions</h3>
          <p>{metrics.sessions}</p>
        </div>
        <div
          className="metric-card"
          role="article"
          aria-label={`${metrics.individuals} Individuals Served`}
        >
          <h3>Individuals Served</h3>
          <p>{metrics.individuals}</p>
        </div>
        <div
          className="metric-card"
          role="article"
          aria-label={`${metrics.resources} Resources Distributed`}
        >
          <h3>Resources Distributed</h3>
          <p>{metrics.resources}</p>
        </div>
      </section>
      <section aria-labelledby="activity-heading" className="dashboard-content">
        <h2 id="activity-heading" className="visually-hidden">Recent Activity</h2>
        <h3>Recent Activity</h3>
        <div className="activity-list" role="list">
          {activity.map((item) => (
            <div
              key={item.id}
              className="activity-item"
              role="listitem"
              aria-label={`${item.action} on ${new Date(item.timestamp).toLocaleDateString()}: ${item.details}`}
            >
              <time
                className="activity-timestamp"
                dateTime={new Date(item.timestamp).toISOString()}
              >
                {new Date(item.timestamp).toLocaleDateString()}
              </time>
              <div className="activity-text">
                <strong>{item.action}</strong>
                <p>{item.details}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};