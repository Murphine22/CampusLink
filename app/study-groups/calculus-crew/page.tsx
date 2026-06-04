import { AppWrapper } from '@/components/layout/app-wrapper';
import { StudyGroupDetail } from '@/components/pages/study-group-detail';

export const metadata = {
  title: 'Calculus Crew | CampusLink',
  description: 'Study group detail page',
};

export default function CalculusCrew() {
  return (
    <AppWrapper breadcrumb="Study Groups / Calculus Crew">
      <StudyGroupDetail />
    </AppWrapper>
  );
}
