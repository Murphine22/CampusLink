/**
 * Centralized route configuration for CampusLink
 * This makes routes reusable and easy to maintain
 */

export interface RouteConfig {
  path: string;
  title: string;
  description: string;
  breadcrumb: string;
  icon?: string;
}

export const ROUTES: Record<string, RouteConfig> = {
  home: {
    path: '/',
    title: 'Home',
    description: 'CampusLink - Your Campus, Connected',
    breadcrumb: 'Home',
  },
  dashboard: {
    path: '/dashboard',
    title: 'Dashboard',
    description: 'Manage your profile, purchases, and sales',
    breadcrumb: 'Account / Dashboard',
  },
  jobs: {
    path: '/jobs',
    title: 'Jobs & Internships',
    description: 'Find real job opportunities and internships for students',
    breadcrumb: 'Opportunities / Jobs',
  },
  marketplace: {
    path: '/marketplace',
    title: 'Marketplace',
    description: 'Buy and sell books, gadgets, and essentials safely',
    breadcrumb: 'Shop / Marketplace',
  },
  studyGroups: {
    path: '/study-groups',
    title: 'Study Groups',
    description: 'Join course-based study groups with peers',
    breadcrumb: 'Explore / Study Groups',
  },
  pastQuestions: {
    path: '/past-questions',
    title: 'Past Questions',
    description: 'Searchable archive of past exam papers',
    breadcrumb: 'Explore / Past Questions',
  },
  resources: {
    path: '/resources',
    title: 'Resources',
    description: 'Share notes, slides, and study materials',
    breadcrumb: 'Explore / Resources',
  },
  scholarships: {
    path: '/scholarships',
    title: 'Scholarships',
    description: 'Verified scholarships for African students',
    breadcrumb: 'Opportunities / Scholarships',
  },
  aspirants: {
    path: '/aspirants',
    title: 'Aspirants',
    description: 'Information for university aspirants',
    breadcrumb: 'Aspirants',
  },
  aspirantsQa: {
    path: '/aspirants-qa',
    title: 'Aspirants Q&A',
    description: 'Get answers to your university admission questions',
    breadcrumb: 'Aspirants / Q&A',
  },
  login: {
    path: '/login',
    title: 'Login',
    description: 'Sign in to your account',
    breadcrumb: 'Auth / Login',
  },
  signup: {
    path: '/signup',
    title: 'Sign Up',
    description: 'Create your account',
    breadcrumb: 'Auth / Sign Up',
  },
  getStarted: {
    path: '/get-started',
    title: 'Get Started',
    description: 'Get started with CampusLink',
    breadcrumb: 'Onboarding / Get Started',
  },
};

export const getRouteConfig = (routeKey: string): RouteConfig => {
  return ROUTES[routeKey] || ROUTES.home;
};

export const getBreadcrumb = (routeKey: string): string => {
  return getRouteConfig(routeKey).breadcrumb;
};
