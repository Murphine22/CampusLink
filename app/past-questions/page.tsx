import { PageWrapper } from '@/lib/page-wrapper';
import { PastQuestionsPage } from '@/components/pages/past-questions-page';
import { getRouteConfig } from '@/config/routes';

export const metadata = {
  title: `${getRouteConfig('pastQuestions').title} | CampusLink`,
  description: getRouteConfig('pastQuestions').description,
};

export default function PastQuestions() {
  return (
    <PageWrapper routeKey="pastQuestions">
      <PastQuestionsPage />
    </PageWrapper>
  );
}
