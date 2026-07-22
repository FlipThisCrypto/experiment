import React from 'react';
import { useDashboard } from '../context/DashboardContext';
import '../styles/dashboard.css';

export const Dashboard: React.FC = () => {
  const { metrics, activity, loading } = useDashboard();

  if (loading) {
    return <div className="dashboard">Loading...</div>;
  }

  return (
    <div className="dashboard">
      <h2>Dashboard</h2>
      <div className="dashboard-metrics">
        <div className="metric-card">
          <h3>Outreach Sessions</h3>
          <p>{metrics.sessions}</p>
        </div>
        <div className="metric-card">
          <h3>Individuals Served</h3>
          <p>{metrics.individuals}</p>
        </div>
        <div className="metric-card">
          <h3>Resources Distributed</h3>
          <p>{metrics.resources}</p>
        </div>
      </div>
      <div className="dashboard-content">
        <h3>Recent Activity</h3>
        <div className="activity-list">
          {activity.map((item) => (
            <div key={item.id} className="activity-item">
              <div className="activity-timestamp">
                {new Date(item.timestamp).toLocaleDateString()}
              </div>
              <div className="activity-text">
                <strong>{item.action}</strong>
                <p>{item.details}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
