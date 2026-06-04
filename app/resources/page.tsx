import { PageWrapper } from '@/lib/page-wrapper';
import { ResourcesPage } from '@/components/pages/resources-page';
import { getRouteConfig } from '@/config/routes';

export const metadata = {
  title: `${getRouteConfig('resources').title} | CampusLink`,
  description: getRouteConfig('resources').description,
};

export default function Resources() {
  return (
    <PageWrapper routeKey="resources">
      <ResourcesPage />
    </PageWrapper>
  );
}
