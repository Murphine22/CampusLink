import { PageWrapper } from '@/lib/page-wrapper';
import { StudyGroupsPage } from '@/components/pages/study-groups-page';
import { getRouteConfig } from '@/config/routes';

export const metadata = {
  title: `${getRouteConfig('studyGroups').title} | CampusLink`,
  description: getRouteConfig('studyGroups').description,
};

export default function StudyGroups() {
  return (
    <PageWrapper routeKey="studyGroups">
      <StudyGroupsPage />
    </PageWrapper>
  );
}
