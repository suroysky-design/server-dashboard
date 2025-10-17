import { useId, memo } from 'react';

type SparklineProps = {
  data: number[];
  stroke?: string;
  strokeWidth?: number;
  className?: string;
};

const Sparkline = memo(({ data, stroke = 'var(--brand-500)', strokeWidth = 2, className }: SparklineProps) => {
  if (!data.length) {
    return null;
  }

  const svgWidth = 140;
  const svgHeight = 56;
  const padding = 6;
  const minValue = Math.min(...data);
  const maxValue = Math.max(...data);
  const verticalRange = maxValue - minValue || 1;
  const id = useId().replace(/:/g, '');

  const points = data
    .map((point, index) => {
      const x = padding + (index / Math.max(1, data.length - 1)) * (svgWidth - padding * 2);
      const y = svgHeight - padding - ((point - minValue) / verticalRange) * (svgHeight - padding * 2);
      return `${x},${y}`;
    })
    .join(' ');

  const firstPoint = `${padding},${svgHeight - padding}`;
  const lastX = padding + ((data.length - 1) / Math.max(1, data.length - 1)) * (svgWidth - padding * 2);
  const lastPoint = `${lastX},${svgHeight - padding}`;

  return (
    <svg
      className={className}
      role="img"
      aria-hidden="true"
      width={svgWidth}
      height={svgHeight}
      viewBox={`0 0 ${svgWidth} ${svgHeight}`}
    >
      <defs>
        <linearGradient id={`sparkline-gradient-${id}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor={stroke} stopOpacity={0.42} />
          <stop offset="100%" stopColor={stroke} stopOpacity={0} />
        </linearGradient>
      </defs>
      <polygon
        points={`${firstPoint} ${points} ${lastPoint}`}
        fill={`url(#sparkline-gradient-${id})`}
        opacity={0.8}
      />
      <polyline
        points={points}
        fill="none"
        stroke={stroke}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
});

Sparkline.displayName = 'Sparkline';

export default Sparkline;
