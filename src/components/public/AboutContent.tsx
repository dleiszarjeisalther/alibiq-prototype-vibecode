import React from 'react';

const PILLARS = [
  {
    icon: 'storefront',
    title: 'Local first',
    description:
      'Help customers discover independent restaurants, local favorites, and neighborhood stores.',
  },
  {
    icon: 'insights',
    title: 'Operational clarity',
    description:
      'Give restaurants, stores, riders, and administrators tools that make each step visible.',
  },
  {
    icon: 'two_wheeler',
    title: 'Reliable delivery',
    description:
      'Keep customers informed with clear statuses, ETAs, and live tracking.',
  },
];

type AboutContentProps = {
  headingLevel?: 'h1' | 'h2';
};

export const AboutContent: React.FC<AboutContentProps> = ({ headingLevel = 'h2' }) => {
  const Heading = headingLevel;

  return (
    <div className="flex flex-col gap-6 sm:gap-8">
      <header className="flex flex-col gap-2">
        <span className="font-label text-label-sm uppercase text-light-on-primary-container">
          ABOUT ALABIQ
        </span>
        <Heading
          id="landing-about-heading"
          className="font-display text-[28px] leading-[34px] sm:text-[34px] sm:leading-[40px] font-bold text-light-on-background text-balance"
        >
          A multi-service local delivery &amp; airport transfer marketplace
        </Heading>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 lg:gap-6 items-stretch">
        <article className="bg-light-surface border border-light-outline-variant rounded-xl p-6 sm:p-8 shadow-sm flex flex-col gap-4">
          <div className="flex items-center gap-3">
            <span className="w-11 h-11 rounded-full bg-brand-apricot text-light-on-primary-container inline-flex items-center justify-center shrink-0">
              <span className="material-symbols-rounded text-[22px]" aria-hidden="true">
                flag
              </span>
            </span>
            <h3 className="font-headline text-title-lg font-bold text-light-on-surface">
              Our mission
            </h3>
          </div>
          <p className="font-body text-body-md text-light-on-surface-variant leading-relaxed text-pretty">
            Alabiq is designed to make ordering food, shopping local stores, and booking airport pick
            &amp; drop simple for customers while giving restaurants, stores, and riders practical
            tools to manage busy operations. Customers can browse nearby merchants, place orders, and
            track progress; merchant teams can manage menus and incoming orders; riders and drivers
            can coordinate deliveries and airport rides; and platform administrators can oversee the
            health of the marketplace.
          </p>
        </article>

        <div className="flex flex-col gap-4">
          {PILLARS.map((pillar) => (
            <article
              key={pillar.title}
              className="flex-1 bg-light-surface border border-light-outline-variant rounded-xl p-5 flex items-start gap-4"
            >
              <span className="w-11 h-11 rounded-full bg-brand-peach border border-brand-border-accent text-light-on-primary-container inline-flex items-center justify-center shrink-0">
                <span className="material-symbols-rounded text-[21px]" aria-hidden="true">
                  {pillar.icon}
                </span>
              </span>
              <div className="flex flex-col gap-1 min-w-0">
                <h3 className="font-title text-title-md text-light-on-surface">{pillar.title}</h3>
                <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                  {pillar.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
};
