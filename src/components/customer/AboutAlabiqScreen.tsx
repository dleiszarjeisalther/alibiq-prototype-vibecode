import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { BreadcrumbNav } from '../seo/BreadcrumbNav';
import { AboutContent } from '../public/AboutContent';
import { CustomerTopBar } from './CustomerTopBar';

const LEGAL_TOPICS: Record<string, { text: string; icon: string }> = {
  'Help Center': {
    text: 'For help with an order, store delivery, or airport booking, use the support options available in your Alabiq account.',
    icon: 'support_agent',
  },
  'Contact Us': {
    text: 'For assistance with your account or an active order, use the support options available in your Alabiq account.',
    icon: 'mail',
  },
  FAQ: {
    text: 'Browse restaurants and stores, review prices in SAR before checkout, and track delivery or airport booking progress from your Alabiq account.',
    icon: 'quiz',
  },
  'Privacy Policy': {
    text: 'Alabiq collects only the delivery address, order details, and contact details required to fulfill and track your order.',
    icon: 'privacy_tip',
  },
  'Terms of Service': {
    text: 'All marketplace transactions are settled in Saudi Riyal (SAR) with clear fee breakdowns displayed prior to checkout confirmation.',
    icon: 'gavel',
  },
  'Cookie Policy': {
    text: 'Cookie policy details are not currently published on this website.',
    icon: 'cookie',
  },
};

export const AboutAlabiqScreen: React.FC = () => {
  const [activeTopic, setActiveTopic] = useState<string | null>(null);

  return (
    <div className="min-h-full bg-light-background pb-28 lg:pb-10">
      <CustomerTopBar backTo="dashboard" backLabel="Back to Account" />

      <main className="px-gutter-lg pt-gutter-lg max-w-7xl mx-auto flex flex-col gap-gutter-lg">
        <BreadcrumbNav currentPage="About Alabiq" />

        <AboutContent headingLevel="h1" />

        {/* Support & Legal Links */}
        <section
          aria-label="Support and legal"
          className="bg-light-surface border border-light-outline-variant rounded-lg p-gutter-lg shadow-sm flex flex-col gap-gutter-sm"
        >
          <span className="font-label text-label-sm uppercase text-light-on-surface-variant">
            SUPPORT &amp; LEGAL
          </span>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-gutter-sm">
            {Object.entries(LEGAL_TOPICS).map(([topic, info]) => (
              <button
                key={topic}
                type="button"
                onClick={() => setActiveTopic(activeTopic === topic ? null : topic)}
                className={`min-h-[44px] px-gutter-sm rounded-sm inline-flex items-center gap-gutter-xs font-label text-label-md text-left transition-all duration-state-change active:scale-[0.97] ${
                  activeTopic === topic
                    ? 'bg-brand-peach text-light-on-primary-container font-semibold'
                    : 'text-light-on-primary-container hover:bg-light-surface-subtle hover:underline'
                }`}
              >
                <span className="material-symbols-rounded text-[18px] shrink-0" aria-hidden="true">
                  {info.icon}
                </span>
                <span className="truncate">{topic}</span>
              </button>
            ))}
          </div>

          <AnimatePresence>
            {activeTopic && (
              <motion.div
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 6 }}
                transition={{ duration: 0.2 }}
                className="mt-gutter-xs p-gutter-md bg-brand-peach border border-brand-border-accent rounded-md flex flex-col gap-gutter-xs"
              >
                <div className="flex items-center justify-between gap-gutter-sm">
                  <span className="font-title text-title-md text-light-on-surface">
                    {activeTopic}
                  </span>
                  <button
                    type="button"
                    onClick={() => setActiveTopic(null)}
                    className="min-h-[36px] px-gutter-sm inline-flex items-center gap-1 font-label text-label-md text-light-on-primary-container hover:underline whitespace-nowrap"
                  >
                    <span className="material-symbols-rounded text-[16px]" aria-hidden="true">
                      close
                    </span>
                    <span>Dismiss</span>
                  </button>
                </div>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  {LEGAL_TOPICS[activeTopic]?.text}
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </section>
      </main>
    </div>
  );
};
