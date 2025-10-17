import { Rocket, Sparkles } from 'lucide-react';

import type { Deployment } from '../data/mockData.ts';

const statusClass: Record<Deployment['status'], string> = {
  success: 'deployment-card__status--success',
  progress: 'deployment-card__status--progress',
  failed: 'deployment-card__status--failed',
};

const statusLabel: Record<Deployment['status'], string> = {
  success: 'Successful',
  progress: 'In progress',
  failed: 'Failed',
};

const DeploymentsList = ({ deployments }: { deployments: Deployment[] }) => {
  return (
    <section className="card deployments">
      <header className="card__header">
        <div>
          <h2>Recent deployments</h2>
          <p>Release cadence and live rollout monitoring.</p>
        </div>
        <button className="ghost-button" type="button">
          New rollout
        </button>
      </header>
      <ul>
        {deployments.map((deployment) => (
          <li key={deployment.id} className="deployment-card">
            <div className="deployment-card__icon">
              <Rocket size={18} />
            </div>
            <div className="deployment-card__details">
              <header>
                <strong>{deployment.service}</strong>
                <span className="deployment-card__version">{deployment.version}</span>
              </header>
              <p>{deployment.owner}</p>
              <footer>
                <span className={`deployment-card__status ${statusClass[deployment.status]}`}>
                  <Sparkles size={14} />
                  {statusLabel[deployment.status]}
                </span>
                <span className="deployment-card__time">{deployment.timestamp}</span>
              </footer>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
};

export default DeploymentsList;
