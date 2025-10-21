import type { ServerHealth } from '../data/mockData.ts';
import { useI18n } from '../i18n/i18n.tsx';

const ServerHealthTable = ({ servers }: { servers: ServerHealth[] }) => {
  const { t } = useI18n();
  const statusLabel: Record<ServerHealth['status'], string> = {
    healthy: t('status.healthy'),
    warning: t('status.warning'),
    critical: t('status.critical'),
  };

  return (
    <section className="card server-table">
      <header className="card__header">
        <div>
          <h2>{t('server.title')}</h2>
          <p>{t('server.subtitle')}</p>
        </div>
        <button className="ghost-button" type="button" onClick={() => console.log(t('common.comingSoon'))}>
          {t('server.export')}
        </button>
      </header>
      <div className="table-wrapper">
        <table>
          <thead>
            <tr>
              <th>{t('server.col.server')}</th>
              <th>{t('server.col.zone')}</th>
              <th>{t('server.col.uptime')}</th>
              <th>{t('server.col.cpu')}</th>
              <th>{t('server.col.memory')}</th>
              <th>{t('server.col.disk')}</th>
              <th>{t('server.col.incidents')}</th>
              <th>{t('server.col.status')}</th>
            </tr>
          </thead>
          <tbody>
            {servers.map((server) => (
              <tr key={server.id}>
                <td>
                  <div className="server-table__primary">
                    <strong>{server.name}</strong>
                    <span>#{server.id}</span>
                  </div>
                </td>
                <td>{server.location}</td>
                <td>{server.uptime}</td>
                <td>
                  <div className="usage-bar">
                    <span style={{ width: `${server.cpu}%` }} />
                    <p>{server.cpu}%</p>
                  </div>
                </td>
                <td>
                  <div className="usage-bar usage-bar--memory">
                    <span style={{ width: `${server.memory}%` }} />
                    <p>{server.memory}%</p>
                  </div>
                </td>
                <td>
                  <div className="usage-bar usage-bar--disk">
                    <span style={{ width: `${server.disk}%` }} />
                    <p>{server.disk}%</p>
                  </div>
                </td>
                <td>{server.incidents}</td>
                <td>
                  <span className={`status-pill status-pill--${server.status}`}>
                    {statusLabel[server.status]}
                  </span>
                  <p className="server-table__timestamp">{server.lastUpdate}</p>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
};

export default ServerHealthTable;
