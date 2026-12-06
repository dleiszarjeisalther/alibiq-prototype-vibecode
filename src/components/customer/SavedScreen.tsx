import React from 'react';
import { useApp } from '../../context/AppContext';
import { ALL_CATALOG_ITEMS } from '../../data/mockData';
import { DishImage } from '../ui/DishImage';
import { CustomerTopBar } from './CustomerTopBar';

export const SavedScreen: React.FC = () => {
  const { savedDishIds, toggleSavedDish, addToCart, navigate } = useApp();

  const savedDishes = ALL_CATALOG_ITEMS.filter((item) => savedDishIds.includes(item.id));

  return (
    <div className="min-h-full bg-light-background pb-28 lg:pb-10">
      <CustomerTopBar />

      <div className="px-gutter-lg pt-gutter-lg pb-gutter-md flex flex-col gap-gutter-xs min-w-0">
        <span className="font-label text-label-sm uppercase text-light-on-primary-container">
          FAVORITES
        </span>
        <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-light-on-background">
          Saved Dishes
        </h1>
      </div>

      <main className="px-gutter-lg flex flex-col gap-gutter-md">
        {savedDishes.length === 0 ? (
          <div className="bg-light-surface border border-light-outline-variant rounded-lg p-gutter-xl shadow-sm flex flex-col items-center text-center gap-gutter-md">
            <span className="w-14 h-14 rounded-full bg-brand-peach text-light-on-primary-container inline-flex items-center justify-center">
              <span className="material-symbols-rounded text-[28px]" aria-hidden="true">
                favorite_border
              </span>
            </span>
            <div className="flex flex-col gap-gutter-xs">
              <h2 className="font-title text-title-md text-light-on-surface">
                No saved dishes yet
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant">
                Tap the heart icon on any menu item to save it here for quick reordering.
              </p>
            </div>
            <button
              type="button"
              onClick={() => navigate('storefront')}
              className="min-h-[44px] px-gutter-xl bg-light-primary text-light-on-primary rounded font-label text-label-lg inline-flex items-center justify-center gap-gutter-xs whitespace-nowrap active:scale-[0.97] transition-all duration-state-change hover:bg-light-secondary"
            >
              <span className="material-symbols-rounded text-[18px]" aria-hidden="true">
                restaurant_menu
              </span>
              <span>Explore Menu</span>
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-gutter-md">
            {savedDishes.map((item) => (
              <article
                key={item.id}
                className="bg-light-surface border border-light-outline-variant rounded-lg overflow-hidden shadow-sm flex flex-col justify-between"
              >
                <div className="relative aspect-[16/10] bg-brand-peach overflow-hidden">
                  <DishImage
                    src={item.imageUrl}
                    alt={item.name}
                    className="w-full h-full object-cover"
                  />
                  <button
                    type="button"
                    onClick={() => toggleSavedDish(item.id)}
                    aria-label={`Remove ${item.name} from saved`}
                    className="absolute top-gutter-sm right-gutter-sm w-[44px] h-[44px] bg-light-surface/95 backdrop-blur-sm rounded-full inline-flex items-center justify-center shadow-sm text-brand-red hover:bg-brand-peach active:scale-[0.92] transition-all duration-state-change"
                  >
                    <span className="material-symbols-rounded filled text-[20px]" aria-hidden="true">
                      favorite
                    </span>
                  </button>
                </div>

                <div className="p-gutter-lg flex flex-col gap-gutter-sm">
                  <div className="flex items-start justify-between gap-gutter-sm">
                    <h2 className="font-title text-title-md text-light-on-surface truncate">{item.name}</h2>
                    <span className="font-mono text-mono-md text-light-on-surface tabular-nums shrink-0 whitespace-nowrap">
                      {item.price.toFixed(2)} SAR
                    </span>
                  </div>
                  <p className="font-body text-body-md text-light-on-surface-variant line-clamp-2">
                    {item.description}
                  </p>
                  <button
                    type="button"
                    onClick={() => addToCart(item.id, 1)}
                    className="mt-gutter-xs w-full min-h-[44px] px-gutter-md bg-light-primary text-light-on-primary rounded font-label text-label-lg inline-flex items-center justify-center gap-gutter-xs hover:bg-light-secondary transition-all duration-state-change active:scale-[0.97] whitespace-nowrap"
                  >
                    <span>Add to Order</span>
                    <span className="material-symbols-rounded text-[18px]" aria-hidden="true">
                      add
                    </span>
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </main>
    </div>
  );
};
