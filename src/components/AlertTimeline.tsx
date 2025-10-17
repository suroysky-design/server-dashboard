import { AlertTriangle, CheckCircle2, Info, LucideIcon } from 'lucide-react';

import type { AlertEvent } from '../data/mockData.ts';

type SeverityConfig = {
  icon: LucideIcon;
  label: string;
};

const severityConfig: Record<AlertEvent['severity'], SeverityConfig> = {
  critical: { icon: AlertTriangle, label: 'Critical' },
  warning: { icon: AlertTriangle, label: 'Warning' },
  info: { icon: Info, label: 'Information' },
};

const AlertTimeline = ({ events }: { events: AlertEvent[] }) => {
  return (
    <section className="card alert-timeline">
      <header className="card__header">
        <div>
          <h2>Realtime alerts</h2>
          <p>Incident feed across regions and services.</p>
        </div>
        <button className="ghost-button" type="button">
          View rules
        </button>
      </header>
      <ol>
        {events.map((event) => {
          const Icon = severityConfig[event.severity].icon;
          const acknowledgedIcon = event.acknowledged ? <CheckCircle2 size={16} /> : null;
          return (
            <li key={event.id} className={`alert-timeline__item alert-timeline__item--${event.severity}`}>
              <div className="alert-timeline__icon">
                <Icon size={18} />
              </div>
              <div className="alert-timeline__details">
                <header>
                  <div>
                    <p className="alert-timeline__title">{event.title}</p>
                    <span className="alert-timeline__meta">{event.source}</span>
                  </div>
                  <span className="alert-timeline__time">{event.timestamp}</span>
                </header>
                <p className="alert-timeline__message">{event.message}</p>
                <footer>
                  <span className={`severity-pill severity-pill--${event.severity}`}>
                    {severityConfig[event.severity].label}
                  </span>
                  {acknowledgedIcon && <span className="alert-timeline__ack">{acknowledgedIcon} Acknowledged</span>}
                </footer>
              </div>
            </li>
          );
        })}
      </ol>
    </section>
  );
};

export default AlertTimeline;
