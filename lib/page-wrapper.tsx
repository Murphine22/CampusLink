/**
 * Reusable page wrapper component
 * Standardizes page structure across the application
 */
'use client';

import { ReactNode } from 'react';
import { AppWrapper } from '@/components/layout/app-wrapper';
import { getBreadcrumb } from '@/config/routes';

interface PageWrapperProps {
  children: ReactNode;
  routeKey: string;
}

export function PageWrapper({ children, routeKey }: PageWrapperProps) {
  return (
    <AppWrapper breadcrumb={getBreadcrumb(routeKey)}>
      {children}
    </AppWrapper>
  );
}
