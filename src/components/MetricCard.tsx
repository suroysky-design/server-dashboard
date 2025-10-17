import Sparkline from './Sparkline.tsx';
import TrendIndicator from './TrendIndicator.tsx';

import type { MetricTrend } from '../data/mockData.ts';

type MetricCardProps = {
  metric: MetricTrend;
};

const MetricCard = ({ metric }: MetricCardProps) => {
  return (
    <article className="metric-card">
      <header className="metric-card__header">
        <h3>{metric.label}</h3>
        <span className="metric-card__tag">Live</span>
      </header>
      <div className="metric-card__body">
        <div className="metric-card__value">
          <span>
            {metric.current}
            <span className="metric-card__unit">{metric.unit}</span>
          </span>
          <TrendIndicator value={metric.change} />
        </div>
        <Sparkline data={metric.trend} />
      </div>
      <footer className="metric-card__footer">
        <span className="metric-card__range-label">Last 24 hours</span>
        <div className="metric-card__range">
          <span className="metric-card__range-point">
            {Math.min(...metric.trend).toFixed(0)}
            {metric.unit}
          </span>
          <span className="metric-card__range-point">
            Peak {Math.max(...metric.trend).toFixed(0)}
            {metric.unit}
          </span>
        </div>
      </footer>
    </article>
  );
};

export default MetricCard;
