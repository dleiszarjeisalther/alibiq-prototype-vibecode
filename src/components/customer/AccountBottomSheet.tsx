import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { useApp } from '../../context/AppContext';
import { SavedAddress } from '../../types/alabiq';

export const AccountBottomSheet: React.FC = () => {
  const {
    isAccountSheetOpen,
    setIsAccountSheetOpen,
    customerProfile,
    addresses,
    setDefaultAddress,
    addAddress,
    updateAddress,
    navigate,
    switchRolePortal,
    requestLogout,
  } = useApp();

  const [addingNew, setAddingNew] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formLabel, setFormLabel] = useState('');
  const [formStreet, setFormStreet] = useState('');

  useEffect(() => {
    if (!isAccountSheetOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsAccountSheetOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isAccountSheetOpen, setIsAccountSheetOpen]);

  const startEdit = (addr: SavedAddress, e: React.MouseEvent) => {
    e.stopPropagation();
    setAddingNew(false);
    setEditingId(addr.id);
    setFormLabel(addr.label);
    setFormStreet(addr.street);
  };

  const startAdd = () => {
    setEditingId(null);
    setAddingNew(true);
    setFormLabel('');
    setFormStreet('');
  };

  const handleSaveAddress = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formStreet.trim()) return;
    if (editingId) {
      updateAddress(editingId, formLabel || 'Address', formStreet);
      setEditingId(null);
    } else {
      addAddress(formLabel || 'Home', formStreet);
      setAddingNew(false);
    }
    setFormLabel('');
    setFormStreet('');
  };

  return (
    <AnimatePresence>
      {isAccountSheetOpen && (
        <div
          className="fixed inset-0 z-50 flex flex-col justify-end lg:items-center lg:justify-center"
          role="dialog"
          aria-modal="true"
          aria-labelledby="account-sheet-name"
        >
          {/* iOS Scrim Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={() => setIsAccountSheetOpen(false)}
            className="absolute inset-0 bg-light-on-background/35 backdrop-blur-[3px]"
            aria-hidden="true"
          />

          {/* Rounded #FFFFFF Bottom Sheet */}
          <motion.section
            initial={{ y: '100%', opacity: 0.92 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: '100%', opacity: 0.92 }}
            transition={{ type: 'spring', stiffness: 360, damping: 34, mass: 0.9 }}
            className="relative z-10 w-full max-w-[430px] lg:max-w-[480px] mx-auto bg-light-surface rounded-t-xl lg:rounded-xl border-t lg:border border-light-outline-variant shadow-2xl flex flex-col max-h-[90vh] overflow-y-auto"
          >
            {/* Drag Handle + 1. Account Header */}
            <div className="px-gutter-lg pt-gutter-md pb-gutter-lg border-b border-light-outline-variant">
              <div className="flex justify-center mb-gutter-md lg:hidden">
                <div className="w-10 h-1 bg-light-outline-variant rounded-full" />
              </div>

              <div className="flex items-center justify-between gap-gutter-md">
                <div className="flex items-center gap-gutter-md min-w-0 flex-1">
                  <span className="w-12 h-12 rounded-full bg-light-primary text-light-on-primary font-headline text-headline-lg inline-flex items-center justify-center shrink-0">
                    {customerProfile.initial}
                  </span>
                  <div className="flex flex-col gap-gutter-xs min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-gutter-sm min-w-0">
                      <h1
                        id="account-sheet-name"
                        title={customerProfile.name}
                        className="font-headline text-headline-lg text-light-on-surface truncate max-w-full"
                      >
                        {customerProfile.shortName}
                      </h1>
                      <span className="px-gutter-sm py-gutter-xs bg-brand-peach text-light-on-primary-container border border-brand-border-accent rounded-full font-label text-label-sm uppercase whitespace-nowrap shrink-0">
                        CUSTOMER
                      </span>
                    </div>
                    <span className="font-body text-body-md text-light-on-surface-variant truncate">
                      {customerProfile.email}
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setIsAccountSheetOpen(false)}
                  aria-label="Close Account sheet"
                  className="w-[44px] h-[44px] bg-light-surface-subtle border border-light-outline-variant rounded-full inline-flex items-center justify-center text-light-on-surface hover:bg-brand-peach transition-all duration-state-change shrink-0 active:scale-[0.94]"
                >
                  <span className="material-symbols-rounded text-[20px]" aria-hidden="true">
                    close
                  </span>
                </button>
              </div>
            </div>

            {/* 2. Saved Addresses Section */}
            <div className="px-gutter-lg py-gutter-lg flex flex-col gap-gutter-md border-b border-light-outline-variant">
              <span className="font-label text-label-sm uppercase text-light-on-surface-variant">
                SAVED ADDRESSES
              </span>

              <div className="flex flex-col gap-gutter-sm">
                {addresses.map((addr) => {
                  const selected = addr.isDefault;
                  return (
                    <div
                      key={addr.id}
                      role="radio"
                      aria-checked={selected}
                      tabIndex={0}
                      onClick={() => setDefaultAddress(addr.id)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          setDefaultAddress(addr.id);
                        }
                      }}
                      className={`cursor-pointer rounded-md p-gutter-md flex items-start justify-between gap-gutter-sm border transition-all duration-state-change ${
                        selected
                          ? 'bg-brand-peach border-brand-border-accent'
                          : 'bg-light-surface-subtle border-light-outline-variant hover:border-brand-border-accent'
                      }`}
                    >
                      <div className="flex items-start gap-gutter-sm min-w-0">
                        <span
                          className={`material-symbols-rounded text-[22px] shrink-0 mt-0.5 ${
                            selected
                              ? 'filled text-light-on-primary-container'
                              : 'text-light-on-surface-variant'
                          }`}
                          aria-hidden="true"
                        >
                          {addr.icon}
                        </span>
                        <div className="flex flex-col gap-gutter-xs min-w-0">
                          <div className="flex flex-wrap items-center gap-gutter-sm">
                            <span className="font-title text-title-md text-light-on-surface">
                              {addr.label}
                            </span>
                            {selected && (
                              <span className="px-gutter-sm py-0.5 bg-brand-apricot text-light-on-primary-container rounded-full font-label text-label-sm whitespace-nowrap">
                                Default
                              </span>
                            )}
                          </div>
                          <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                            {addr.street}
                          </p>
                        </div>
                      </div>

                      {selected ? (
                        <button
                          type="button"
                          onClick={(e) => startEdit(addr, e)}
                          className="min-h-[44px] px-gutter-sm inline-flex items-center gap-1 font-label text-label-md text-light-on-primary-container hover:underline shrink-0 whitespace-nowrap active:scale-[0.95]"
                        >
                          <span className="material-symbols-rounded text-[16px]" aria-hidden="true">
                            edit
                          </span>
                          <span>Edit</span>
                        </button>
                      ) : (
                        <span
                          className="w-[44px] h-[44px] inline-flex items-center justify-center shrink-0"
                          aria-hidden="true"
                        >
                          <span className="w-5 h-5 rounded-full border-2 border-light-outline inline-flex items-center justify-center" />
                        </span>
                      )}
                    </div>
                  );
                })}
              </div>

              {(addingNew || editingId) && (
                <form
                  onSubmit={handleSaveAddress}
                  className="bg-light-surface-subtle border border-brand-border-accent rounded-md p-gutter-md flex flex-col gap-gutter-sm"
                >
                  <span className="font-label text-label-sm uppercase text-light-on-primary-container">
                    {editingId ? 'EDIT ADDRESS' : 'NEW DELIVERY ADDRESS'}
                  </span>
                  <input
                    type="text"
                    value={formLabel}
                    onChange={(e) => setFormLabel(e.target.value)}
                    placeholder="Label (e.g., Home, Office)"
                    className="w-full min-h-[44px] px-gutter-md bg-light-surface border border-light-outline-variant rounded-sm font-body text-body-md text-light-on-surface"
                  />
                  <input
                    type="text"
                    value={formStreet}
                    onChange={(e) => setFormStreet(e.target.value)}
                    placeholder="Street, District, City"
                    required
                    className="w-full min-h-[44px] px-gutter-md bg-light-surface border border-light-outline-variant rounded-sm font-body text-body-md text-light-on-surface"
                  />
                  <div className="flex flex-wrap sm:flex-nowrap items-center gap-gutter-sm">
                    <button
                      type="button"
                      onClick={() => {
                        setAddingNew(false);
                        setEditingId(null);
                      }}
                      className="flex-1 min-w-[100px] min-h-[44px] bg-light-surface border border-light-outline-variant rounded font-label text-label-md text-light-on-surface inline-flex items-center justify-center gap-1 whitespace-nowrap active:scale-[0.97]"
                    >
                      <span className="material-symbols-rounded text-[16px]" aria-hidden="true">
                        close
                      </span>
                      <span>Cancel</span>
                    </button>
                    <button
                      type="submit"
                      className="flex-1 min-w-[120px] min-h-[44px] bg-light-primary text-light-on-primary rounded font-label text-label-md inline-flex items-center justify-center gap-1 whitespace-nowrap active:scale-[0.97]"
                    >
                      <span className="material-symbols-rounded text-[16px]" aria-hidden="true">
                        check
                      </span>
                      <span>Save Address</span>
                    </button>
                  </div>
                </form>
              )}

              {/* + Add New Address Button */}
              <button
                type="button"
                onClick={startAdd}
                className="w-full min-h-[44px] px-gutter-lg py-gutter-sm bg-light-surface border border-brand-border-accent text-light-on-primary-container rounded font-label text-label-lg inline-flex items-center justify-center gap-gutter-xs transition-all duration-state-change hover:bg-brand-peach active:scale-[0.97] whitespace-nowrap"
              >
                <span className="material-symbols-rounded text-[18px]" aria-hidden="true">
                  add
                </span>
                <span>Add New Address</span>
              </button>
            </div>

            {/* 3. Account Quick Links */}
            <nav
              aria-label="Account links"
              className="px-gutter-lg py-gutter-sm flex flex-col divide-y divide-light-outline-variant"
            >
              <button
                type="button"
                onClick={() => navigate('dashboard')}
                className="min-h-[48px] flex items-center justify-between gap-gutter-md text-light-on-surface hover:text-light-on-primary-container transition-colors duration-state-change text-left active:scale-[0.99]"
              >
                <span className="inline-flex items-center gap-gutter-md min-w-0">
                  <span
                    className="material-symbols-rounded text-[20px] text-light-on-surface-variant shrink-0"
                    aria-hidden="true"
                  >
                    dashboard
                  </span>
                  <span className="font-label text-label-lg truncate">Customer Dashboard</span>
                </span>
                <span
                  className="material-symbols-rounded text-[20px] text-light-on-surface-variant shrink-0"
                  aria-hidden="true"
                >
                  chevron_right
                </span>
              </button>

              <button
                type="button"
                onClick={() => navigate('tracking')}
                className="min-h-[48px] flex items-center justify-between gap-gutter-md text-light-on-surface hover:text-light-on-primary-container transition-colors duration-state-change text-left active:scale-[0.99]"
              >
                <span className="inline-flex items-center gap-gutter-md min-w-0">
                  <span
                    className="material-symbols-rounded text-[20px] text-light-on-surface-variant shrink-0"
                    aria-hidden="true"
                  >
                    receipt_long
                  </span>
                  <span className="font-label text-label-lg truncate">Order History</span>
                </span>
                <span
                  className="material-symbols-rounded text-[20px] text-light-on-surface-variant shrink-0"
                  aria-hidden="true"
                >
                  chevron_right
                </span>
              </button>

              <button
                type="button"
                onClick={() => navigate('how-it-works')}
                className="min-h-[48px] flex items-center justify-between gap-gutter-md text-light-on-surface hover:text-light-on-primary-container transition-colors duration-state-change text-left active:scale-[0.99]"
              >
                <span className="inline-flex items-center gap-gutter-md min-w-0">
                  <span
                    className="material-symbols-rounded text-[20px] text-light-on-surface-variant shrink-0"
                    aria-hidden="true"
                  >
                    help
                  </span>
                  <span className="font-label text-label-lg truncate">How It Works</span>
                </span>
                <span
                  className="material-symbols-rounded text-[20px] text-light-on-surface-variant shrink-0"
                  aria-hidden="true"
                >
                  chevron_right
                </span>
              </button>

              <button
                type="button"
                onClick={() => navigate('about')}
                className="min-h-[48px] flex items-center justify-between gap-gutter-md text-light-on-surface hover:text-light-on-primary-container transition-colors duration-state-change text-left active:scale-[0.99]"
              >
                <span className="inline-flex items-center gap-gutter-md min-w-0">
                  <span
                    className="material-symbols-rounded text-[20px] text-light-on-surface-variant shrink-0"
                    aria-hidden="true"
                  >
                    info
                  </span>
                  <span className="font-label text-label-lg truncate">About Alabiq</span>
                </span>
                <span
                  className="material-symbols-rounded text-[20px] text-light-on-surface-variant shrink-0"
                  aria-hidden="true"
                >
                  chevron_right
                </span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setIsAccountSheetOpen(false);
                  switchRolePortal('rider');
                }}
                className="min-h-[48px] flex items-center justify-between gap-gutter-md text-light-on-primary-container hover:opacity-85 transition-opacity duration-state-change text-left active:scale-[0.99]"
              >
                <span className="inline-flex items-center gap-gutter-md min-w-0">
                  <span className="material-symbols-rounded text-[20px] shrink-0" aria-hidden="true">
                    two_wheeler
                  </span>
                  <span className="font-label text-label-lg truncate">Switch to Rider Portal</span>
                </span>
                <span className="material-symbols-rounded text-[20px] shrink-0" aria-hidden="true">
                  chevron_right
                </span>
              </button>

              <button
                type="button"
                onClick={requestLogout}
                className="min-h-[48px] pb-gutter-sm flex items-center gap-gutter-md text-brand-red hover:opacity-80 transition-opacity duration-state-change text-left active:scale-[0.99]"
              >
                <span className="material-symbols-rounded text-[20px] shrink-0" aria-hidden="true">
                  logout
                </span>
                <span className="font-label text-label-lg">Log Out</span>
              </button>
            </nav>
          </motion.section>
        </div>
      )}
    </AnimatePresence>
  );
};
