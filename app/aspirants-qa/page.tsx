import { PageWrapper } from '@/lib/page-wrapper';
import { AspirantsQAPage } from '@/components/pages/aspirants-qa-page';
import { getRouteConfig } from '@/config/routes';

export const metadata = {
  title: `${getRouteConfig('aspirantsQa').title} | CampusLink`,
  description: getRouteConfig('aspirantsQa').description,
};

export default function AspirantsQA() {
  return (
    <PageWrapper routeKey="aspirantsQa">
      <AspirantsQAPage />
    </PageWrapper>
  );
}
