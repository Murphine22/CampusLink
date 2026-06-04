import { PageWrapper } from '@/lib/page-wrapper';
import { AspirantsQAPage } from '@/components/pages/aspirants-qa-page';
import { getRouteConfig } from '@/config/routes';

export const metadata = {
  title: `${getRouteConfig('aspirants').title} | CampusLink`,
  description: getRouteConfig('aspirants').description,
};

export default function Aspirants() {
  return (
    <PageWrapper routeKey="aspirants">
      <AspirantsQAPage />
    </PageWrapper>
  );
}
