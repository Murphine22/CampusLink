import { AppWrapper } from '@/components/layout/app-wrapper';
import { JobDetail } from '@/components/pages/job-detail';

export const metadata = {
  title: 'Data Analyst | CampusLink',
  description: 'Job detail page',
};

export default function DataAnalyst() {
  return (
    <AppWrapper breadcrumb="Jobs / Data Analyst">
      <JobDetail />
    </AppWrapper>
  );
}
