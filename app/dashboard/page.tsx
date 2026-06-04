import { PageWrapper } from '@/lib/page-wrapper';
import { DashboardPage } from '@/components/pages/dashboard-page';
import { getRouteConfig } from '@/config/routes';

export const metadata = {
  title: `${getRouteConfig('dashboard').title} | CampusLink`,
  description: getRouteConfig('dashboard').description,
};

export default function Dashboard() {
  return (
    <PageWrapper routeKey="dashboard">
      <DashboardPage />
    </PageWrapper>
  );
}
