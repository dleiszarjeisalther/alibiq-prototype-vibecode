import React, { useRef, useState } from 'react';
import { useApp } from '../../context/AppContext';
import { AIRPORT_FARE, AIRPORT_TERMINALS } from '../../data/mockData';
import { AirportDirection, AirportPaymentMethod } from '../../types/alabiq';

export const AirportBookingScreen: React.FC = () => {
  const {
    customerProfile,
    unreadNotificationCount,
    soundAlertsEnabled,
    toggleSoundAlerts,
    bookAirportRide,
    requestConfirm,
    navigate,
    showToast,
  } = useApp();

  const [step, setStep] = useState<1 | 2>(1);
  const [direction, setDirection] = useState<AirportDirection>('home-to-airport');
  const [terminal, setTerminal] = useState<string>(AIRPORT_TERMINALS[0]);
  const [pickupDateTime, setPickupDateTime] = useState<string>('2026-12-06T22:30');
  const [address, setAddress] = useState<string>('');
  const [streetOptional, setStreetOptional] = useState<string>('');
  const [buildingOptional, setBuildingOptional] = useState<string>('');
  const [passengerName, setPassengerName] = useState<string>(customerProfile.name);
  const [whatsapp, setWhatsapp] = useState<string>(customerProfile.whatsapp || customerProfile.phone);
  const [paymentMethod, setPaymentMethod] = useState<AirportPaymentMethod>('stc-pay');
  const [stcScreenshotName, setStcScreenshotName] = useState<string>('');

  const screenshotInputRef = useRef<HTMLInputElement | null>(null);

  const isHomeToAirport = direction === 'home-to-airport';

  const handleBack = () => {
    if (step === 2) {
      setStep(1);
    } else {
      navigate('storefront');
    }
  };

  const handleUseCurrentLocation = () => {
    if (!navigator.geolocation) {
      showToast('Location services are unavailable. Enter your address manually.', 'danger');
      return;
    }

    navigator.geolocation.getCurrentPosition(
      ({ coords }) => {
        setAddress(`${coords.latitude.toFixed(5)}, ${coords.longitude.toFixed(5)}`);
        showToast('Current location coordinates added. Include a nearby street or landmark.', 'success');
      },
      () => showToast('Unable to access your location. Enter your address manually.', 'danger'),
      { enableHighAccuracy: true, timeout: 10000 }
    );
  };

  const handleShareTrip = async () => {
    const dirLabel = isHomeToAirport ? 'Home → Airport' : 'Airport → Home';
    const summary = `Alabiq Airport Pick & Drop (${dirLabel}) · ${terminal} · ${address} · SAR ${AIRPORT_FARE.total.toFixed(2)}`;
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(summary);
      }
    } catch {
      // Ignore clipboard failure in restricted iframes
    }
    showToast('Trip details copied to share', 'success');
  };

  const handleContinueToPayment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!address.trim()) {
      showToast(
        isHomeToAirport ? 'Please enter your pickup address' : 'Please enter your drop-off address',
        'danger'
      );
      return;
    }
    if (!pickupDateTime) {
      showToast('Please select pickup date and time', 'danger');
      return;
    }
    if (!passengerName.trim() || !whatsapp.trim()) {
      showToast('Please confirm your name and WhatsApp number', 'danger');
      return;
    }
    setStep(2);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleScreenshotUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    setStcScreenshotName(file.name);
    showToast(`Attached transfer screenshot: ${file.name}`, 'success');
  };

  const handleConfirmBooking = () => {
    if (paymentMethod === 'stc-pay' && !stcScreenshotName) {
      showToast('Please upload your STC Pay transfer screenshot to continue', 'danger');
      return;
    }

    requestConfirm({
      title: 'Confirm airport booking?',
      description: `Book ${isHomeToAirport ? 'Home → Airport' : 'Airport → Home'} (${terminal}) for ${AIRPORT_FARE.total.toFixed(
        2
      )} SAR via ${paymentMethod === 'stc-pay' ? 'STC Pay Transfer' : 'Cash at Pickup'}?`,
      confirmLabel: 'Confirm Ride',
      confirmIcon: 'flight_takeoff',
      icon: 'flight_takeoff',
      tone: 'primary',
      onConfirm: () =>
        bookAirportRide({
          direction,
          terminal,
          pickupDateTime: pickupDateTime.replace('T', ' · '),
          address: address.trim(),
          streetOptional: streetOptional.trim(),
          buildingOptional: buildingOptional.trim(),
          passengerName: passengerName.trim(),
          whatsapp: whatsapp.trim(),
          paymentMethod,
          stcScreenshotName,
        }),
    });
  };

  return (
    <div className="min-h-full bg-light-background pb-32 lg:pb-12">
      {/* Focused Header */}
      <header className="sticky top-0 z-20 h-[66px] bg-light-surface/95 backdrop-blur-md border-b border-light-outline-variant px-gutter-md sm:px-gutter-lg flex items-center justify-between gap-gutter-sm">
        <div className="flex items-center gap-gutter-sm min-w-0">
          <button
            type="button"
            onClick={handleBack}
            aria-label={step === 2 ? 'Back to step 1' : 'Back to Explore'}
            className="w-[44px] h-[44px] shrink-0 bg-light-surface border border-light-outline-variant rounded-full inline-flex items-center justify-center text-light-on-surface hover:bg-brand-peach transition-all active:scale-[0.94]"
          >
            <span className="material-symbols-rounded text-[18px]" aria-hidden="true">
              arrow_back_ios_new
            </span>
          </button>

          <div className="flex flex-col min-w-0">
            <h1 className="font-headline text-title-md sm:text-headline-lg text-light-on-surface truncate">
              Book a Pick &amp; Drop
            </h1>
            <span className="font-label text-label-sm text-light-on-primary-container tabular-nums truncate">
              SAR {AIRPORT_FARE.total.toFixed(2)} · Step {step} of 2
            </span>
          </div>
        </div>

        <div className="flex items-center gap-gutter-xs shrink-0">
          <button
            type="button"
            onClick={toggleSoundAlerts}
            aria-pressed={soundAlertsEnabled}
            aria-label={soundAlertsEnabled ? 'Mute sound alerts' : 'Enable sound alerts'}
            className={`w-[44px] h-[44px] rounded-full inline-flex items-center justify-center transition-all active:scale-[0.94] ${
              soundAlertsEnabled
                ? 'bg-brand-peach text-light-on-primary-container'
                : 'text-light-on-surface-variant hover:bg-light-surface-subtle'
            }`}
          >
            <span className="material-symbols-rounded text-[21px]" aria-hidden="true">
              {soundAlertsEnabled ? 'volume_up' : 'volume_off'}
            </span>
          </button>

          <button
            type="button"
            onClick={() => navigate('notifications')}
            aria-label="Notifications"
            className="relative w-[44px] h-[44px] rounded-full inline-flex items-center justify-center text-light-on-surface hover:bg-brand-peach/70 transition-all active:scale-[0.94]"
          >
            <span className="material-symbols-rounded text-[22px]" aria-hidden="true">
              notifications
            </span>
            {unreadNotificationCount > 0 && (
              <span
                aria-hidden="true"
                className="absolute top-2 right-2 w-2.5 h-2.5 rounded-full bg-brand-red ring-2 ring-light-surface"
              />
            )}
          </button>
        </div>
      </header>

      <main className="px-gutter-lg pt-gutter-lg max-w-4xl mx-auto">
        {step === 1 ? (
          <form onSubmit={handleContinueToPayment} className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-start">
            {/* Left Column: Direction, Terminal, Address, Passenger, Payment */}
            <div className="lg:col-span-7 flex flex-col gap-gutter-md">
              {/* Direction Segmented Toggle */}
              <section className="bg-light-surface border border-light-outline-variant rounded-lg p-gutter-md shadow-sm flex flex-col gap-gutter-sm">
                <span className="font-label text-label-sm uppercase text-light-on-surface-variant">
                  RIDE DIRECTION
                </span>
                <div
                  role="radiogroup"
                  aria-label="Airport ride direction"
                  className="bg-light-surface-input p-1 rounded-md grid grid-cols-2 gap-1"
                >
                  <button
                    type="button"
                    role="radio"
                    aria-checked={isHomeToAirport}
                    onClick={() => setDirection('home-to-airport')}
                    className={`min-h-[44px] px-gutter-sm rounded-sm font-label text-label-md inline-flex items-center justify-center gap-1.5 transition-all whitespace-nowrap active:scale-[0.98] ${
                      isHomeToAirport
                        ? 'bg-light-primary text-light-on-primary shadow-sm'
                        : 'text-light-on-surface-variant hover:text-light-on-surface'
                    }`}
                  >
                    <span className="material-symbols-rounded text-[18px]" aria-hidden="true">
                      flight_takeoff
                    </span>
                    <span>Home → Airport</span>
                  </button>
                  <button
                    type="button"
                    role="radio"
                    aria-checked={!isHomeToAirport}
                    onClick={() => setDirection('airport-to-home')}
                    className={`min-h-[44px] px-gutter-sm rounded-sm font-label text-label-md inline-flex items-center justify-center gap-1.5 transition-all whitespace-nowrap active:scale-[0.98] ${
                      !isHomeToAirport
                        ? 'bg-light-primary text-light-on-primary shadow-sm'
                        : 'text-light-on-surface-variant hover:text-light-on-surface'
                    }`}
                  >
                    <span className="material-symbols-rounded text-[18px]" aria-hidden="true">
                      flight_land
                    </span>
                    <span>Airport → Home</span>
                  </button>
                </div>
              </section>

              {/* Terminal & Schedule */}
              <section className="bg-light-surface border border-light-outline-variant rounded-lg p-gutter-lg shadow-sm flex flex-col gap-gutter-md">
                <label className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-sm uppercase text-light-on-surface">
                    AIRPORT / TERMINAL
                  </span>
                  <select
                    value={terminal}
                    onChange={(e) => setTerminal(e.target.value)}
                    className="w-full min-h-[44px] px-gutter-md bg-light-surface-input border border-light-outline-variant rounded-sm font-body text-body-md text-light-on-surface focus:outline-none focus:border-brand-orange-deep"
                  >
                    {AIRPORT_TERMINALS.map((term) => (
                      <option key={term} value={term}>
                        {term}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-sm uppercase text-light-on-surface">
                    PICKUP DATE &amp; TIME
                  </span>
                  <input
                    type="datetime-local"
                    value={pickupDateTime}
                    onChange={(e) => setPickupDateTime(e.target.value)}
                    className="w-full min-h-[44px] px-gutter-md bg-light-surface-input border border-light-outline-variant rounded-sm font-mono text-mono-md text-light-on-surface focus:outline-none focus:border-brand-orange-deep"
                  />
                </label>
              </section>

              {/* Dynamic Address Section (Preserves entered fields on toggle) */}
              <section className="bg-light-surface border border-light-outline-variant rounded-lg p-gutter-lg shadow-sm flex flex-col gap-gutter-md">
                <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
                  <span className="font-label text-label-sm uppercase text-light-on-primary-container">
                    {isHomeToAirport ? 'YOUR ADDRESS (PICKUP)' : 'YOUR ADDRESS (DROP-OFF)'}
                  </span>

                  <div className="flex items-center gap-gutter-xs">
                    <button
                      type="button"
                      onClick={handleUseCurrentLocation}
                      className="min-h-[38px] px-gutter-sm bg-brand-peach border border-brand-border-accent rounded-full font-label text-label-sm text-light-on-primary-container inline-flex items-center gap-1 hover:bg-brand-apricot whitespace-nowrap active:scale-[0.97]"
                    >
                      <span className="material-symbols-rounded text-[16px]" aria-hidden="true">
                        my_location
                      </span>
                      <span>Use current location</span>
                    </button>
                    <button
                      type="button"
                      onClick={handleShareTrip}
                      className="min-h-[38px] px-gutter-sm bg-light-surface-subtle border border-light-outline-variant rounded-full font-label text-label-sm text-light-on-surface inline-flex items-center gap-1 hover:bg-brand-peach whitespace-nowrap active:scale-[0.97]"
                    >
                      <span className="material-symbols-rounded text-[16px]" aria-hidden="true">
                        share
                      </span>
                      <span>Share</span>
                    </button>
                  </div>
                </div>

                <div className="relative flex items-center">
                  <span
                    className="material-symbols-rounded text-light-on-surface-variant text-[20px] absolute left-gutter-md pointer-events-none"
                    aria-hidden="true"
                  >
                    search
                  </span>
                  <input
                    type="text"
                    aria-label={isHomeToAirport ? 'Your pickup address' : 'Your drop-off address'}
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="Enter a street, neighborhood, or landmark..."
                    className="w-full min-h-[44px] pl-10 pr-gutter-md py-gutter-sm bg-light-surface-input border border-light-outline-variant rounded-sm font-body text-body-md text-light-on-surface focus:outline-none focus:border-brand-orange-deep"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-sm">
                  <label className="flex flex-col gap-gutter-xs">
                    <span className="font-label text-label-sm uppercase text-light-on-surface-variant">
                      STREET (OPTIONAL)
                    </span>
                    <input
                      type="text"
                      value={streetOptional}
                      onChange={(e) => setStreetOptional(e.target.value)}
                      placeholder="e.g. Tahlia Street"
                      className="w-full min-h-[44px] px-gutter-md py-gutter-sm bg-light-surface-input border border-light-outline-variant rounded-sm font-body text-body-md text-light-on-surface focus:outline-none focus:border-brand-orange-deep"
                    />
                  </label>

                  <label className="flex flex-col gap-gutter-xs">
                    <span className="font-label text-label-sm uppercase text-light-on-surface-variant">
                      BUILDING / HOUSE NO. (OPTIONAL)
                    </span>
                    <input
                      type="text"
                      value={buildingOptional}
                      onChange={(e) => setBuildingOptional(e.target.value)}
                      placeholder="e.g. Villa 14 / Apt 3B"
                      className="w-full min-h-[44px] px-gutter-md py-gutter-sm bg-light-surface-input border border-light-outline-variant rounded-sm font-body text-body-md text-light-on-surface focus:outline-none focus:border-brand-orange-deep"
                    />
                  </label>
                </div>
              </section>

              {/* Passenger Info Auto-Filled */}
              <section className="bg-light-surface border border-light-outline-variant rounded-lg p-gutter-lg shadow-sm grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                <label className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-sm uppercase text-light-on-surface">
                    YOUR NAME
                  </span>
                  <input
                    type="text"
                    value={passengerName}
                    onChange={(e) => setPassengerName(e.target.value)}
                    className="w-full min-h-[44px] px-gutter-md py-gutter-sm bg-light-surface-input border border-light-outline-variant rounded-sm font-body text-body-md text-light-on-surface focus:outline-none focus:border-brand-orange-deep"
                  />
                </label>

                <label className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-sm uppercase text-light-on-surface">
                    WHATSAPP
                  </span>
                  <input
                    type="tel"
                    value={whatsapp}
                    onChange={(e) => setWhatsapp(e.target.value)}
                    className="w-full min-h-[44px] px-gutter-md py-gutter-sm bg-light-surface-input border border-light-outline-variant rounded-sm font-mono text-mono-md text-light-on-surface focus:outline-none focus:border-brand-orange-deep"
                  />
                </label>
              </section>

              {/* Payment Selector */}
              <section className="bg-light-surface border border-light-outline-variant rounded-lg p-gutter-lg shadow-sm flex flex-col gap-gutter-sm">
                <span className="font-label text-label-sm uppercase text-light-on-surface-variant">
                  PAYMENT METHOD
                </span>
                <div role="radiogroup" aria-label="Airport payment method" className="flex flex-col gap-gutter-sm">
                  <button
                    type="button"
                    role="radio"
                    aria-checked={paymentMethod === 'stc-pay'}
                    onClick={() => setPaymentMethod('stc-pay')}
                    className={`min-h-[54px] px-gutter-md py-gutter-sm rounded-md border flex items-center justify-between gap-gutter-sm text-left transition-all active:scale-[0.99] ${
                      paymentMethod === 'stc-pay'
                        ? 'border-light-primary ring-2 ring-light-primary bg-brand-peach/50'
                        : 'border-light-outline-variant bg-light-surface-subtle hover:border-brand-border-accent'
                    }`}
                  >
                    <span className="inline-flex items-center gap-gutter-sm min-w-0">
                      <span className="material-symbols-rounded text-[22px] text-light-on-primary-container shrink-0" aria-hidden="true">
                        qr_code_2
                      </span>
                      <span className="font-title text-title-md text-light-on-surface">
                        STC Pay (Transfer + upload the screenshot)
                      </span>
                    </span>
                    <span
                      className={`w-5 h-5 rounded-full bg-light-surface inline-block shrink-0 ${
                        paymentMethod === 'stc-pay'
                          ? 'border-4 border-light-primary'
                          : 'border-2 border-light-outline'
                      }`}
                      aria-hidden="true"
                    />
                  </button>

                  <button
                    type="button"
                    role="radio"
                    aria-checked={paymentMethod === 'cash'}
                    onClick={() => setPaymentMethod('cash')}
                    className={`min-h-[54px] px-gutter-md py-gutter-sm rounded-md border flex items-center justify-between gap-gutter-sm text-left transition-all active:scale-[0.99] ${
                      paymentMethod === 'cash'
                        ? 'border-light-primary ring-2 ring-light-primary bg-brand-peach/50'
                        : 'border-light-outline-variant bg-light-surface-subtle hover:border-brand-border-accent'
                    }`}
                  >
                    <span className="inline-flex items-center gap-gutter-sm min-w-0">
                      <span className="material-symbols-rounded text-[22px] text-light-on-surface-variant shrink-0" aria-hidden="true">
                        payments
                      </span>
                      <span className="font-title text-title-md text-light-on-surface">
                        Cash (Pay your driver in cash at pickup)
                      </span>
                    </span>
                    <span
                      className={`w-5 h-5 rounded-full bg-light-surface inline-block shrink-0 ${
                        paymentMethod === 'cash'
                          ? 'border-4 border-light-primary'
                          : 'border-2 border-light-outline'
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                </div>
              </section>
            </div>

            {/* Right Column: Itemized Fare Breakdown & Continue CTA */}
            <section
              aria-label="Fare breakdown"
              className="lg:col-span-5 bg-light-surface border border-light-outline-variant rounded-lg p-gutter-lg shadow-sm flex flex-col gap-gutter-md lg:sticky lg:top-20"
            >
              <div className="flex flex-col gap-0.5">
                <span className="font-label text-label-sm uppercase text-light-on-primary-container">
                  FIXED FARE SUMMARY
                </span>
                <h2 className="font-headline text-headline-lg text-light-on-surface">
                  {isHomeToAirport ? 'Home → Airport' : 'Airport → Home'}
                </h2>
                <p className="font-body text-body-sm text-light-on-surface-variant truncate">
                  {terminal}
                </p>
              </div>

              <div className="flex flex-col gap-gutter-sm pt-gutter-xs border-t border-light-outline-variant">
                <div className="flex items-center justify-between gap-gutter-sm">
                  <span className="font-body text-body-md text-light-on-surface-variant">Base fare</span>
                  <span className="font-mono text-mono-md text-light-on-surface tabular-nums">
                    {AIRPORT_FARE.baseFare.toFixed(2)} SAR
                  </span>
                </div>
                <div className="flex items-center justify-between gap-gutter-sm">
                  <span className="font-body text-body-md text-light-on-surface-variant">
                    Service fee (3.75%)
                  </span>
                  <span className="font-mono text-mono-md text-light-on-surface tabular-nums">
                    {AIRPORT_FARE.serviceFee.toFixed(2)} SAR
                  </span>
                </div>
                <div className="flex items-center justify-between gap-gutter-sm">
                  <span className="font-body text-body-md text-light-on-surface-variant">
                    VAT (15%)
                  </span>
                  <span className="font-mono text-mono-md text-light-on-surface tabular-nums">
                    {AIRPORT_FARE.vat.toFixed(2)} SAR
                  </span>
                </div>
                <div className="flex items-center justify-between gap-gutter-sm pt-gutter-sm border-t border-light-outline-variant">
                  <span className="font-headline text-headline-lg text-light-on-surface font-bold">
                    TOTAL
                  </span>
                  <span className="font-headline text-headline-lg text-light-on-surface font-bold tabular-nums">
                    {AIRPORT_FARE.total.toFixed(2)} SAR
                  </span>
                </div>
              </div>

              <button
                type="submit"
                className="w-full min-h-[48px] px-gutter-xl py-gutter-md bg-light-primary text-light-on-primary rounded font-label text-label-lg inline-flex items-center justify-center gap-gutter-sm hover:bg-light-secondary hover:text-light-on-secondary transition-all active:scale-[0.98] whitespace-nowrap"
              >
                <span>Continue to payment</span>
                <span className="material-symbols-rounded text-[18px]" aria-hidden="true">
                  arrow_forward
                </span>
              </button>
            </section>
          </form>
        ) : (
          /* STEP 2 OF 2: Payment Execution & Confirmation */
          <div className="max-w-xl mx-auto flex flex-col gap-gutter-lg">
            <section className="bg-light-surface border border-light-outline-variant rounded-lg p-gutter-lg shadow-sm flex flex-col gap-gutter-md">
              <div className="flex items-center justify-between gap-gutter-sm">
                <span className="px-gutter-md py-1 bg-brand-peach border border-brand-border-accent text-light-on-primary-container rounded-full font-label text-label-md">
                  {isHomeToAirport ? 'Home → Airport' : 'Airport → Home'}
                </span>
                <span className="font-headline text-headline-lg text-light-on-surface tabular-nums font-bold">
                  {AIRPORT_FARE.total.toFixed(2)} SAR
                </span>
              </div>

              <div className="flex flex-col divide-y divide-light-outline-variant text-body-md">
                <div className="py-gutter-sm flex justify-between gap-gutter-sm">
                  <span className="text-light-on-surface-variant">Airport / Terminal</span>
                  <span className="font-title text-light-on-surface text-right">{terminal}</span>
                </div>
                <div className="py-gutter-sm flex justify-between gap-gutter-sm">
                  <span className="text-light-on-surface-variant">
                    {isHomeToAirport ? 'Pickup Address' : 'Drop-off Address'}
                  </span>
                  <span className="font-title text-light-on-surface text-right">{address}</span>
                </div>
                <div className="py-gutter-sm flex justify-between gap-gutter-sm">
                  <span className="text-light-on-surface-variant">Pickup Schedule</span>
                  <span className="font-mono text-light-on-surface text-right">
                    {pickupDateTime.replace('T', ' · ')}
                  </span>
                </div>
                <div className="py-gutter-sm flex justify-between gap-gutter-sm">
                  <span className="text-light-on-surface-variant">Passenger &amp; WhatsApp</span>
                  <span className="font-body text-light-on-surface text-right">
                    {passengerName} · {whatsapp}
                  </span>
                </div>
              </div>
            </section>

            {paymentMethod === 'stc-pay' ? (
              <section className="bg-light-surface border border-brand-border-accent rounded-lg p-gutter-lg shadow-sm flex flex-col gap-gutter-md">
                <div className="flex items-center gap-gutter-sm">
                  <span className="w-10 h-10 rounded-full bg-brand-peach text-light-on-primary-container inline-flex items-center justify-center shrink-0">
                    <span className="material-symbols-rounded text-[22px]" aria-hidden="true">
                      qr_code_2
                    </span>
                  </span>
                  <div>
                    <h2 className="font-headline text-title-md text-light-on-surface">
                      STC Pay Transfer &amp; Screenshot
                    </h2>
                    <p className="font-body text-body-sm text-light-on-surface-variant">
                      Transfer {AIRPORT_FARE.total.toFixed(2)} SAR and upload your payment receipt
                      screenshot below.
                    </p>
                  </div>
                </div>

                <div className="bg-brand-peach/70 border border-brand-border-accent rounded-md p-gutter-md flex flex-wrap items-center justify-between gap-gutter-sm">
                  <div>
                    <span className="font-label text-label-sm uppercase text-light-on-primary-container">
                      ALABIQ STC PAY ACCOUNT
                    </span>
                    <p className="font-mono text-title-md text-light-on-surface tabular-nums">
                      +966 55 900 4821
                    </p>
                    <p className="font-body text-body-sm text-light-on-surface-variant">
                      Alabiq
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      navigator.clipboard?.writeText('+966559004821').catch(() => {});
                      showToast('STC Pay number copied', 'success');
                    }}
                    className="min-h-[40px] px-gutter-md bg-light-surface border border-brand-border-accent rounded font-label text-label-md text-light-on-primary-container inline-flex items-center gap-1 hover:bg-brand-apricot active:scale-[0.97]"
                  >
                    <span className="material-symbols-rounded text-[16px]" aria-hidden="true">
                      content_copy
                    </span>
                    <span>Copy Number</span>
                  </button>
                </div>

                <input
                  ref={screenshotInputRef}
                  type="file"
                  accept=".png,.jpg,.jpeg,.pdf,image/png,image/jpeg,application/pdf"
                  onChange={handleScreenshotUpload}
                  className="hidden"
                />

                <button
                  type="button"
                  onClick={() => screenshotInputRef.current?.click()}
                  className={`w-full min-h-[56px] px-gutter-md py-gutter-md rounded-md border border-dashed flex items-center justify-center gap-gutter-sm transition-all active:scale-[0.98] ${
                    stcScreenshotName
                      ? 'bg-success-bg/70 border-success-text text-success-text'
                      : 'bg-light-surface-subtle border-brand-border-accent text-light-on-primary-container hover:bg-brand-peach'
                  }`}
                >
                  <span className="material-symbols-rounded text-[22px]" aria-hidden="true">
                    {stcScreenshotName ? 'check_circle' : 'upload_file'}
                  </span>
                  <span className="font-label text-label-md truncate">
                    {stcScreenshotName
                      ? `Screenshot attached: ${stcScreenshotName}`
                      : 'Upload STC Pay transfer screenshot (PNG, JPG, PDF)'}
                  </span>
                </button>
              </section>
            ) : (
              <section className="bg-light-surface border border-light-outline-variant rounded-lg p-gutter-lg shadow-sm flex items-start gap-gutter-md">
                <span className="w-11 h-11 rounded-full bg-brand-peach text-light-on-primary-container inline-flex items-center justify-center shrink-0">
                  <span className="material-symbols-rounded text-[22px]" aria-hidden="true">
                    payments
                  </span>
                </span>
                <div className="flex flex-col gap-1">
                  <h2 className="font-headline text-title-md text-light-on-surface">
                    Cash Payment at Pickup
                  </h2>
                  <p className="font-body text-body-md text-light-on-surface-variant">
                    Pay your assigned driver{' '}
                    <strong className="font-mono text-light-on-surface">
                      {AIRPORT_FARE.total.toFixed(2)} SAR
                    </strong>{' '}
                    in cash when they arrive at pickup.
                  </p>
                </div>
              </section>
            )}

            <div className="flex flex-col sm:flex-row gap-gutter-sm">
              <button
                type="button"
                onClick={() => setStep(1)}
                className="min-h-[48px] px-gutter-lg bg-light-surface border border-light-outline-variant text-light-on-surface rounded font-label text-label-lg inline-flex items-center justify-center gap-1.5 hover:bg-brand-peach active:scale-[0.97]"
              >
                <span className="material-symbols-rounded text-[18px]" aria-hidden="true">
                  arrow_back
                </span>
                <span>Edit Details</span>
              </button>

              <button
                type="button"
                onClick={handleConfirmBooking}
                className="flex-1 min-h-[48px] px-gutter-xl bg-light-primary text-light-on-primary rounded font-label text-label-lg inline-flex items-center justify-center gap-1.5 hover:bg-light-secondary hover:text-light-on-secondary transition-all active:scale-[0.98]"
              >
                <span className="material-symbols-rounded text-[20px]" aria-hidden="true">
                  flight_takeoff
                </span>
                <span>Confirm &amp; Book Airport Ride</span>
              </button>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};
