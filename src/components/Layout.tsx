import React from 'react';

interface LayoutProps {
  children: React.ReactNode;
}

export const Layout: React.FC<LayoutProps> = ({ children }) => {
  return (
    <div className="layout">
      <nav className="layout-nav">
        <h1>Not By Chance Outreach Operations Hub</h1>
      </nav>
      <main className="layout-content">
        {children}
      </main>
    </div>
  );
};