import { PageWrapper } from '@/lib/page-wrapper';
import { MarketplacePage } from '@/components/pages/marketplace-page';
import { getRouteConfig } from '@/config/routes';

export const metadata = {
  title: `${getRouteConfig('marketplace').title} | CampusLink`,
  description: getRouteConfig('marketplace').description,
};

export default function Marketplace() {
  return (
    <PageWrapper routeKey="marketplace">
      <MarketplacePage />
    </PageWrapper>
  );
}
