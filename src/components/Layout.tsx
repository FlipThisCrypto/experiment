export interface LayoutProps {
  children: React.ReactNode;
}

export const Layout = ({ children }: LayoutProps) => {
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