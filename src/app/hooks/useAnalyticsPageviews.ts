import { buyerPage } from '../../lib/buyerJourney';
import '../../lib/partnerLink';
import { useEffect } from 'react';
import { useLocation } from 'react-router';
import { trackPageview } from '../../lib/mixpanel';
import { localPath } from '../../i18n/site/languages';
import { language } from '../../i18n/site/text';

export function useAnalyticsPageviews(): void {
  const location = useLocation();
  useEffect(() => {
    buyerPage(location.pathname);
    trackPageview(localPath(location.pathname, language) + location.search);
  }, [location.pathname, location.search]);
}
