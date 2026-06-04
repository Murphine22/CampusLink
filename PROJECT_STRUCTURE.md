# CampusLink Project Structure

A modern, reusable, and well-organized Next.js 16 application using TypeScript, Tailwind CSS, and shadcn/ui.

## Directory Structure

```
campuslink/
├── app/                      # Next.js App Router pages
│   ├── aspirants/           # Aspirants page
│   ├── aspirants-qa/        # Aspirants Q&A page
│   ├── dashboard/           # User dashboard
│   ├── get-started/         # Onboarding page
│   ├── jobs/                # Jobs & internships
│   │   ├── data-analyst/    # Job detail page
│   │   └── software-engineer-intern/
│   ├── login/               # Authentication pages
│   ├── marketplace/         # Campus marketplace
│   ├── past-questions/      # Past exam questions
│   ├── resources/           # Study resources
│   │   └── upload/          # Upload resources
│   ├── scholarships/        # Scholarship opportunities
│   ├── signup/              # Sign up page
│   ├── study-groups/        # Study groups
│   │   ├── calculus-crew/   # Study group detail
│   │   └── dsa-mastery/
│   ├── layout.tsx           # Root layout
│   ├── page.tsx             # Home page
│   └── globals.css          # Global styles
├── components/              # React components
│   ├── cards/              # Card components
│   ├── layout/             # Layout components (AppWrapper, Sidebar, Header)
│   ├── pages/              # Page-specific components
│   ├── ui/                 # shadcn/ui components
│   └── index.ts            # Barrel file for easy imports
├── config/                  # Configuration files
│   └── routes.ts           # Centralized route configuration
├── constants/               # Shared constants
│   └── index.ts            # App-wide constants
├── hooks/                   # Custom React hooks
│   ├── use-mobile.ts       # Mobile detection hook
│   ├── use-toast.ts        # Toast notification hook
│   └── index.ts            # Barrel file
├── lib/                     # Utility functions
│   ├── auth-context.tsx    # Authentication context
│   ├── mock-data.ts        # Mock data for development
│   ├── page-wrapper.tsx    # Reusable page wrapper
│   ├── utils.ts            # Utility functions
│   └── index.ts            # Barrel file
├── types/                   # TypeScript type definitions
│   └── index.ts            # Shared types
├── public/                  # Static assets
├── styles/                  # Additional styles
└── [config files]          # Next.js, TypeScript, Tailwind configs
```

## Key Features

### 1. Centralized Route Configuration
All routes are defined in `config/routes.ts` making them:
- Easy to maintain
- Reusable across the application
- Type-safe with TypeScript
- Centralized metadata management

Usage:
```typescript
import { getRouteConfig, getBreadcrumb } from '@/config/routes';

const route = getRouteConfig('dashboard');
const breadcrumb = getBreadcrumb('jobs');
```

### 2. Reusable Page Wrapper
The `PageWrapper` component in `lib/page-wrapper.tsx` standardizes page structure:
- Consistent layout across all pages
- Automatic breadcrumb generation
- Search functionality support
- Reduced code duplication

Usage:
```typescript
import { PageWrapper } from '@/lib/page-wrapper';

export default function MyPage() {
  return (
    <PageWrapper routeKey="myRoute">
      <MyPageContent />
    </PageWrapper>
  );
}
```

### 3. Shared Types
All TypeScript types are centralized in `types/index.ts`:
- User, Job, StudyGroup, Resource, MarketplaceItem, Scholarship
- Reusable across components and pages
- Type safety throughout the app

### 4. Barrel Files
Each major folder has an `index.ts` barrel file for clean imports:
```typescript
// Instead of:
import { ComponentA } from '@/components/layout/component-a';
import { ComponentB } from '@/components/layout/component-b';

// Use:
import { ComponentA, ComponentB } from '@/components';
```

### 5. Shared Constants
App-wide constants in `constants/index.ts`:
- App name, URL, description
- Pagination settings
- Upload limits
- Breakpoints

## Adding a New Page

1. **Add route configuration** in `config/routes.ts`:
```typescript
myNewPage: {
  path: '/my-new-page',
  title: 'My New Page',
  description: 'Page description',
  breadcrumb: 'Section / My New Page',
}
```

2. **Create the page component** in `components/pages/my-new-page.tsx`

3. **Create the route** in `app/my-new-page/page.tsx`:
```typescript
import { PageWrapper } from '@/lib/page-wrapper';
import { MyNewPage } from '@/components/pages/my-new-page';
import { getRouteConfig } from '@/config/routes';

export const metadata = {
  title: `${getRouteConfig('myNewPage').title} | CampusLink`,
  description: getRouteConfig('myNewPage').description,
};

export default function MyNewPageRoute() {
  return (
    <PageWrapper routeKey="myNewPage">
      <MyNewPage />
    </PageWrapper>
  );
}
```

## Technology Stack

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS 4
- **UI Components**: shadcn/ui (Radix UI primitives)
- **Icons**: Lucide React
- **Forms**: React Hook Form + Zod
- **Charts**: Recharts
- **Theme**: next-themes

## Best Practices

1. **Use the centralized route config** - Don't hardcode route paths
2. **Leverage the PageWrapper** - Keep consistent page structure
3. **Add types to types/index.ts** - Share types across the app
4. **Use barrel files** - Keep imports clean
5. **Follow the existing patterns** - Maintain consistency

## Development

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

The development server runs on `http://localhost:3000`
