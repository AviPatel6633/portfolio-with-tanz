import { Suspense } from 'react';
import { Navigate } from 'react-router-dom';
import { usePortfolioData } from '../../hooks/usePortfolioData';
import { useSeo } from '../../hooks/useSeo';
import PageStatus from '../../components/portfolio/PageStatus';
import { THEMES } from './themes';

/**
 * Renders the portfolio with the theme chosen in Settings,
 * or a specific theme when `theme` is given (preview routes /theme/:name).
 */
const PortfolioPage = ({ theme }) => {
  const { status, data, retry } = usePortfolioData();
  useSeo(status === 'ready' ? data : null);

  if (status !== 'ready') return <PageStatus status={status} onRetry={retry} />;
  if (theme && !data.settings.allowThemePreview) return <Navigate to="/" replace />;

  const Theme = THEMES[theme] || THEMES[data.settings.activeTheme] || THEMES.brutalist;
  return (
    <Suspense fallback={<PageStatus status="loading" />}>
      <Theme data={data} />
    </Suspense>
  );
};

export default PortfolioPage;
