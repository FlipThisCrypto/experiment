import React, { createContext, useContext, useState, type ReactNode } from 'react';
import { mockMetrics, mockSessions, mockIndividuals, mockResources, mockActivity } from '../data/mockData';

interface DashboardContextType {
  metrics: typeof mockMetrics;
  sessions: typeof mockSessions;
  individuals: typeof mockIndividuals;
  resources: typeof mockResources;
  activity: typeof mockActivity;
  loading: boolean;
  refetch: () => void;
}

export const DashboardContext = createContext<DashboardContextType | undefined>(undefined);

export const DashboardProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [loading, setLoading] = useState(false);

  const refetch = () => {
    setLoading(true);
    setTimeout(() => setLoading(false), 300);
  };

  return (
    <DashboardContext.Provider
      value={{
        metrics: mockMetrics,
        sessions: mockSessions,
        individuals: mockIndividuals,
        resources: mockResources,
        activity: mockActivity,
        loading,
        refetch,
      }}
    >
      {children}
    </DashboardContext.Provider>
  );
};

export const useDashboard = () => {
  const context = useContext(DashboardContext);
  if (context === undefined) {
    throw new Error('useDashboard must be used within a DashboardProvider');
  }
  return context;
};