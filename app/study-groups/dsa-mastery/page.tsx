import { AppWrapper } from '@/components/layout/app-wrapper';
import { StudyGroupDetail } from '@/components/pages/study-group-detail';

export const metadata = {
  title: 'DSA Mastery | CampusLink',
  description: 'Study group detail page',
};

export default function DSAMastery() {
  return (
    <AppWrapper breadcrumb="Study Groups / DSA Mastery">
      <StudyGroupDetail />
    </AppWrapper>
  );
}
