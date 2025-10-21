import { useMemo, useState } from 'react';
import {
  BellDot,
  CalendarClock,
  Filter,
  Globe2,
  Search,
  SignalHigh,
  SlidersHorizontal,
} from 'lucide-react';
import { useI18n } from '../i18n/i18n.tsx';

const DashboardHeader = () => {
  const { t, locale, setLocale } = useI18n();
  const timeframeOptions = useMemo(() => [
    t('timeframe.live'),
    t('timeframe.1h'),
    t('timeframe.6h'),
    t('timeframe.24h'),
    t('timeframe.7d'),
  ], [t]);
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <header className="dashboard-header">
      <div>
        <div className="dashboard-header__title">
          <h1>{t('header.title')}</h1>
          <span className="tag tag--outline">
            <SignalHigh size={16} />
            {t('header.streaming')}
          </span>
        </div>
        <p className="dashboard-header__subtitle">{t('header.subtitle')}</p>
        <div className="dashboard-header__meta">
          <span className="tag">
            <Globe2 size={16} />
            {t('header.regionAll')}
          </span>
          <span className="tag">
            <CalendarClock size={16} />
            {t('header.dateWindow')}
          </span>
          <span className="tag">
            <BellDot size={16} />
            {t('header.activeIncidents')}
          </span>
        </div>
      </div>
      <div className="dashboard-header__actions">
        <div className="header-timeframe">
          {timeframeOptions.map((option, index) => (
            <button
              key={option}
              className={`chip ${index === activeIndex ? 'chip--active' : ''}`}
              type="button"
              onClick={() => setActiveIndex(index)}
              aria-pressed={index === activeIndex}
            >
              {option}
            </button>
          ))}
        </div>
        <div className="header-controls">
          <label className="search-field">
            <Search size={16} />
            <input placeholder={t('header.search.placeholder')} type="search" />
          </label>
          <button className="icon-button" type="button" onClick={() => console.log(t('common.comingSoon'))}>
            <Filter size={18} />
          </button>
          <button className="icon-button" type="button" onClick={() => console.log(t('common.comingSoon'))}>
            <SlidersHorizontal size={18} />
          </button>
          <button
            className="chip"
            type="button"
            onClick={() => setLocale(locale === 'en' ? 'zh' : 'en')}
            aria-label="Toggle language"
            title={locale === 'en' ? t('language.zh') : t('language.en')}
          >
            {locale === 'en' ? t('language.en') : t('language.zh')}
          </button>
        </div>
      </div>
    </header>
  );
};

export default DashboardHeader;
