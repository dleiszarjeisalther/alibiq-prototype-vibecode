import React, { useEffect, useState } from 'react';

interface QuantityStepperProps {
  value: number;
  onChange: (nextValue: number) => void;
  onDecrement?: () => void;
  onIncrement?: () => void;
  min?: number;
  max?: number;
  heightClass?: string;
  containerClassName?: string;
  itemLabel?: string;
}

export const QuantityStepper: React.FC<QuantityStepperProps> = ({
  value,
  onChange,
  onDecrement,
  onIncrement,
  min = 1,
  max = 99,
  heightClass = 'h-[44px]',
  containerClassName = 'bg-light-surface-subtle',
  itemLabel,
}) => {
  const [draft, setDraft] = useState<string>(String(value));
  const [isEditing, setIsEditing] = useState(false);
  const [lastValid, setLastValid] = useState<number>(value);

  useEffect(() => {
    if (!isEditing) {
      setDraft(String(value));
      setLastValid(value);
    }
  }, [value, isEditing]);

  const clampValue = (n: number) => Math.min(max, Math.max(min, n));

  const commitDraft = () => {
    setIsEditing(false);
    const parsed = parseInt(draft, 10);
    if (!draft.trim() || Number.isNaN(parsed) || parsed < min) {
      const fallback = clampValue(lastValid || min);
      setDraft(String(fallback));
      onChange(fallback);
      return;
    }
    const clamped = clampValue(parsed);
    setDraft(String(clamped));
    setLastValid(clamped);
    onChange(clamped);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const raw = e.target.value;
    if (raw === '') {
      setDraft('');
      return;
    }

    const digitsOnly = raw.replace(/\D/g, '');
    if (digitsOnly === '') {
      setDraft('');
      return;
    }

    const parsed = parseInt(digitsOnly, 10);
    if (Number.isNaN(parsed)) return;

    if (parsed === 0) {
      setDraft('0');
      return;
    }

    const clamped = Math.min(max, parsed);
    setDraft(String(clamped));
    setLastValid(clamped);
    onChange(clamped);
  };

  const handleDecrement = () => {
    setIsEditing(false);
    if (onDecrement) {
      onDecrement();
      return;
    }
    const next = clampValue(value - 1);
    setDraft(String(next));
    setLastValid(next);
    onChange(next);
  };

  const handleIncrement = () => {
    setIsEditing(false);
    if (onIncrement) {
      onIncrement();
      return;
    }
    const next = clampValue(value + 1);
    setDraft(String(next));
    setLastValid(next);
    onChange(next);
  };

  return (
    <div
      className={`inline-flex items-center border border-light-outline-variant rounded shrink-0 ${containerClassName}`}
    >
      <button
        type="button"
        onClick={handleDecrement}
        aria-label={itemLabel ? `Decrease ${itemLabel} quantity` : 'Decrease quantity'}
        className={`w-[44px] ${heightClass} inline-flex items-center justify-center text-light-on-surface hover:bg-light-surface-input rounded-l active:scale-[0.94] transition-all`}
      >
        <span className="material-symbols-rounded text-[18px]" aria-hidden="true">
          remove
        </span>
      </button>

      <input
        type="number"
        inputMode="numeric"
        min={min}
        max={max}
        value={draft}
        onFocus={(e) => {
          setIsEditing(true);
          setLastValid(value);
          e.currentTarget.select();
        }}
        onChange={handleInputChange}
        onBlur={commitDraft}
        onKeyDown={(e) => {
          if (['e', 'E', '+', '-', '.'].includes(e.key)) {
            e.preventDefault();
            return;
          }
          if (e.key === 'Enter') {
            e.preventDefault();
            e.currentTarget.blur();
          } else if (e.key === 'Escape') {
            e.preventDefault();
            const fallback = clampValue(lastValid || min);
            setIsEditing(false);
            setDraft(String(fallback));
            onChange(fallback);
            e.currentTarget.blur();
          }
        }}
        aria-label={itemLabel ? `${itemLabel} quantity` : 'Quantity'}
        className={`no-spinner w-[38px] ${heightClass} px-1 bg-transparent text-center font-mono text-mono-md text-light-on-surface tabular-nums focus:outline-none focus-visible:outline-none focus:bg-brand-peach/55 focus:text-light-on-primary-container transition-colors`}
      />

      <button
        type="button"
        onClick={handleIncrement}
        aria-label={itemLabel ? `Increase ${itemLabel} quantity` : 'Increase quantity'}
        className={`w-[44px] ${heightClass} inline-flex items-center justify-center text-light-on-surface hover:bg-light-surface-input rounded-r active:scale-[0.94] transition-all`}
      >
        <span className="material-symbols-rounded text-[18px]" aria-hidden="true">
          add
        </span>
      </button>
    </div>
  );
};
