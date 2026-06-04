import { AppWrapper } from '@/components/layout/app-wrapper';
import { JobDetail } from '@/components/pages/job-detail';

export const metadata = {
  title: 'Software Engineer Intern | CampusLink',
  description: 'Job detail page',
};

export default function SoftwareEngineerIntern() {
  return (
    <AppWrapper breadcrumb="Jobs / Software Engineer Intern">
      <JobDetail />
    </AppWrapper>
  );
}
