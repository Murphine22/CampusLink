import { PageWrapper } from '@/lib/page-wrapper';
import { ScholarshipsPage } from '@/components/pages/scholarships-page';
import { getRouteConfig } from '@/config/routes';

export const metadata = {
  title: `${getRouteConfig('scholarships').title} | CampusLink`,
  description: getRouteConfig('scholarships').description,
};

export default function Scholarships() {
  return (
    <PageWrapper routeKey="scholarships">
      <ScholarshipsPage />
    </PageWrapper>
  );
}
