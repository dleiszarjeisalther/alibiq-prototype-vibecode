import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { useApp } from '../../context/AppContext';

export const ConfirmDialog: React.FC = () => {
  const { confirmDialog, closeConfirmDialog } = useApp();

  useEffect(() => {
    if (!confirmDialog) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        closeConfirmDialog();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [confirmDialog, closeConfirmDialog]);

  const handleConfirm = () => {
    if (!confirmDialog) return;
    const action = confirmDialog.onConfirm;
    closeConfirmDialog();
    action();
  };

  const isDanger = confirmDialog?.tone === 'danger';

  return (
    <AnimatePresence>
      {confirmDialog && (
        <div
          className="fixed inset-0 z-[70] flex items-end sm:items-center justify-center p-0 sm:p-gutter-lg"
          role="alertdialog"
          aria-modal="true"
          aria-labelledby="confirm-dialog-title"
          aria-describedby="confirm-dialog-description"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={closeConfirmDialog}
            className="absolute inset-0 bg-light-on-background/45 backdrop-blur-[3px]"
            aria-hidden="true"
          />

          <motion.section
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.96 }}
            transition={{ type: 'spring', stiffness: 400, damping: 32, mass: 0.85 }}
            className="relative z-10 w-full max-w-[430px] bg-light-surface rounded-t-xl sm:rounded-xl border-t sm:border border-light-outline-variant shadow-2xl px-gutter-lg pt-gutter-md pb-gutter-xl sm:p-gutter-xl flex flex-col gap-gutter-md"
          >
            <div className="flex justify-center sm:hidden">
              <div className="w-10 h-1 bg-light-outline-variant rounded-full" />
            </div>

            <div className="flex flex-col items-center text-center gap-gutter-sm pt-gutter-xs">
              <span
                className={`w-12 h-12 rounded-full inline-flex items-center justify-center shrink-0 ${
                  isDanger
                    ? 'bg-brand-red/10 text-brand-red'
                    : 'bg-brand-peach text-light-on-primary-container'
                }`}
              >
                <span className="material-symbols-rounded text-[24px]" aria-hidden="true">
                  {confirmDialog.icon || (isDanger ? 'warning' : 'help')}
                </span>
              </span>

              <h2
                id="confirm-dialog-title"
                className="font-headline text-headline-lg text-light-on-surface text-balance"
              >
                {confirmDialog.title}
              </h2>

              <p
                id="confirm-dialog-description"
                className="font-body text-body-md text-light-on-surface-variant text-pretty"
              >
                {confirmDialog.description}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-gutter-sm pt-gutter-xs">
              <button
                type="button"
                onClick={closeConfirmDialog}
                className="min-h-[44px] px-gutter-md bg-light-surface text-light-on-surface border border-light-outline-variant rounded font-label text-label-md inline-flex items-center justify-center gap-gutter-xs hover:bg-light-surface-subtle transition-all duration-state-change active:scale-[0.97] whitespace-nowrap"
              >
                <span className="material-symbols-rounded text-[18px]" aria-hidden="true">
                  close
                </span>
                <span>{confirmDialog.cancelLabel || 'Cancel'}</span>
              </button>

              <button
                type="button"
                onClick={handleConfirm}
                className={`min-h-[44px] px-gutter-md rounded font-label text-label-md inline-flex items-center justify-center gap-gutter-xs transition-all duration-state-change active:scale-[0.97] whitespace-nowrap ${
                  isDanger
                    ? 'bg-brand-red text-light-surface hover:opacity-90'
                    : 'bg-light-primary text-light-on-primary hover:bg-light-secondary hover:text-light-on-secondary'
                }`}
              >
                <span className="material-symbols-rounded text-[18px]" aria-hidden="true">
                  {confirmDialog.confirmIcon || (isDanger ? 'delete' : 'check')}
                </span>
                <span>{confirmDialog.confirmLabel}</span>
              </button>
            </div>
          </motion.section>
        </div>
      )}
    </AnimatePresence>
  );
};
