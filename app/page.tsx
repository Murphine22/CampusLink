import { PageWrapper } from '@/lib/page-wrapper';
import { NewHomePage } from '@/components/pages/new-home';

export default function Home() {
  return (
    <PageWrapper routeKey="home">
      <NewHomePage />
    </PageWrapper>
  );
}
