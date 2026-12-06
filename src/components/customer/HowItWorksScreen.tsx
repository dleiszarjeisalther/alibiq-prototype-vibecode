import React from 'react';
import { BreadcrumbNav } from '../seo/BreadcrumbNav';
import { HowItWorksContent } from '../public/HowItWorksContent';
import { CustomerTopBar } from './CustomerTopBar';

export const HowItWorksScreen: React.FC = () => {
  return (
    <div className="min-h-full bg-light-background pb-28 lg:pb-10">
      <CustomerTopBar backTo="dashboard" backLabel="Back to Account" />

      <main className="px-gutter-lg pt-gutter-lg max-w-7xl mx-auto flex flex-col gap-gutter-lg">
        <BreadcrumbNav currentPage="How it works" />
        <HowItWorksContent headingLevel="h1" />
      </main>
    </div>
  );
};
