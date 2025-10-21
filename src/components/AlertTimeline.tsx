import { AlertTriangle, CheckCircle2, Info, LucideIcon } from 'lucide-react';

import type { AlertEvent } from '../data/mockData.ts';
import { useI18n } from '../i18n/i18n.tsx';

type SeverityConfig = {
  icon: LucideIcon;
};

const severityConfig: Record<AlertEvent['severity'], SeverityConfig> = {
  critical: { icon: AlertTriangle },
  warning: { icon: AlertTriangle },
  info: { icon: Info },
};

const AlertTimeline = ({ events }: { events: AlertEvent[] }) => {
  const { t } = useI18n();
  return (
    <section className="card alert-timeline">
      <header className="card__header">
        <div>
          <h2>{t('alerts.title')}</h2>
          <p>{t('alerts.subtitle')}</p>
        </div>
        <button className="ghost-button" type="button" onClick={() => console.log(t('common.comingSoon'))}>
          {t('alerts.viewRules')}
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
                    {t(`alerts.severity.${event.severity}`)}
                  </span>
                  {acknowledgedIcon && (
                    <span className="alert-timeline__ack">{acknowledgedIcon} {t('alerts.acknowledged')}</span>
                  )}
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
