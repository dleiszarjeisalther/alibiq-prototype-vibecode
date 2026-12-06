import React, { useEffect, useState } from 'react';
import { useApp } from '../../context/AppContext';
import { UserRole } from '../../types/alabiq';
import { AlabiqLogo } from '../ui/AlabiqLogo';

const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

const DAYS = Array.from({ length: 31 }, (_, i) => String(i + 1).padStart(2, '0'));
const YEARS = Array.from({ length: 65 }, (_, i) => String(2008 - i));

export const RegisterScreen: React.FC = () => {
  const { registerAccount, registerRolePreset, navigate, showToast } = useApp();

  const [step, setStep] = useState<1 | 2 | 3>(1);

  // Step 1 — respects role preset (e.g., "Register as a Rider / Driver →" from Landing Page)
  const [accountType, setAccountType] = useState<UserRole>(registerRolePreset);

  useEffect(() => {
    setAccountType(registerRolePreset);
  }, [registerRolePreset]);

  // Step 2
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [countryCode, setCountryCode] = useState('+966');
  const [mobileNumber, setMobileNumber] = useState('');
  const [whatsappSameAsMobile, setWhatsappSameAsMobile] = useState(true);
  const [whatsappCode, setWhatsappCode] = useState('+966');
  const [whatsappNumber, setWhatsappNumber] = useState('');
  const [dobMonth, setDobMonth] = useState('January');
  const [dobDay, setDobDay] = useState('15');
  const [dobYear, setDobYear] = useState('1996');
  const [gender, setGender] = useState('Male');

  // Step 3
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPw, setShowPw] = useState(false);
  const [showConfirmPw, setShowConfirmPw] = useState(false);

  // Driver conditional fields
  const [nationalId, setNationalId] = useState('');
  const [vehicleType, setVehicleType] = useState('Sedan');
  const [vehiclePlate, setVehiclePlate] = useState('');
  const [agreedTerms, setAgreedTerms] = useState(false);

  const hasMin8Chars = password.length >= 8;
  const hasNumOrSpecial = /[0-9!@#$%^&*(),.?":{}|<>_\-+=]/.test(password);

  const handlePreviousStep = () => {
    if (step === 1) {
      navigate('landing');
    } else {
      setStep((s) => (s === 3 ? 2 : 1));
    }
  };

  const handleContinueStep2 = () => {
    if (!firstName.trim() || !lastName.trim()) {
      showToast('Please enter both your first name and last name', 'danger');
      return;
    }
    if (mobileNumber.replace(/\D/g, '').length < 8) {
      showToast('Please enter a valid mobile number (e.g., 5XXXXXXXX)', 'danger');
      return;
    }
    if (!whatsappSameAsMobile && whatsappNumber.replace(/\D/g, '').length < 8) {
      showToast('Please enter a valid WhatsApp number', 'danger');
      return;
    }
    setStep(3);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !email.includes('@')) {
      showToast('Please enter a valid email address', 'danger');
      return;
    }
    if (!hasMin8Chars || !hasNumOrSpecial) {
      showToast('Password must meet all security checklist requirements', 'danger');
      return;
    }
    if (password !== confirmPassword) {
      showToast('Passwords do not match', 'danger');
      return;
    }
    if (accountType === 'rider') {
      if (nationalId.replace(/\D/g, '').length !== 10) {
        showToast('Please enter a valid 10-digit National ID / Iqama', 'danger');
        return;
      }
      if (!vehiclePlate.trim()) {
        showToast('Please enter your vehicle plate number (e.g., ABC 1234)', 'danger');
        return;
      }
    }
    if (!agreedTerms) {
      showToast("Please agree to Alabiq's Terms of Service and Privacy Policy", 'danger');
      return;
    }

    const formattedMobile = `${countryCode} ${mobileNumber.trim()}`;
    const formattedWhatsapp = whatsappSameAsMobile
      ? formattedMobile
      : `${whatsappCode} ${whatsappNumber.trim()}`;

    registerAccount({
      role: accountType,
      firstName: firstName.trim(),
      lastName: lastName.trim(),
      mobile: formattedMobile,
      whatsapp: formattedWhatsapp,
      dob: `${dobMonth} ${dobDay}, ${dobYear}`,
      gender,
      email: email.trim(),
      nationalId: accountType === 'rider' ? nationalId.trim() : undefined,
      vehicleType: accountType === 'rider' ? vehicleType : undefined,
      plateNumber: accountType === 'rider' ? vehiclePlate.trim().toUpperCase() : undefined,
    });
  };

  const steps: Array<{ num: 1 | 2 | 3; label: string }> = [
    { num: 1, label: '1. Account type' },
    { num: 2, label: '2. Personal info' },
    { num: 3, label: '3. Create login' },
  ];

  return (
    <main className="min-h-screen w-full max-w-[480px] lg:max-w-5xl mx-auto bg-light-background px-gutter-lg py-gutter-xl flex flex-col lg:grid lg:grid-cols-12 justify-center items-start gap-gutter-xl">
      {/* Desktop Showcase Panel */}
      <aside className="hidden lg:flex lg:col-span-5 bg-brand-peach border border-brand-border-accent rounded-xl p-gutter-xl flex-col justify-between gap-gutter-xl self-stretch shadow-sm">
        <div className="flex flex-col gap-gutter-md">
          <AlabiqLogo onClick={() => navigate('landing')} className="max-w-[160px]" />
          <h2 className="font-display text-display-lg text-light-on-surface text-balance mt-gutter-sm">
            Join Alabiq’s connected food, stores, and airport pick &amp; drop marketplace.
          </h2>
          <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
            Order from multiple restaurants, shop local groceries &amp; pharmacies, book King Khalid
            Airport Pick &amp; Drop rides, or partner as a verified Alabiq driver.
          </p>
        </div>

        <div className="flex flex-col gap-gutter-sm">
          <div className="bg-light-surface border border-brand-border-accent/60 rounded-lg p-gutter-md flex items-center gap-gutter-sm">
            <span className="w-10 h-10 rounded-full bg-brand-apricot text-light-on-primary-container inline-flex items-center justify-center shrink-0">
              <span className="material-symbols-rounded text-[20px]" aria-hidden="true">
                verified
              </span>
            </span>
            <p className="font-body text-body-sm text-light-on-surface-variant">
              Transparent SAR fares, live driver tracking, and 6-document partner verification.
            </p>
          </div>
        </div>
      </aside>

      {/* Main Registration Card */}
      <div className="w-full lg:col-span-7 flex flex-col gap-gutter-md">
        <header className="flex items-center justify-between lg:hidden">
          <AlabiqLogo onClick={() => navigate('landing')} className="max-w-[140px]" />
        </header>

        <section
          aria-labelledby="register-title"
          className="bg-light-surface border border-light-outline-variant rounded-xl p-gutter-lg sm:p-gutter-xl shadow-sm flex flex-col gap-gutter-lg"
        >
          {/* Header with Previous Step & Title */}
          <div className="flex flex-col gap-gutter-sm">
            <div className="flex items-center justify-between gap-gutter-sm">
              <button
                type="button"
                onClick={handlePreviousStep}
                className="min-h-[40px] px-gutter-sm -ml-gutter-sm rounded-full font-label text-label-md text-light-on-primary-container inline-flex items-center gap-1 hover:bg-brand-peach transition-all active:scale-[0.97] whitespace-nowrap"
              >
                <span className="material-symbols-rounded text-[18px]" aria-hidden="true">
                  arrow_back
                </span>
                <span>Previous step</span>
              </button>
              <span className="font-label text-label-sm uppercase text-light-on-surface-variant tabular-nums">
                Step {step} of 3
              </span>
            </div>

            <h1
              id="register-title"
              className="font-display text-display-lg-mobile lg:text-display-lg text-light-on-surface"
            >
              Create account
            </h1>

            {/* 3-Step Horizontal Progress Stepper */}
            <nav aria-label="Registration steps" className="grid grid-cols-3 gap-gutter-xs pt-gutter-xs">
              {steps.map((s) => {
                const isCurrent = step === s.num;
                const isDone = step > s.num;
                return (
                  <button
                    key={s.num}
                    type="button"
                    disabled={!isDone}
                    onClick={() => {
                      if (isDone) setStep(s.num);
                    }}
                    className={`min-h-[40px] px-gutter-xs py-1.5 rounded-md border text-left flex items-center gap-1.5 transition-all ${
                      isCurrent
                        ? 'bg-brand-peach border-brand-orange text-light-on-primary-container'
                        : isDone
                        ? 'bg-success-bg/70 border-success-text/30 text-success-text hover:bg-success-bg'
                        : 'bg-light-surface-subtle border-light-outline-variant text-light-on-surface-variant'
                    }`}
                  >
                    <span
                      className="material-symbols-rounded text-[15px] shrink-0"
                      aria-hidden="true"
                    >
                      {isDone ? 'check_circle' : isCurrent ? 'radio_button_checked' : 'circle'}
                    </span>
                    <span className="font-label text-[11px] sm:text-label-sm truncate">
                      {s.label}
                    </span>
                  </button>
                );
              })}
            </nav>
          </div>

          {/* STEP 1: Account Type */}
          {step === 1 && (
            <div className="flex flex-col gap-gutter-md">
              <div role="radiogroup" aria-label="Account type" className="flex flex-col gap-gutter-sm">
                <button
                  type="button"
                  role="radio"
                  aria-checked={accountType === 'customer'}
                  onClick={() => setAccountType('customer')}
                  className={`w-full p-gutter-lg rounded-lg border text-left flex items-start gap-gutter-md transition-all duration-state-change active:scale-[0.99] ${
                    accountType === 'customer'
                      ? 'bg-brand-peach/70 border-brand-orange ring-2 ring-brand-orange'
                      : 'bg-light-surface-subtle border-light-outline-variant hover:border-brand-border-accent'
                  }`}
                >
                  <span
                    className={`w-11 h-11 rounded-full inline-flex items-center justify-center shrink-0 ${
                      accountType === 'customer'
                        ? 'bg-light-primary text-light-on-primary'
                        : 'bg-brand-apricot text-light-on-primary-container'
                    }`}
                  >
                    <span className="material-symbols-rounded text-[22px]" aria-hidden="true">
                      person
                    </span>
                  </span>
                  <div className="flex-1 min-w-0">
                    <p className="font-title text-title-md text-light-on-surface">Customer</p>
                    <p className="font-body text-body-md text-light-on-surface-variant mt-0.5">
                      Order food, shop stores &amp; book airport rides
                    </p>
                  </div>
                  <span
                    className={`material-symbols-rounded text-[22px] shrink-0 ${
                      accountType === 'customer'
                        ? 'filled text-light-primary'
                        : 'text-light-outline'
                    }`}
                    aria-hidden="true"
                  >
                    {accountType === 'customer' ? 'check_circle' : 'radio_button_unchecked'}
                  </span>
                </button>

                <button
                  type="button"
                  role="radio"
                  aria-checked={accountType === 'rider'}
                  onClick={() => setAccountType('rider')}
                  className={`w-full p-gutter-lg rounded-lg border text-left flex items-start gap-gutter-md transition-all duration-state-change active:scale-[0.99] ${
                    accountType === 'rider'
                      ? 'bg-brand-peach/70 border-brand-orange ring-2 ring-brand-orange'
                      : 'bg-light-surface-subtle border-light-outline-variant hover:border-brand-border-accent'
                  }`}
                >
                  <span
                    className={`w-11 h-11 rounded-full inline-flex items-center justify-center shrink-0 ${
                      accountType === 'rider'
                        ? 'bg-light-primary text-light-on-primary'
                        : 'bg-brand-apricot text-light-on-primary-container'
                    }`}
                  >
                    <span className="material-symbols-rounded text-[22px]" aria-hidden="true">
                      two_wheeler
                    </span>
                  </span>
                  <div className="flex-1 min-w-0">
                    <p className="font-title text-title-md text-light-on-surface">
                      Rider / Driver
                    </p>
                    <p className="font-body text-body-md text-light-on-surface-variant mt-0.5">
                      Deliver orders &amp; fulfill airport pick &amp; drop
                    </p>
                  </div>
                  <span
                    className={`material-symbols-rounded text-[22px] shrink-0 ${
                      accountType === 'rider'
                        ? 'filled text-light-primary'
                        : 'text-light-outline'
                    }`}
                    aria-hidden="true"
                  >
                    {accountType === 'rider' ? 'check_circle' : 'radio_button_unchecked'}
                  </span>
                </button>
              </div>

              <button
                type="button"
                onClick={() => setStep(2)}
                className="w-full min-h-[48px] px-gutter-xl py-gutter-md bg-light-primary text-light-on-primary rounded font-label text-label-lg inline-flex items-center justify-center gap-gutter-xs hover:bg-light-secondary hover:text-light-on-secondary transition-all duration-state-change active:scale-[0.98] whitespace-nowrap"
              >
                <span>Continue</span>
                <span className="material-symbols-rounded text-[18px]" aria-hidden="true">
                  arrow_forward
                </span>
              </button>
            </div>
          )}

          {/* STEP 2: Personal Info */}
          {step === 2 && (
            <div className="flex flex-col gap-gutter-md">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                <label className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-sm uppercase text-light-on-surface">
                    FIRST NAME *
                  </span>
                  <input
                    type="text"
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    placeholder="Ahmed"
                    autoComplete="given-name"
                    className="w-full min-h-[44px] px-gutter-md py-gutter-sm bg-light-surface-input border border-light-outline-variant rounded-sm font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:outline-none focus:border-brand-orange-deep"
                  />
                </label>

                <label className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-sm uppercase text-light-on-surface">
                    LAST NAME *
                  </span>
                  <input
                    type="text"
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                    placeholder="Al-Rashid"
                    autoComplete="family-name"
                    className="w-full min-h-[44px] px-gutter-md py-gutter-sm bg-light-surface-input border border-light-outline-variant rounded-sm font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:outline-none focus:border-brand-orange-deep"
                  />
                </label>
              </div>

              {/* Mobile Number with +966 SA selector */}
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-sm uppercase text-light-on-surface">
                  MOBILE NUMBER *
                </span>
                <div className="flex items-center gap-gutter-xs">
                  <select
                    aria-label="Country dialing code"
                    value={countryCode}
                    onChange={(e) => setCountryCode(e.target.value)}
                    className="min-h-[44px] px-gutter-sm bg-light-surface-input border border-light-outline-variant rounded-sm font-label text-label-md text-light-on-surface focus:outline-none focus:border-brand-orange-deep shrink-0"
                  >
                    <option value="+966">+966 SA</option>
                    <option value="+971">+971 AE</option>
                    <option value="+973">+973 BH</option>
                  </select>
                  <input
                    type="tel"
                    inputMode="numeric"
                    value={mobileNumber}
                    onChange={(e) => setMobileNumber(e.target.value)}
                    placeholder="5XXXXXXXX"
                    className="flex-1 min-w-0 min-h-[44px] px-gutter-md py-gutter-sm bg-light-surface-input border border-light-outline-variant rounded-sm font-mono text-mono-md text-light-on-surface placeholder:text-light-on-surface-variant focus:outline-none focus:border-brand-orange-deep"
                  />
                </div>
              </div>

              {/* WhatsApp same as mobile checkbox */}
              <label className="flex items-center gap-gutter-sm min-h-[40px] cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={whatsappSameAsMobile}
                  onChange={(e) => setWhatsappSameAsMobile(e.target.checked)}
                  className="w-4 h-4 accent-[#F97316] rounded shrink-0"
                />
                <span className="font-body text-body-md text-light-on-surface">
                  WhatsApp is the same as mobile number
                </span>
              </label>

              {!whatsappSameAsMobile && (
                <div className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-sm uppercase text-light-on-surface">
                    WHATSAPP NUMBER *
                  </span>
                  <div className="flex items-center gap-gutter-xs">
                    <select
                      aria-label="WhatsApp country dialing code"
                      value={whatsappCode}
                      onChange={(e) => setWhatsappCode(e.target.value)}
                      className="min-h-[44px] px-gutter-sm bg-light-surface-input border border-light-outline-variant rounded-sm font-label text-label-md text-light-on-surface focus:outline-none focus:border-brand-orange-deep shrink-0"
                    >
                      <option value="+966">+966 SA</option>
                      <option value="+971">+971 AE</option>
                      <option value="+973">+973 BH</option>
                    </select>
                    <input
                      type="tel"
                      inputMode="numeric"
                      value={whatsappNumber}
                      onChange={(e) => setWhatsappNumber(e.target.value)}
                      placeholder="5XXXXXXXX"
                      className="flex-1 min-w-0 min-h-[44px] px-gutter-md py-gutter-sm bg-light-surface-input border border-light-outline-variant rounded-sm font-mono text-mono-md text-light-on-surface placeholder:text-light-on-surface-variant focus:outline-none focus:border-brand-orange-deep"
                    />
                  </div>
                </div>
              )}

              {/* Date of Birth */}
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-sm uppercase text-light-on-surface">
                  DATE OF BIRTH *
                </span>
                <div className="grid grid-cols-3 gap-gutter-xs">
                  <select
                    aria-label="Birth month"
                    value={dobMonth}
                    onChange={(e) => setDobMonth(e.target.value)}
                    className="min-h-[44px] px-gutter-sm bg-light-surface-input border border-light-outline-variant rounded-sm font-body text-body-md text-light-on-surface focus:outline-none focus:border-brand-orange-deep"
                  >
                    {MONTHS.map((m) => (
                      <option key={m} value={m}>
                        {m}
                      </option>
                    ))}
                  </select>
                  <select
                    aria-label="Birth day"
                    value={dobDay}
                    onChange={(e) => setDobDay(e.target.value)}
                    className="min-h-[44px] px-gutter-sm bg-light-surface-input border border-light-outline-variant rounded-sm font-body text-body-md text-light-on-surface focus:outline-none focus:border-brand-orange-deep"
                  >
                    {DAYS.map((d) => (
                      <option key={d} value={d}>
                        {d}
                      </option>
                    ))}
                  </select>
                  <select
                    aria-label="Birth year"
                    value={dobYear}
                    onChange={(e) => setDobYear(e.target.value)}
                    className="min-h-[44px] px-gutter-sm bg-light-surface-input border border-light-outline-variant rounded-sm font-body text-body-md text-light-on-surface focus:outline-none focus:border-brand-orange-deep"
                  >
                    {YEARS.map((y) => (
                      <option key={y} value={y}>
                        {y}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Gender */}
              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-sm uppercase text-light-on-surface">
                  GENDER *
                </span>
                <select
                  value={gender}
                  onChange={(e) => setGender(e.target.value)}
                  className="w-full min-h-[44px] px-gutter-md bg-light-surface-input border border-light-outline-variant rounded-sm font-body text-body-md text-light-on-surface focus:outline-none focus:border-brand-orange-deep"
                >
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Prefer not to say">Prefer not to say</option>
                </select>
              </label>

              <button
                type="button"
                onClick={handleContinueStep2}
                className="w-full min-h-[48px] mt-gutter-xs px-gutter-xl py-gutter-md bg-light-primary text-light-on-primary rounded font-label text-label-lg inline-flex items-center justify-center gap-gutter-xs hover:bg-light-secondary hover:text-light-on-secondary transition-all duration-state-change active:scale-[0.98] whitespace-nowrap"
              >
                <span>Continue</span>
                <span className="material-symbols-rounded text-[18px]" aria-hidden="true">
                  arrow_forward
                </span>
              </button>
            </div>
          )}

          {/* STEP 3: Create Login */}
          {step === 3 && (
            <form className="flex flex-col gap-gutter-md" onSubmit={handleSubmit}>
              <div className="flex flex-col gap-gutter-sm">
                <span className="font-label text-label-sm uppercase text-light-on-primary-container">
                  ACCOUNT CREDENTIALS
                </span>

                <label className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-sm uppercase text-light-on-surface">
                    EMAIL ADDRESS *
                  </span>
                  <div className="relative flex items-center">
                    <span
                      className="material-symbols-rounded text-light-on-surface-variant text-[20px] absolute left-gutter-md pointer-events-none"
                      aria-hidden="true"
                    >
                      mail
                    </span>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="ahmed@alabiq.sa"
                      inputMode="email"
                      autoComplete="email"
                      className="w-full min-h-[44px] pl-10 pr-gutter-md py-gutter-sm bg-light-surface-input border border-light-outline-variant rounded-sm font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:outline-none focus:border-brand-orange-deep"
                    />
                  </div>
                </label>

                <div className="flex flex-col gap-gutter-xs">
                  <label
                    htmlFor="reg-password"
                    className="font-label text-label-sm uppercase text-light-on-surface"
                  >
                    PASSWORD *
                  </label>
                  <div className="relative flex items-center">
                    <span
                      className="material-symbols-rounded text-light-on-surface-variant text-[20px] absolute left-gutter-md pointer-events-none"
                      aria-hidden="true"
                    >
                      lock
                    </span>
                    <input
                      id="reg-password"
                      type={showPw ? 'text' : 'password'}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Create a strong password"
                      autoComplete="new-password"
                      className="w-full min-h-[44px] pl-10 pr-12 py-gutter-sm bg-light-surface-input border border-light-outline-variant rounded-sm font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:outline-none focus:border-brand-orange-deep"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPw((v) => !v)}
                      aria-label={showPw ? 'Hide password' : 'Show password'}
                      className="absolute right-0 w-[44px] h-[44px] inline-flex items-center justify-center text-light-on-surface-variant hover:text-light-on-surface"
                    >
                      <span className="material-symbols-rounded text-[20px]" aria-hidden="true">
                        {showPw ? 'visibility_off' : 'visibility'}
                      </span>
                    </button>
                  </div>

                  {/* Live Password Checklist */}
                  <div className="bg-light-surface-subtle border border-light-outline-variant rounded-sm px-gutter-md py-gutter-sm flex flex-col gap-1">
                    <div
                      className={`flex items-center gap-1.5 font-label text-label-sm ${
                        hasMin8Chars ? 'text-success-text' : 'text-light-on-surface-variant'
                      }`}
                    >
                      <span className="material-symbols-rounded text-[15px]" aria-hidden="true">
                        {hasMin8Chars ? 'check_circle' : 'radio_button_unchecked'}
                      </span>
                      <span>Minimum 8 characters</span>
                    </div>
                    <div
                      className={`flex items-center gap-1.5 font-label text-label-sm ${
                        hasNumOrSpecial ? 'text-success-text' : 'text-light-on-surface-variant'
                      }`}
                    >
                      <span className="material-symbols-rounded text-[15px]" aria-hidden="true">
                        {hasNumOrSpecial ? 'check_circle' : 'radio_button_unchecked'}
                      </span>
                      <span>At least 1 number or special character</span>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col gap-gutter-xs">
                  <label
                    htmlFor="reg-confirm-password"
                    className="font-label text-label-sm uppercase text-light-on-surface"
                  >
                    CONFIRM PASSWORD *
                  </label>
                  <div className="relative flex items-center">
                    <span
                      className="material-symbols-rounded text-light-on-surface-variant text-[20px] absolute left-gutter-md pointer-events-none"
                      aria-hidden="true"
                    >
                      lock
                    </span>
                    <input
                      id="reg-confirm-password"
                      type={showConfirmPw ? 'text' : 'password'}
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      placeholder="Re-enter your password"
                      autoComplete="new-password"
                      className="w-full min-h-[44px] pl-10 pr-12 py-gutter-sm bg-light-surface-input border border-light-outline-variant rounded-sm font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:outline-none focus:border-brand-orange-deep"
                    />
                    <button
                      type="button"
                      onClick={() => setShowConfirmPw((v) => !v)}
                      aria-label={showConfirmPw ? 'Hide confirm password' : 'Show confirm password'}
                      className="absolute right-0 w-[44px] h-[44px] inline-flex items-center justify-center text-light-on-surface-variant hover:text-light-on-surface"
                    >
                      <span className="material-symbols-rounded text-[20px]" aria-hidden="true">
                        {showConfirmPw ? 'visibility_off' : 'visibility'}
                      </span>
                    </button>
                  </div>
                </div>
              </div>

              {/* Conditional Driver Information */}
              {accountType === 'rider' && (
                <div className="bg-brand-peach/65 border border-brand-border-accent rounded-lg p-gutter-md flex flex-col gap-gutter-sm">
                  <span className="font-label text-label-sm uppercase text-light-on-primary-container">
                    DRIVER INFORMATION
                  </span>

                  <label className="flex flex-col gap-gutter-xs">
                    <span className="font-label text-label-sm uppercase text-light-on-surface">
                      NATIONAL ID / IQAMA *
                    </span>
                    <input
                      type="text"
                      inputMode="numeric"
                      maxLength={10}
                      value={nationalId}
                      onChange={(e) => setNationalId(e.target.value.replace(/\D/g, ''))}
                      placeholder="10-digit ID number"
                      className="w-full min-h-[44px] px-gutter-md py-gutter-sm bg-light-surface border border-light-outline-variant rounded-sm font-mono text-mono-md text-light-on-surface placeholder:text-light-on-surface-variant focus:outline-none focus:border-brand-orange-deep"
                    />
                  </label>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-sm">
                    <label className="flex flex-col gap-gutter-xs">
                      <span className="font-label text-label-sm uppercase text-light-on-surface">
                        VEHICLE TYPE *
                      </span>
                      <select
                        value={vehicleType}
                        onChange={(e) => setVehicleType(e.target.value)}
                        className="w-full min-h-[44px] px-gutter-md bg-light-surface border border-light-outline-variant rounded-sm font-body text-body-md text-light-on-surface focus:outline-none focus:border-brand-orange-deep"
                      >
                        <option value="Sedan">Sedan</option>
                        <option value="Family SUV">Family SUV</option>
                        <option value="Executive">Executive</option>
                        <option value="Motorcycle">Motorcycle</option>
                      </select>
                    </label>

                    <label className="flex flex-col gap-gutter-xs">
                      <span className="font-label text-label-sm uppercase text-light-on-surface">
                        VEHICLE PLATE *
                      </span>
                      <input
                        type="text"
                        value={vehiclePlate}
                        onChange={(e) => setVehiclePlate(e.target.value)}
                        placeholder="ABC 1234"
                        className="w-full min-h-[44px] px-gutter-md py-gutter-sm bg-light-surface border border-light-outline-variant rounded-sm font-mono text-mono-md text-light-on-surface uppercase placeholder:text-light-on-surface-variant focus:outline-none focus:border-brand-orange-deep"
                      />
                    </label>
                  </div>

                  <p className="font-body text-body-sm text-light-on-primary-container flex items-start gap-1.5 pt-1">
                    <span className="material-symbols-rounded text-[18px] shrink-0" aria-hidden="true">
                      info
                    </span>
                    <span>Driver accounts require admin approval before you can accept rides.</span>
                  </p>
                </div>
              )}

              {/* Terms & Privacy Consent */}
              <label className="flex items-start gap-gutter-sm min-h-[40px] cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={agreedTerms}
                  onChange={(e) => setAgreedTerms(e.target.checked)}
                  className="w-4 h-4 mt-0.5 accent-[#F97316] rounded shrink-0"
                />
                <span className="font-body text-body-md text-light-on-surface">
                  I agree to Alabiq&apos;s Terms of Service and Privacy Policy
                </span>
              </label>

              <button
                type="submit"
                className="w-full min-h-[48px] px-gutter-xl py-gutter-md bg-light-primary text-light-on-primary rounded font-label text-label-lg inline-flex items-center justify-center gap-gutter-xs transition-all duration-state-change hover:bg-light-secondary hover:text-light-on-secondary active:scale-[0.98] whitespace-nowrap"
              >
                <span className="material-symbols-rounded text-[20px]" aria-hidden="true">
                  person_add
                </span>
                <span>Create account</span>
              </button>
            </form>
          )}

          {/* Footer Cross-Link */}
          <p className="font-body text-body-md text-light-on-surface-variant text-center pt-gutter-xs border-t border-light-outline-variant">
            Already have an account?{' '}
            <button
              type="button"
              onClick={() => navigate('login')}
              className="min-h-[36px] px-1 inline-flex items-center gap-1 font-label text-label-lg text-light-on-primary-container hover:underline whitespace-nowrap"
            >
              <span className="material-symbols-rounded text-[18px]" aria-hidden="true">
                login
              </span>
              <span>Sign in</span>
            </button>
          </p>
        </section>
      </div>
    </main>
  );
};
