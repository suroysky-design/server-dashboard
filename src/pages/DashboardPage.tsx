import AlertTimeline from '../components/AlertTimeline.tsx';
import DeploymentsList from '../components/DeploymentsList.tsx';
import MetricCard from '../components/MetricCard.tsx';
import ResourceOverview from '../components/ResourceOverview.tsx';
import ServerHealthTable from '../components/ServerHealthTable.tsx';
import DashboardLayout from '../layouts/DashboardLayout.tsx';
import {
  alertEvents,
  deployments,
  metricTrends,
  resourceSamples,
  serverHealthList,
} from '../data/mockData.ts';

import '../styles/dashboard.css';

const DashboardPage = () => {
  return (
    <DashboardLayout>
      <div className="dashboard-page">
        <section className="dashboard-page__metrics">
          {metricTrends.map((metric) => (
            <MetricCard key={metric.id} metric={metric} />
          ))}
        </section>
        <section className="dashboard-page__grid">
          <ResourceOverview samples={resourceSamples} />
          <AlertTimeline events={alertEvents} />
          <ServerHealthTable servers={serverHealthList} />
          <DeploymentsList deployments={deployments} />
        </section>
      </div>
    </DashboardLayout>
  );
};

export default DashboardPage;
