import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';

export type Locale = 'en' | 'zh';

type Translations = Record<string, string>;

type I18nContextType = {
  locale: Locale;
  setLocale: (l: Locale) => void;
  t: (key: string, fallback?: string, params?: Record<string, string | number>) => string;
};

const I18nContext = createContext<I18nContextType | undefined>(undefined);

function get(obj: Record<string, any>, path: string) {
  return path.split('.').reduce((acc, part) => (acc && typeof acc === 'object' ? acc[part] : undefined), obj);
}

const translations: Record<Locale, Translations | Record<string, any>> = {
  en: {
    'language.en': 'EN',
    'language.zh': '中文',

    'sidebar.brand.name': 'ServerPulse',
    'sidebar.brand.subtitle': 'SRE Platform',
    'sidebar.section.overview': 'Overview',
    'sidebar.section.operations': 'Operations',
    'sidebar.section.organization': 'Organization',
    'sidebar.link.controlRoom': 'Control room',
    'sidebar.link.dashboards': 'Dashboards',
    'sidebar.link.reporting': 'Reporting',
    'sidebar.link.liveMetrics': 'Live metrics',
    'sidebar.link.networkTopology': 'Network topology',
    'sidebar.link.datastores': 'Datastores',
    'sidebar.link.securityPosture': 'Security posture',
    'sidebar.link.incidents': 'Incidents',
    'sidebar.link.teams': 'Teams',
    'sidebar.link.integrations': 'Integrations',
    'sidebar.link.settings': 'Settings',
    'sidebar.support': 'Support center',
    'sidebar.logout': 'Log out',

    'header.title': 'Global Infrastructure',
    'header.streaming': 'Real-time streaming',
    'header.subtitle': 'Monitoring compute, storage, and network performance across the production fleet.',
    'header.regionAll': 'Region: All regions',
    'header.dateWindow': 'Jul 18, 2024 · 24h window',
    'header.activeIncidents': '3 active incidents',
    'header.search.placeholder': 'Search servers, services, alerts',

    'timeframe.live': 'Live',
    'timeframe.1h': '1h',
    'timeframe.6h': '6h',
    'timeframe.24h': '24h',
    'timeframe.7d': '7d',

    'metrics.cpu': 'CPU Usage',
    'metrics.memory': 'Memory Usage',
    'metrics.disk': 'Disk IO',
    'metrics.network': 'Network Throughput',

    'metricCard.live': 'Live',
    'metricCard.last24h': 'Last 24 hours',
    'metricCard.peak': 'Peak',

    'resource.title': '24h resource overview',
    'resource.subtitle': 'Aggregated compute, memory, and network trends across availability zones.',
    'resource.compareBaseline': 'Compare baseline',
    'resource.avg': 'Avg',

    'alerts.title': 'Realtime alerts',
    'alerts.subtitle': 'Incident feed across regions and services.',
    'alerts.viewRules': 'View rules',
    'alerts.severity.critical': 'Critical',
    'alerts.severity.warning': 'Warning',
    'alerts.severity.info': 'Information',
    'alerts.acknowledged': 'Acknowledged',

    'server.title': 'Server health',
    'server.subtitle': 'Live operational view of compute fleet performance and risk posture.',
    'server.export': 'Export',
    'server.col.server': 'Server',
    'server.col.zone': 'Zone',
    'server.col.uptime': 'Uptime',
    'server.col.cpu': 'CPU',
    'server.col.memory': 'Memory',
    'server.col.disk': 'Disk',
    'server.col.incidents': 'Incidents',
    'server.col.status': 'Status',

    'status.healthy': 'Healthy',
    'status.warning': 'Warning',
    'status.critical': 'Critical',

    'deployments.title': 'Recent deployments',
    'deployments.subtitle': 'Release cadence and live rollout monitoring.',
    'deployments.newRollout': 'New rollout',
    'deployments.status.success': 'Successful',
    'deployments.status.progress': 'In progress',
    'deployments.status.failed': 'Failed',

    'common.comingSoon': 'Coming soon',
  },
  zh: {
    'language.en': 'EN',
    'language.zh': '中文',

    'sidebar.brand.name': 'ServerPulse',
    'sidebar.brand.subtitle': 'SRE 平台',
    'sidebar.section.overview': '总览',
    'sidebar.section.operations': '运维',
    'sidebar.section.organization': '组织',
    'sidebar.link.controlRoom': '控制室',
    'sidebar.link.dashboards': '仪表盘',
    'sidebar.link.reporting': '报表',
    'sidebar.link.liveMetrics': '实时指标',
    'sidebar.link.networkTopology': '网络拓扑',
    'sidebar.link.datastores': '数据存储',
    'sidebar.link.securityPosture': '安全态势',
    'sidebar.link.incidents': '事件',
    'sidebar.link.teams': '团队',
    'sidebar.link.integrations': '集成',
    'sidebar.link.settings': '设置',
    'sidebar.support': '支持中心',
    'sidebar.logout': '退出登录',

    'header.title': '全球基础设施',
    'header.streaming': '实时流',
    'header.subtitle': '监控生产集群的计算、存储和网络性能。',
    'header.regionAll': '区域：全部区域',
    'header.dateWindow': '2024年7月18日 · 24小时窗口',
    'header.activeIncidents': '3 个活跃事件',
    'header.search.placeholder': '搜索服务器、服务、告警',

    'timeframe.live': '实时',
    'timeframe.1h': '1小时',
    'timeframe.6h': '6小时',
    'timeframe.24h': '24小时',
    'timeframe.7d': '7天',

    'metrics.cpu': 'CPU 使用率',
    'metrics.memory': '内存使用率',
    'metrics.disk': '磁盘 IO',
    'metrics.network': '网络吞吐',

    'metricCard.live': '实时',
    'metricCard.last24h': '过去 24 小时',
    'metricCard.peak': '峰值',

    'resource.title': '24 小时资源概览',
    'resource.subtitle': '跨可用区的计算、内存和网络趋势汇总。',
    'resource.compareBaseline': '对比基线',
    'resource.avg': '平均',

    'alerts.title': '实时告警',
    'alerts.subtitle': '跨区域与服务的事件流。',
    'alerts.viewRules': '查看规则',
    'alerts.severity.critical': '严重',
    'alerts.severity.warning': '警告',
    'alerts.severity.info': '信息',
    'alerts.acknowledged': '已确认',

    'server.title': '服务器健康',
    'server.subtitle': '计算集群运行状况与风险态势。',
    'server.export': '导出',
    'server.col.server': '服务器',
    'server.col.zone': '可用区',
    'server.col.uptime': '运行时长',
    'server.col.cpu': 'CPU',
    'server.col.memory': '内存',
    'server.col.disk': '磁盘',
    'server.col.incidents': '事件',
    'server.col.status': '状态',

    'status.healthy': '健康',
    'status.warning': '警告',
    'status.critical': '严重',

    'deployments.title': '最近部署',
    'deployments.subtitle': '发布节奏与实时发布监控。',
    'deployments.newRollout': '新建发布',
    'deployments.status.success': '成功',
    'deployments.status.progress': '进行中',
    'deployments.status.failed': '失败',

    'common.comingSoon': '敬请期待',
  },
};

export const I18nProvider = ({ children }: { children: React.ReactNode }) => {
  const [locale, setLocaleState] = useState<Locale>(() => {
    const saved = (typeof window !== 'undefined' ? window.localStorage.getItem('locale') : null) as Locale | null;
    return saved ?? 'en';
  });

  useEffect(() => {
    if (typeof document !== 'undefined') {
      document.documentElement.lang = locale;
    }
    if (typeof window !== 'undefined') {
      window.localStorage.setItem('locale', locale);
    }
  }, [locale]);

  const setLocale = useCallback((l: Locale) => setLocaleState(l), []);

  const t = useCallback(
    (key: string, fallback?: string, params?: Record<string, string | number>) => {
      const dict = translations[locale] as Record<string, any>;
      const value = get(dict, key) as string | undefined;
      const str = value ?? fallback ?? key;
      if (!params) return str;
      return Object.keys(params).reduce((acc, k) => acc.replace(new RegExp(`{${k}}`, 'g'), String(params[k])), str);
    },
    [locale],
  );

  const value = useMemo(() => ({ locale, setLocale, t }), [locale, setLocale, t]);

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
};

export const useI18n = () => {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error('useI18n must be used within I18nProvider');
  return ctx;
};
