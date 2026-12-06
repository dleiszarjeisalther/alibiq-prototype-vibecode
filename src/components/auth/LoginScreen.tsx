import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { AlabiqLogo } from '../ui/AlabiqLogo';

export const LoginScreen: React.FC = () => {
  const { loginUser, navigate, openRegistration, showToast } = useApp();

  const [email, setEmail] = useState('jesar@alabiq.sa');
  const [password, setPassword] = useState('••••••••••');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) {
      showToast('Please enter your email address', 'danger');
      return;
    }
    loginUser(email);
  };

  return (
    <main className="min-h-screen w-full max-w-[440px] lg:max-w-5xl mx-auto bg-light-background px-gutter-lg py-gutter-xl flex flex-col lg:grid lg:grid-cols-12 justify-center items-center gap-gutter-xl">
      {/* Desktop Showcase Panel */}
      <aside className="hidden lg:flex lg:col-span-5 bg-brand-peach border border-brand-border-accent rounded-xl p-gutter-xl flex-col justify-between gap-gutter-xl self-stretch shadow-sm">
        <div className="flex flex-col gap-gutter-md">
          <AlabiqLogo onClick={() => navigate('landing')} className="max-w-[160px]" />
          <h2 className="font-display text-display-lg text-light-on-surface text-balance mt-gutter-sm">
            Fresh local kitchens, delivered live.
          </h2>
          <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
            Sign in to explore curated neighborhood restaurants, track live rider arrivals, or
            manage active dispatches.
          </p>
        </div>

        <div className="bg-light-surface border border-brand-border-accent/60 rounded-lg p-gutter-md flex flex-col gap-gutter-xs">
          <span className="font-label text-label-sm uppercase text-light-on-primary-container">
            INSTANT DEMO ACCESS
          </span>
          <p className="font-body text-body-sm text-light-on-surface-variant">
            Use the quick portal buttons to preview Customer ordering or Rider delivery dispatch.
          </p>
        </div>
      </aside>

      {/* Auth Form Column */}
      <div className="w-full lg:col-span-7 flex flex-col gap-gutter-lg">
        {/* Mobile Brand Header */}
        <header className="flex flex-col items-center text-center gap-gutter-sm lg:hidden">
          <AlabiqLogo onClick={() => navigate('landing')} className="max-w-[150px]" />
        </header>

        {/* Centered Auth Card */}
        <section
          aria-labelledby="login-title"
          className="bg-light-surface border border-light-outline-variant rounded-lg p-gutter-lg sm:p-gutter-xl shadow-sm flex flex-col gap-gutter-lg"
        >
          <div className="flex flex-col gap-gutter-xs">
            <div className="flex items-center justify-between gap-gutter-sm">
              <button
                type="button"
                onClick={() => navigate('landing')}
                className="min-h-[36px] px-gutter-sm -ml-gutter-sm rounded-full font-label text-label-md text-light-on-primary-container inline-flex items-center gap-1 hover:bg-brand-peach transition-all active:scale-[0.97] whitespace-nowrap"
              >
                <span className="material-symbols-rounded text-[18px]" aria-hidden="true">
                  arrow_back
                </span>
                <span>Back to home</span>
              </button>
              <span className="font-label text-label-sm uppercase text-light-on-primary-container">
                ALABIQ ACCOUNT
              </span>
            </div>
            <h1
              id="login-title"
              className="font-display text-display-lg-mobile lg:text-display-lg text-light-on-surface"
            >
              Log In
            </h1>
            <p className="font-body text-body-md text-light-on-surface-variant">
              Log in to continue your order.
            </p>
          </div>

          <form className="flex flex-col gap-gutter-md" onSubmit={handleSubmit}>
            {/* Email address */}
            <label className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md text-light-on-surface">Email address</span>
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
                  placeholder="you@alabiq.sa"
                  inputMode="email"
                  autoComplete="email"
                  className="w-full min-h-[44px] pl-10 pr-gutter-md py-gutter-sm bg-light-surface-input border border-light-outline-variant rounded-sm font-body text-body-lg text-light-on-surface placeholder:text-light-on-surface-variant focus:outline-none focus:border-brand-orange-deep focus:ring-1 focus:ring-brand-orange-deep"
                />
              </div>
            </label>

            {/* Password + Forgot password? */}
            <div className="flex flex-col gap-gutter-xs">
              <div className="flex items-center justify-between gap-gutter-sm">
                <label
                  htmlFor="login-password"
                  className="font-label text-label-md text-light-on-surface"
                >
                  Password
                </label>
                <button
                  type="button"
                  onClick={() =>
                    showToast('Password reset link sent to your email address', 'success')
                  }
                  className="min-h-[36px] inline-flex items-center gap-1 font-label text-label-md text-light-on-primary-container hover:underline whitespace-nowrap"
                >
                  <span className="material-symbols-rounded text-[16px]" aria-hidden="true">
                    lock_reset
                  </span>
                  <span>Forgot password?</span>
                </button>
              </div>
              <div className="relative flex items-center">
                <span
                  className="material-symbols-rounded text-light-on-surface-variant text-[20px] absolute left-gutter-md pointer-events-none"
                  aria-hidden="true"
                >
                  lock
                </span>
                <input
                  id="login-password"
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  autoComplete="current-password"
                  className="w-full min-h-[44px] pl-10 pr-12 py-gutter-sm bg-light-surface-input border border-light-outline-variant rounded-sm font-body text-body-lg text-light-on-surface placeholder:text-light-on-surface-variant focus:outline-none focus:border-brand-orange-deep focus:ring-1 focus:ring-brand-orange-deep"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className="absolute right-0 w-[44px] h-[44px] inline-flex items-center justify-center text-light-on-surface-variant hover:text-light-on-surface"
                >
                  <span className="material-symbols-rounded text-[20px]" aria-hidden="true">
                    {showPassword ? 'visibility_off' : 'visibility'}
                  </span>
                </button>
              </div>
            </div>

            {/* Remember me toggle */}
            <div className="flex items-center justify-between min-h-[44px]">
              <label
                htmlFor="remember-toggle"
                className="font-body text-body-md text-light-on-surface cursor-pointer"
              >
                Remember me
              </label>
              <button
                id="remember-toggle"
                type="button"
                role="switch"
                aria-checked={rememberMe}
                aria-label="Remember me"
                onClick={() => setRememberMe((v) => !v)}
                className={`w-12 h-7 rounded-full p-1 flex items-center transition-colors duration-state-change shrink-0 ${
                  rememberMe ? 'bg-light-primary justify-end' : 'bg-light-outline justify-start'
                }`}
              >
                <span className="w-5 h-5 bg-light-surface rounded-full shadow-sm inline-flex items-center justify-center">
                  <span
                    className={`material-symbols-rounded text-[13px] ${
                      rememberMe ? 'text-light-primary' : 'text-light-on-surface-variant'
                    }`}
                    aria-hidden="true"
                  >
                    {rememberMe ? 'check' : 'close'}
                  </span>
                </span>
              </button>
            </div>

            {/* Log In CTA */}
            <button
              type="submit"
              className="w-full min-h-[48px] px-gutter-xl py-gutter-md bg-light-primary text-light-on-primary rounded font-label text-label-lg inline-flex items-center justify-center gap-gutter-xs transition-all duration-state-change hover:bg-light-secondary hover:text-light-on-secondary active:scale-[0.98] whitespace-nowrap"
            >
              <span className="material-symbols-rounded text-[20px]" aria-hidden="true">
                login
              </span>
              <span>Log In</span>
            </button>
          </form>

          {/* Divider */}
          <div className="flex items-center gap-gutter-md">
            <div className="flex-1 h-px bg-light-outline-variant" />
            <span className="font-label text-label-md text-light-on-surface-variant">or</span>
            <div className="flex-1 h-px bg-light-outline-variant" />
          </div>

          {/* Sign in with Apple */}
          <button
            type="button"
            onClick={() => loginUser('jesar@alabiq.sa', 'customer')}
            className="w-full min-h-[48px] px-gutter-xl py-gutter-md bg-light-on-background text-light-surface rounded font-label text-label-lg inline-flex items-center justify-center gap-gutter-sm transition-all duration-state-change hover:opacity-90 active:scale-[0.98] whitespace-nowrap"
          >
            <span className="material-symbols-rounded text-[20px]" aria-hidden="true">
              smartphone
            </span>
            <span>Sign in with Apple</span>
          </button>

          {/* Quick Portal Access for Testing Customer & Rider Flows */}
          <div className="flex flex-wrap sm:flex-nowrap gap-gutter-sm pt-gutter-xs">
            <button
              type="button"
              onClick={() => loginUser('jesar@alabiq.sa', 'customer')}
              className="flex-1 min-w-[132px] min-h-[44px] px-gutter-sm bg-brand-peach border border-brand-border-accent rounded font-label text-label-md text-light-on-primary-container inline-flex items-center justify-center gap-gutter-xs hover:bg-brand-apricot transition-all duration-state-change whitespace-nowrap active:scale-[0.97]"
            >
              <span className="material-symbols-rounded text-[18px]" aria-hidden="true">
                person
              </span>
              <span>Customer Demo</span>
            </button>
            <button
              type="button"
              onClick={() => loginUser('dle@gmail.com', 'rider')}
              className="flex-1 min-w-[132px] min-h-[44px] px-gutter-sm bg-light-surface-subtle border border-light-outline-variant rounded font-label text-label-md text-light-on-surface inline-flex items-center justify-center gap-gutter-xs hover:bg-brand-peach transition-all duration-state-change whitespace-nowrap active:scale-[0.97]"
            >
              <span className="material-symbols-rounded text-[18px]" aria-hidden="true">
                two_wheeler
              </span>
              <span>Rider Demo</span>
            </button>
          </div>

          {/* Footer Cross-Link */}
          <p className="font-body text-body-md text-light-on-surface-variant text-center">
            New to Alabiq?{' '}
            <button
              type="button"
              onClick={() => openRegistration('customer')}
              className="min-h-[36px] px-1 inline-flex items-center gap-1 font-label text-label-lg text-light-on-primary-container hover:underline whitespace-nowrap"
            >
              <span className="material-symbols-rounded text-[18px]" aria-hidden="true">
                person_add
              </span>
              <span>Create an account</span>
            </button>
          </p>
        </section>
      </div>
    </main>
  );
};
