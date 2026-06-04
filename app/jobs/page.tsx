import { PageWrapper } from '@/lib/page-wrapper';
import { JobsPage } from '@/components/pages/jobs-page';
import { getRouteConfig } from '@/config/routes';

export const metadata = {
  title: `${getRouteConfig('jobs').title} | CampusLink`,
  description: getRouteConfig('jobs').description,
};

export default function Jobs() {
  return (
    <PageWrapper routeKey="jobs">
      <JobsPage />
    </PageWrapper>
  );
}
