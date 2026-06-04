import { GetStartedPage } from '@/components/pages/get-started-page';
import { getRouteConfig } from '@/config/routes';

export const metadata = {
  title: `${getRouteConfig('getStarted').title} | CampusLink`,
  description: getRouteConfig('getStarted').description,
};

export default function GettingStarted() {
  return <GetStartedPage />;
}
