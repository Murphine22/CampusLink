import { SignupPage } from '@/components/pages/signup-page';
import { getRouteConfig } from '@/config/routes';

export const metadata = {
  title: `${getRouteConfig('signup').title} | CampusLink`,
  description: getRouteConfig('signup').description,
};

export default function Signup() {
  return <SignupPage />;
}
