import {
  BellDot,
  CalendarClock,
  Filter,
  Globe2,
  Search,
  SignalHigh,
  SlidersHorizontal,
} from 'lucide-react';

const timeframeOptions = ['Live', '1h', '6h', '24h', '7d'];

const DashboardHeader = () => {
  return (
    <header className="dashboard-header">
      <div>
        <div className="dashboard-header__title">
          <h1>Global Infrastructure</h1>
          <span className="tag tag--outline">
            <SignalHigh size={16} />
            Real-time streaming
          </span>
        </div>
        <p className="dashboard-header__subtitle">
          Monitoring compute, storage, and network performance across the production fleet.
        </p>
        <div className="dashboard-header__meta">
          <span className="tag">
            <Globe2 size={16} />
            Region: All regions
          </span>
          <span className="tag">
            <CalendarClock size={16} />
            Jul 18, 2024 · 24h window
          </span>
          <span className="tag">
            <BellDot size={16} />
            3 active incidents
          </span>
        </div>
      </div>
      <div className="dashboard-header__actions">
        <div className="header-timeframe">
          {timeframeOptions.map((option) => (
            <button key={option} className={`chip ${option === 'Live' ? 'chip--active' : ''}`} type="button">
              {option}
            </button>
          ))}
        </div>
        <div className="header-controls">
          <label className="search-field">
            <Search size={16} />
            <input placeholder="Search servers, services, alerts" type="search" />
          </label>
          <button className="icon-button" type="button">
            <Filter size={18} />
          </button>
          <button className="icon-button" type="button">
            <SlidersHorizontal size={18} />
          </button>
        </div>
      </div>
    </header>
  );
};

export default DashboardHeader;
