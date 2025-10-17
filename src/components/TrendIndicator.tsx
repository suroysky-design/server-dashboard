import { ArrowDownRight, ArrowUpRight } from 'lucide-react';

type TrendIndicatorProps = {
  value: number;
  suffix?: string;
};

const TrendIndicator = ({ value, suffix = '%' }: TrendIndicatorProps) => {
  const isPositive = value >= 0;
  const Icon = isPositive ? ArrowUpRight : ArrowDownRight;

  return (
    <span className={`trend-indicator ${isPositive ? 'trend-indicator--positive' : 'trend-indicator--negative'}`}>
      <Icon size={16} />
      <span>
        {Math.abs(value).toFixed(1)}
        {suffix}
      </span>
    </span>
  );
};

export default TrendIndicator;
