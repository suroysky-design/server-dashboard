export type MetricTrend = {
  id: string;
  label: string;
  unit: string;
  current: number;
  change: number;
  trend: number[];
};

export type ServerHealth = {
  id: string;
  name: string;
  location: string;
  uptime: string;
  status: 'healthy' | 'warning' | 'critical';
  cpu: number;
  memory: number;
  disk: number;
  incidents: number;
  lastUpdate: string;
};

export type ResourceSample = {
  timestamp: string;
  cpu: number;
  memory: number;
  network: number;
};

export type AlertEvent = {
  id: string;
  severity: 'critical' | 'warning' | 'info';
  title: string;
  message: string;
  source: string;
  timestamp: string;
  acknowledged: boolean;
};

export type Deployment = {
  id: string;
  service: string;
  version: string;
  status: 'success' | 'progress' | 'failed';
  owner: string;
  timestamp: string;
};

export const metricTrends: MetricTrend[] = [
  {
    id: 'cpu',
    label: 'CPU Usage',
    unit: '%',
    current: 68,
    change: 4.2,
    trend: [32, 45, 38, 52, 61, 64, 68],
  },
  {
    id: 'memory',
    label: 'Memory Usage',
    unit: '%',
    current: 74,
    change: -1.8,
    trend: [58, 62, 66, 71, 73, 75, 74],
  },
  {
    id: 'disk',
    label: 'Disk IO',
    unit: 'MB/s',
    current: 182,
    change: 6.3,
    trend: [94, 112, 108, 126, 141, 160, 182],
  },
  {
    id: 'network',
    label: 'Network Throughput',
    unit: 'Gbps',
    current: 3.8,
    change: 0.6,
    trend: [1.1, 1.8, 2.2, 2.9, 3.1, 3.4, 3.8],
  },
];

export const serverHealthList: ServerHealth[] = [
  {
    id: 'srv-001',
    name: 'api-core-01',
    location: 'us-east-1a',
    uptime: '36d 12h',
    status: 'healthy',
    cpu: 54,
    memory: 61,
    disk: 38,
    incidents: 0,
    lastUpdate: '2 mins ago',
  },
  {
    id: 'srv-002',
    name: 'api-core-02',
    location: 'us-east-1b',
    uptime: '21d 04h',
    status: 'warning',
    cpu: 81,
    memory: 77,
    disk: 64,
    incidents: 2,
    lastUpdate: '45 secs ago',
  },
  {
    id: 'srv-014',
    name: 'db-shard-03',
    location: 'us-east-1c',
    uptime: '89d 22h',
    status: 'healthy',
    cpu: 42,
    memory: 68,
    disk: 74,
    incidents: 1,
    lastUpdate: '5 mins ago',
  },
  {
    id: 'srv-023',
    name: 'edge-cache-07',
    location: 'eu-west-1a',
    uptime: '12d 18h',
    status: 'critical',
    cpu: 93,
    memory: 88,
    disk: 79,
    incidents: 5,
    lastUpdate: '10 secs ago',
  },
  {
    id: 'srv-030',
    name: 'analytics-worker-02',
    location: 'ap-southeast-1',
    uptime: '7d 03h',
    status: 'warning',
    cpu: 76,
    memory: 72,
    disk: 58,
    incidents: 3,
    lastUpdate: '1 min ago',
  },
];

export const resourceSamples: ResourceSample[] = [
  { timestamp: '02:00', cpu: 48, memory: 61, network: 2.7 },
  { timestamp: '04:00', cpu: 52, memory: 63, network: 2.8 },
  { timestamp: '06:00', cpu: 46, memory: 59, network: 2.4 },
  { timestamp: '08:00', cpu: 58, memory: 66, network: 2.9 },
  { timestamp: '10:00', cpu: 64, memory: 68, network: 3.2 },
  { timestamp: '12:00', cpu: 71, memory: 72, network: 3.4 },
  { timestamp: '14:00', cpu: 63, memory: 69, network: 3.1 },
  { timestamp: '16:00', cpu: 76, memory: 74, network: 3.6 },
  { timestamp: '18:00', cpu: 69, memory: 71, network: 3.1 },
  { timestamp: '20:00', cpu: 58, memory: 65, network: 2.8 },
  { timestamp: '22:00', cpu: 62, memory: 67, network: 2.9 },
  { timestamp: '00:00', cpu: 68, memory: 70, network: 3.3 },
];

export const alertEvents: AlertEvent[] = [
  {
    id: 'alert-9823',
    severity: 'critical',
    title: 'CPU saturation detected',
    message: 'api-core-02 exceeded 90% CPU for longer than 5 minutes.',
    source: 'Prometheus',
    timestamp: '5 minutes ago',
    acknowledged: false,
  },
  {
    id: 'alert-9818',
    severity: 'warning',
    title: 'Disk pressure',
    message: 'edge-cache-07 disk usage reached 80% capacity.',
    source: 'CloudWatch',
    timestamp: '28 minutes ago',
    acknowledged: false,
  },
  {
    id: 'alert-9811',
    severity: 'info',
    title: 'Deployment completed',
    message: 'New version v2.18.4 deployed to analytics-worker pool.',
    source: 'Argo CD',
    timestamp: '1 hour ago',
    acknowledged: true,
  },
  {
    id: 'alert-9802',
    severity: 'warning',
    title: 'Memory pressure',
    message: 'db-shard-03 has maintained memory usage above 70% for 30m.',
    source: 'Prometheus',
    timestamp: '2 hours ago',
    acknowledged: true,
  },
];

export const deployments: Deployment[] = [
  {
    id: 'deploy-2451',
    service: 'api-core',
    version: 'v2.24.8',
    status: 'success',
    owner: 'SRE Platform',
    timestamp: 'Today · 10:15',
  },
  {
    id: 'deploy-2448',
    service: 'edge-cache',
    version: 'v1.9.3',
    status: 'progress',
    owner: 'Edge Team',
    timestamp: 'Today · 09:40',
  },
  {
    id: 'deploy-2442',
    service: 'analytics',
    version: 'v3.2.1',
    status: 'success',
    owner: 'Data Engineering',
    timestamp: 'Yesterday · 18:05',
  },
  {
    id: 'deploy-2437',
    service: 'db-cluster',
    version: 'v5.11.0',
    status: 'failed',
    owner: 'Database Guild',
    timestamp: 'Yesterday · 15:26',
  },
];
