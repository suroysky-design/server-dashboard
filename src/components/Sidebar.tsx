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
import { useI18n } from '../i18n/i18n.tsx';

type NavItem = { icon: any; labelKey: string; active?: boolean };

type NavSection = { labelKey: string; items: NavItem[] };

const navSections: NavSection[] = [
  {
    labelKey: 'sidebar.section.overview',
    items: [
      { icon: LayoutDashboard, labelKey: 'sidebar.link.controlRoom', active: true },
      { icon: BarChart4, labelKey: 'sidebar.link.dashboards' },
      { icon: PieChart, labelKey: 'sidebar.link.reporting' },
    ],
  },
  {
    labelKey: 'sidebar.section.operations',
    items: [
      { icon: Activity, labelKey: 'sidebar.link.liveMetrics' },
      { icon: Network, labelKey: 'sidebar.link.networkTopology' },
      { icon: Database, labelKey: 'sidebar.link.datastores' },
      { icon: ShieldCheck, labelKey: 'sidebar.link.securityPosture' },
      { icon: AlertTriangle, labelKey: 'sidebar.link.incidents' },
    ],
  },
  {
    labelKey: 'sidebar.section.organization',
    items: [
      { icon: Users2, labelKey: 'sidebar.link.teams' },
      { icon: Grid3X3, labelKey: 'sidebar.link.integrations' },
      { icon: Settings2, labelKey: 'sidebar.link.settings' },
    ],
  },
];

const Sidebar = () => {
  const { t } = useI18n();
  return (
    <aside className="sidebar">
      <div className="sidebar__brand">
        <div className="sidebar__logo">
          <span>SP</span>
        </div>
        <div>
          <strong>{t('sidebar.brand.name')}</strong>
          <p>{t('sidebar.brand.subtitle')}</p>
        </div>
      </div>

      <nav className="sidebar__nav">
        {navSections.map((section) => (
          <section key={section.labelKey}>
            <p className="sidebar__section-label">{t(section.labelKey)}</p>
            <ul>
              {section.items.map(({ icon: Icon, labelKey, active }) => (
                <li key={labelKey}>
                  <a className={`sidebar__link ${active ? 'sidebar__link--active' : ''}`} href="#">
                    <Icon size={18} />
                    <span>{t(labelKey)}</span>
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
          {t('sidebar.support')}
        </a>
        <button className="sidebar__logout" type="button" onClick={() => console.log(t('common.comingSoon'))}>
          <LogOut size={18} />
          {t('sidebar.logout')}
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
