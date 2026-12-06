import React from 'react';

interface BreadcrumbNavProps {
  currentPage: string;
}

export const BreadcrumbNav: React.FC<BreadcrumbNavProps> = ({ currentPage }) => (
  <nav aria-label="Breadcrumb" className="font-label text-label-sm text-light-on-surface-variant">
    <ol className="flex items-center gap-2">
      <li>
        <a className="hover:underline" href="/">
          Home
        </a>
      </li>
      <li aria-hidden="true">/</li>
      <li aria-current="page" className="text-light-on-surface">
        {currentPage}
      </li>
    </ol>
  </nav>
);
