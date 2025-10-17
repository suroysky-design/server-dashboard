import {
  Activity,
  AlertTriangle,
  BarChart4,
  Database,
  Grid3X3,
  LayoutDashboard,
  LifeBuoy,
  LogOut,
  Network,
  PieChart,
  Settings2,
  ShieldCheck,
  Users2,
} from 'lucide-react';

const navSections = [
  {
    label: 'Overview',
    items: [
      { icon: LayoutDashboard, label: 'Control room', active: true },
      { icon: BarChart4, label: 'Dashboards' },
      { icon: PieChart, label: 'Reporting' },
    ],
  },
  {
    label: 'Operations',
    items: [
      { icon: Activity, label: 'Live metrics' },
      { icon: Network, label: 'Network topology' },
      { icon: Database, label: 'Datastores' },
      { icon: ShieldCheck, label: 'Security posture' },
      { icon: AlertTriangle, label: 'Incidents' },
    ],
  },
  {
    label: 'Organization',
    items: [
      { icon: Users2, label: 'Teams' },
      { icon: Grid3X3, label: 'Integrations' },
      { icon: Settings2, label: 'Settings' },
    ],
  },
];

const Sidebar = () => {
  return (
    <aside className="sidebar">
      <div className="sidebar__brand">
        <div className="sidebar__logo">
          <span>SP</span>
        </div>
        <div>
          <strong>ServerPulse</strong>
          <p>SRE Platform</p>
        </div>
      </div>

      <nav className="sidebar__nav">
        {navSections.map((section) => (
          <section key={section.label}>
            <p className="sidebar__section-label">{section.label}</p>
            <ul>
              {section.items.map(({ icon: Icon, label, active }) => (
                <li key={label}>
                  <a className={`sidebar__link ${active ? 'sidebar__link--active' : ''}`} href="#">
                    <Icon size={18} />
                    <span>{label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </nav>

      <div className="sidebar__footer">
        <a className="sidebar__support" href="#">
          <LifeBuoy size={18} />
          Support center
        </a>
        <button className="sidebar__logout" type="button">
          <LogOut size={18} />
          Log out
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
