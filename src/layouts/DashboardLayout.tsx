import type { PropsWithChildren } from 'react';

import DashboardHeader from '../components/DashboardHeader.tsx';
import Sidebar from '../components/Sidebar.tsx';

const DashboardLayout = ({ children }: PropsWithChildren): JSX.Element => {
  return (
    <div className="dashboard-shell">
      <Sidebar />
      <div className="dashboard-shell__content">
        <DashboardHeader />
        <main className="dashboard-shell__main">{children}</main>
      </div>
    </div>
  );
};

export default DashboardLayout;
