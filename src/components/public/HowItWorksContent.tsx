import React from 'react';
import { useApp } from '../../context/AppContext';

const CUSTOMER_STEPS = [
  {
    title: 'Browse local restaurants, stores & rides',
    description:
      'Search by cuisine, dish, store essential, rating, delivery time, or airport terminal.',
  },
  {
    title: 'Customize your order or booking',
    description:
      'Select options, add instructions, and review your cart or fixed SAR fare before checkout.',
  },
  {
    title: 'Track delivery or ride live',
    description:
      'Follow order status and rider or driver location until your order arrives.',
  },
];

const PARTNER_STEPS = [
  {
    title: 'Merchants manage orders',
    description:
      'Accept, prepare, and update food and store orders from the merchant dashboard.',
  },
  {
    title: 'Riders & drivers receive assignments',
    description:
      'Go online, review nearby food, store, or airport pick & drop offers, and update pickup or delivery status.',
  },
  {
    title: 'Admin monitors operations',
    description:
      'Oversee users, approvals, commissions, settlements, and marketplace health.',
  },
];

type HowItWorksContentProps = {
  headingLevel?: 'h1' | 'h2';
};

export const HowItWorksContent: React.FC<HowItWorksContentProps> = ({
  headingLevel = 'h2',
}) => {
  const { openRegistration } = useApp();
  const Heading = headingLevel;

  const renderTrack = (
    title: string,
    icon: string,
    steps: typeof CUSTOMER_STEPS,
  ) => (
    <section aria-label={title} className="flex flex-col gap-4">
      <h3 className="font-headline text-title-lg font-bold text-light-on-surface">{title}</h3>
      <ol className="grid grid-cols-1 gap-4">
        {steps.map((step, index) => (
          <li
            key={step.title}
            className="bg-light-surface-subtle border border-light-outline-variant rounded-xl p-5 flex items-start gap-4"
          >
            <span className="w-10 h-10 rounded-full bg-brand-peach border border-brand-border-accent text-light-on-primary-container font-headline text-title-md font-bold inline-flex items-center justify-center shrink-0 tabular-nums">
              {index + 1}
            </span>
            <div className="min-w-0 flex flex-col gap-1">
              <h4 className="font-title text-title-md text-light-on-surface">{step.title}</h4>
              <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                {step.description}
              </p>
            </div>
            <span
              className="material-symbols-rounded text-[20px] text-light-on-primary-container shrink-0 hidden sm:inline-flex"
              aria-hidden="true"
            >
              {icon}
            </span>
          </li>
        ))}
      </ol>
    </section>
  );

  return (
    <div className="flex flex-col gap-8 sm:gap-10">
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-5">
        <div className="flex flex-col gap-2 max-w-3xl">
          <span className="font-label text-label-sm uppercase text-light-on-primary-container">
            HOW IT WORKS
          </span>
          <Heading className="font-display text-[28px] leading-[34px] sm:text-[34px] sm:leading-[40px] font-bold text-light-on-background text-balance">
            One marketplace for customers, merchants, and riders
          </Heading>
          <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
            Alabiq connects customers with local restaurants, stores, and delivery riders/drivers
            through one simple workflow.
          </p>
        </div>
        <button
          type="button"
          onClick={() => openRegistration('customer')}
          className="min-h-[48px] px-6 bg-light-primary text-light-on-primary hover:bg-light-secondary hover:text-light-on-secondary rounded-lg font-label text-label-lg font-semibold shadow-sm inline-flex items-center justify-center gap-2 transition-all duration-state-change active:scale-[0.98] whitespace-nowrap shrink-0"
        >
          <span>Get Started</span>
          <span className="material-symbols-rounded text-[19px]" aria-hidden="true">
            arrow_forward
          </span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10">
        {renderTrack('For customers', 'shopping_bag', CUSTOMER_STEPS)}
        {renderTrack('For partners', 'storefront', PARTNER_STEPS)}
      </div>
    </div>
  );
};
