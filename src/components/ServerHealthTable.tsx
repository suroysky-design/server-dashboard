import type { ServerHealth } from '../data/mockData.ts';

const statusLabel: Record<ServerHealth['status'], string> = {
  healthy: 'Healthy',
  warning: 'Warning',
  critical: 'Critical',
};

const ServerHealthTable = ({ servers }: { servers: ServerHealth[] }) => {
  return (
    <section className="card server-table">
      <header className="card__header">
        <div>
          <h2>Server health</h2>
          <p>Live operational view of compute fleet performance and risk posture.</p>
        </div>
        <button className="ghost-button" type="button">
          Export
        </button>
      </header>
      <div className="table-wrapper">
        <table>
          <thead>
            <tr>
              <th>Server</th>
              <th>Zone</th>
              <th>Uptime</th>
              <th>CPU</th>
              <th>Memory</th>
              <th>Disk</th>
              <th>Incidents</th>
              <th>Status</th>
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
