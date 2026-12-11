import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AlertCircle, ArrowLeft, Eye, EyeOff, Info, Lock, Mail } from 'lucide-react';
import { VeloraLogo } from '@/components/brand/VeloraLogo';
import { ImageWithFallback } from '@/components/common/ImageWithFallback';
import { useAuth } from '@/context/AuthContext';
import { useToast } from '@/context/ToastContext';

export const LoginPage: React.FC = () => {
  const { signIn, signInAsDemoPreview, requestPasswordReset } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState('');
  const [fieldErrors, setFieldErrors] = useState<{ email?: string; password?: string }>({});

  const [showResetModal, setShowResetModal] = useState(false);
  const [resetEmail, setResetEmail] = useState('');
  const [resetStatus, setResetStatus] = useState('');

  const validate = (): boolean => {
    const next: { email?: string; password?: string } = {};
    if (!email.trim()) {
      next.email = 'Email address is required.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())) {
      next.email = 'Please enter a valid email address.';
    }

    if (!password) {
      next.password = 'Password is required.';
    } else if (password.length < 6) {
      next.password = 'Password must be at least 6 characters.';
    }

    setFieldErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');
    if (!validate()) return;

    setSubmitting(true);
    try {
      const user = await signIn({ email, password, rememberMe });
      showToast('Welcome back to VELORA', `Signed in as ${user.fullName} (Local Demo Mode)`, 'success');
      navigate('/account');
    } catch (err) {
      setFormError(err instanceof Error ? err.message : 'Unable to sign in.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleGoogleDemoOption = () => {
    showToast(
      'Google OAuth requires backend configuration',
      'Use Create Account or Demo Guest Sign-In below in Local Demonstration Mode.',
      'info'
    );
  };

  const handleDemoGuest = async () => {
    const user = await signInAsDemoPreview();
    showToast('Signed in (Demo Preview)', `Active session: ${user.fullName}`, 'success');
    navigate('/account');
  };

  const handleResetSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(resetEmail.trim())) {
      setResetStatus('Please enter a valid email address first.');
      return;
    }
    const res = await requestPasswordReset(resetEmail);
    setResetStatus(res.message);
  };

  return (
    <div className="min-h-screen bg-[#FAFAF8] lg:grid lg:grid-cols-12">
      {/* Left Split Visual */}
      <div className="relative hidden overflow-hidden bg-[#171717] lg:col-span-6 lg:flex lg:flex-col lg:justify-between">
        <ImageWithFallback
          src="/images/auth-lifestyle.jpg"
          alt="VELORA minimalist interior studio with sculptural travertine lighting"
          loading="eager"
          aspectClassName="absolute inset-0 h-full w-full"
          className="object-cover opacity-80"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#171717]/90 via-[#171717]/35 to-[#171717]/40"
          aria-hidden="true"
        />

        <div className="relative z-10 p-10">
          <Link to="/" aria-label="Return to VELORA Home" className="inline-block">
            <VeloraLogo variant="horizontal" theme="light" size="lg" />
          </Link>
        </div>

        <div className="relative z-10 p-10 xl:p-14">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D8CEF8]">
            Shopping, Refined.
          </p>
          <blockquote className="mt-3 max-w-md font-sans text-3xl font-semibold leading-snug tracking-tight text-[#FAFAF8]">
            Your next favourite thing is just a click away.
          </blockquote>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-[#D8D6CF]">
            Access saved wishlist objects, fast express bag summaries, and curated seasonal edits.
          </p>
        </div>
      </div>

      {/* Right Split Form */}
      <div className="flex flex-col justify-center px-4 py-10 sm:px-8 lg:col-span-6 lg:px-14 xl:px-20">
        <div className="mx-auto w-full max-w-md">
          <div className="mb-8 flex items-center justify-between">
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#52524E] transition-colors hover:text-[#171717]"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Back to Store</span>
            </Link>
            <Link to="/" className="lg:hidden" aria-label="VELORA Home">
              <VeloraLogo variant="horizontal" size="sm" />
            </Link>
          </div>

          <h1 className="font-sans text-3xl font-semibold tracking-tight text-[#171717]">
            Welcome Back!
          </h1>
          <p className="mt-2 text-sm text-[#52524E]">
            Sign in to continue to your VELORA studio account.
          </p>

          {/* Local Demo Notice */}
          <div className="mt-5 flex items-start gap-2.5 rounded-xl border border-[#7254D8]/25 bg-[#F1EDFC]/65 px-3.5 py-3 text-xs text-[#171717]">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#7254D8]" aria-hidden="true" />
            <p className="leading-relaxed text-[#52524E]">
              <strong className="text-[#171717]">Local Demonstration Mode:</strong> No backend auth
              provider is connected. Credentials are verified via salted SHA-256 digests and plaintext
              passwords are never stored.
            </p>
          </div>

          {formError && (
            <div
              className="mt-4 flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 px-3.5 py-3 text-xs font-medium text-red-700"
              role="alert"
            >
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{formError}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
            <div>
              <label htmlFor="login-email" className="block text-xs font-medium text-[#171717]">
                Email Address
              </label>
              <div className="relative mt-1.5">
                <Mail
                  className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#787772]"
                  aria-hidden="true"
                />
                <input
                  id="login-email"
                  type="email"
                  autoComplete="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (fieldErrors.email) setFieldErrors({ ...fieldErrors, email: undefined });
                  }}
                  placeholder="you@example.com"
                  aria-invalid={Boolean(fieldErrors.email)}
                  className="w-full rounded-xl border border-[#D8D5CD] bg-white py-2.5 pl-10 pr-4 text-sm text-[#171717] placeholder:text-[#787772] focus:border-[#7254D8] focus:outline-none"
                />
              </div>
              {fieldErrors.email && (
                <p className="mt-1 text-xs font-medium text-red-600">{fieldErrors.email}</p>
              )}
            </div>

            <div>
              <div className="flex items-center justify-between">
                <label htmlFor="login-password" className="block text-xs font-medium text-[#171717]">
                  Password
                </label>
                <button
                  type="button"
                  onClick={() => {
                    setResetEmail(email);
                    setResetStatus('');
                    setShowResetModal(true);
                  }}
                  className="text-xs font-medium text-[#7254D8] hover:underline"
                >
                  Forgot Password?
                </button>
              </div>

              <div className="relative mt-1.5">
                <Lock
                  className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#787772]"
                  aria-hidden="true"
                />
                <input
                  id="login-password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    if (fieldErrors.password) setFieldErrors({ ...fieldErrors, password: undefined });
                  }}
                  placeholder="Enter your password"
                  aria-invalid={Boolean(fieldErrors.password)}
                  className="w-full rounded-xl border border-[#D8D5CD] bg-white py-2.5 pl-10 pr-11 text-sm text-[#171717] placeholder:text-[#787772] focus:border-[#7254D8] focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 rounded-md p-1 text-[#787772] hover:text-[#171717]"
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? (
                    <EyeOff className="h-4 w-4" aria-hidden="true" />
                  ) : (
                    <Eye className="h-4 w-4" aria-hidden="true" />
                  )}
                </button>
              </div>
              {fieldErrors.password && (
                <p className="mt-1 text-xs font-medium text-red-600">{fieldErrors.password}</p>
              )}
            </div>

            <div className="flex items-center justify-between">
              <label className="inline-flex cursor-pointer items-center gap-2 text-xs text-[#52524E]">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="h-4 w-4 rounded border-[#D8D5CD] accent-[#7254D8]"
                />
                <span>Remember Me</span>
              </label>
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full rounded-xl bg-[#171717] px-5 py-3 text-sm font-medium text-[#FAFAF8] transition-colors hover:bg-[#7254D8] disabled:opacity-60"
            >
              {submitting ? 'Signing In...' : 'Sign In'}
            </button>
          </form>

          <div className="my-5 flex items-center gap-3 text-xs text-[#787772]">
            <div className="h-px flex-1 bg-[#E5E3DD]" />
            <span>or</span>
            <div className="h-px flex-1 bg-[#E5E3DD]" />
          </div>

          <div className="space-y-2.5">
            <button
              type="button"
              onClick={handleGoogleDemoOption}
              className="flex w-full items-center justify-center gap-2.5 rounded-xl border border-[#D8D5CD] bg-white px-4 py-2.5 text-sm font-medium text-[#171717] transition-colors hover:bg-[#F3F2EF]"
            >
              <svg className="h-4 w-4" viewBox="0 0 24 24" aria-hidden="true">
                <path
                  fill="#4285F4"
                  d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
                />
                <path
                  fill="#34A853"
                  d="M12 24c3.3 0 6.08-1.09 8.1-2.96l-3.88-3.05c-1.09.73-2.48 1.16-4.22 1.16-3.25 0-6-2.19-6.98-5.14H1.01v3.14C3.03 21.17 7.21 24 12 24Z"
                />
                <path
                  fill="#FBBC05"
                  d="M5.02 14.01c-.25-.73-.39-1.52-.39-2.34s.14-1.61.39-2.34V6.19H1.01A11.97 11.97 0 0 0 0 11.67c0 1.93.46 3.76 1.01 5.48l4.01-3.14Z"
                />
                <path
                  fill="#EA4335"
                  d="M12 4.75c1.8 0 3.41.62 4.68 1.83l3.51-3.51C18.07 1.19 15.3 0 12 0 7.21 0 3.03 2.83 1.01 6.19l4.01 3.14c.98-2.95 3.73-5.14 6.98-5.14Z"
                />
              </svg>
              <span>Continue with Google (Visual Option)</span>
            </button>

            <button
              type="button"
              onClick={handleDemoGuest}
              className="w-full rounded-xl border border-[#7254D8]/30 bg-[#F1EDFC]/60 px-4 py-2.5 text-xs font-semibold text-[#7254D8] transition-colors hover:bg-[#F1EDFC]"
            >
              Instant Demo Guest Sign-In
            </button>
          </div>

          <p className="mt-7 text-center text-sm text-[#52524E]">
            New to VELORA?{' '}
            <Link to="/signup" className="font-semibold text-[#7254D8] hover:underline">
              Create Account
            </Link>
          </p>
        </div>
      </div>

      {/* Forgot Password Modal */}
      {showResetModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#171717]/40 px-4 backdrop-blur-sm animate-fade-in"
          role="dialog"
          aria-modal="true"
          aria-label="Reset Password"
          onClick={() => setShowResetModal(false)}
        >
          <div
            className="w-full max-w-md rounded-2xl border border-[#E5E3DD] bg-white p-6 shadow-elevated"
            onClick={(e) => e.stopPropagation()}
          >
            <h2 className="font-sans text-lg font-semibold text-[#171717]">Reset Password (Demo)</h2>
            <p className="mt-1.5 text-xs leading-relaxed text-[#52524E]">
              Enter the email linked to your local demo profile to simulate a password reset request.
            </p>
            <form onSubmit={handleResetSubmit} className="mt-4 space-y-3">
              <input
                type="email"
                value={resetEmail}
                onChange={(e) => setResetEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full rounded-xl border border-[#D8D5CD] bg-[#FAFAF8] px-3.5 py-2.5 text-sm text-[#171717] focus:border-[#7254D8] focus:bg-white focus:outline-none"
                aria-label="Recovery email address"
              />
              {resetStatus && (
                <p className="rounded-lg bg-[#F1EDFC] p-3 text-xs leading-relaxed text-[#171717]">
                  {resetStatus}
                </p>
              )}
              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowResetModal(false)}
                  className="rounded-xl border border-[#E5E3DD] px-4 py-2 text-xs font-medium text-[#52524E]"
                >
                  Close
                </button>
                <button
                  type="submit"
                  className="rounded-xl bg-[#171717] px-4 py-2 text-xs font-medium text-[#FAFAF8] hover:bg-[#7254D8]"
                >
                  Simulate Reset
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
