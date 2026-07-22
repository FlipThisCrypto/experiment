import React from 'react';

export const Dashboard: React.FC = () => {
  return (
    <div className="dashboard">
      <h2>Dashboard</h2>
      <div className="dashboard-metrics">
        <div className="metric-card">
          <h3>Outreach Sessions</h3>
          <p>0</p>
        </div>
        <div className="metric-card">
          <h3>Individuals Served</h3>
          <p>0</p>
        </div>
        <div className="metric-card">
          <h3>Resources Distributed</h3>
          <p>0</p>
        </div>
      </div>
      <div className="dashboard-content">
        <h3>Recent Activity</h3>
        <p>No activity yet</p>
      </div>
    </div>
  );
};