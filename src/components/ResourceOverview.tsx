import { useMemo } from 'react';

import type { ResourceSample } from '../data/mockData.ts';
import { useI18n } from '../i18n/i18n.tsx';

type ChartMetric = {
  key: 'cpu' | 'memory' | 'network';
  color: string;
  unit: '%' | 'Gbps';
};

const baseMetrics: ChartMetric[] = [
  { key: 'cpu', color: 'var(--brand-500)', unit: '%' },
  { key: 'memory', color: '#a855f7', unit: '%' },
  { key: 'network', color: '#38bdf8', unit: 'Gbps' },
];

type ResourceOverviewProps = {
  samples: ResourceSample[];
};

const ResourceOverview = ({ samples }: ResourceOverviewProps) => {
  const { t } = useI18n();

  const chartMetrics = useMemo(
    () =>
      baseMetrics.map((m) => ({
        ...m,
        label:
          m.key === 'cpu'
            ? t('metrics.cpu', 'CPU Utilization')
            : m.key === 'memory'
            ? t('metrics.memory', 'Memory Usage')
            : t('metrics.network', 'Network Throughput'),
      })),
    [t],
  );

  const chartData = useMemo(() => {
    const width = 640;
    const height = 260;
    const padding = 28;

    const points = chartMetrics.map((metric) => {
      const values = samples.map((sample) => sample[metric.key]);
      const minValue = Math.min(...values);
      const maxValue = Math.max(...values);
      const normalized = values.map((value) => (value - minValue) / (maxValue - minValue || 1));

      const coords = normalized.map((value, index) => {
        const x = padding + (index / Math.max(1, normalized.length - 1)) * (width - padding * 2);
        const y = height - padding - value * (height - padding * 2);
        return `${x},${y}`;
      });

      const areaPath = [`${padding},${height - padding}`, ...coords, `${width - padding},${height - padding}`].join(' ');

      return {
        ...metric,
        rawValues: values,
        minValue,
        maxValue,
        coords,
        areaPath,
      } as const;
    });

    const axis = samples.map((sample) => sample.timestamp);

    return { width, height, padding, points, axis };
  }, [samples, chartMetrics]);

  const summary = useMemo(() => {
    return chartMetrics.map((metric) => {
      const values = samples.map((sample) => sample[metric.key]);
      const latest = values[values.length - 1];
      const avg = values.reduce((total, value) => total + value, 0) / values.length;
      const previous = values[values.length - 2] ?? latest;
      const change = ((latest - previous) / previous) * 100 || 0;

      return {
        ...metric,
        latest,
        avg,
        change,
      } as const;
    });
  }, [samples, chartMetrics]);

  return (
    <section className="card resource-overview">
      <header className="card__header">
        <div>
          <h2>{t('resource.title')}</h2>
          <p>{t('resource.subtitle')}</p>
        </div>
        <button className="ghost-button" type="button" onClick={() => console.log(t('common.comingSoon'))}>
          {t('resource.compareBaseline')}
        </button>
      </header>
      <div className="resource-overview__chart">
        <svg
          role="img"
          aria-label="Resource usage over time"
          width={chartData.width}
          height={chartData.height}
          viewBox={`0 0 ${chartData.width} ${chartData.height}`}
        >
          <defs>
            {chartData.points.map((metric) => (
              <linearGradient key={metric.key} id={`gradient-${metric.key}`} x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor={metric.color} stopOpacity={0.25} />
                <stop offset="100%" stopColor={metric.color} stopOpacity={0} />
              </linearGradient>
            ))}
          </defs>
          <g>
            {chartData.axis.map((label, index) => {
              const x = chartData.padding + (index / Math.max(1, chartData.axis.length - 1)) * (chartData.width - chartData.padding * 2);
              return (
                <g key={label}>
                  <line
                    x1={x}
                    x2={x}
                    y1={chartData.padding - 6}
                    y2={chartData.height - chartData.padding}
                    stroke="rgba(255, 255, 255, 0.04)"
                    strokeDasharray="4 8"
                  />
                  {index % 2 === 0 && (
                    <text x={x} y={chartData.height - chartData.padding + 20} textAnchor="middle" className="chart-axis-label">
                      {label}
                    </text>
                  )}
                </g>
              );
            })}
          </g>
          {chartData.points.map((metric) => (
            <g key={metric.key}>
              <polygon points={metric.areaPath} fill={`url(#gradient-${metric.key})`} opacity={0.85} />
              <polyline
                points={metric.coords.join(' ')}
                fill="none"
                stroke={metric.color}
                strokeWidth={2}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </g>
          ))}
        </svg>
      </div>
      <div className="resource-overview__legend">
        {summary.map((metric) => (
          <div key={metric.key} className="resource-overview__legend-item">
            <span className="resource-overview__legend-swatch" style={{ background: metric.color }} />
            <div>
              <p className="resource-overview__legend-label">{metric.label}</p>
              <p className="resource-overview__legend-value">
                {metric.latest.toFixed(metric.unit === 'Gbps' ? 1 : 0)} {metric.unit}
                <span className={metric.change >= 0 ? 'trend-positive' : 'trend-negative'}>
                  {metric.change >= 0 ? '▲' : '▼'} {Math.abs(metric.change).toFixed(1)}%
                </span>
              </p>
              <span className="resource-overview__legend-sub">{t('resource.avg')} {metric.avg.toFixed(metric.unit === 'Gbps' ? 1 : 0)}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ResourceOverview;
