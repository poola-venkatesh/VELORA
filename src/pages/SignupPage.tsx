import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AlertCircle, ArrowLeft, Eye, EyeOff, Info, Lock, Mail, Phone, User } from 'lucide-react';
import { VeloraLogo } from '@/components/brand/VeloraLogo';
import { ImageWithFallback } from '@/components/common/ImageWithFallback';
import { useAuth } from '@/context/AuthContext';
import { useToast } from '@/context/ToastContext';

interface SignupErrors {
  fullName?: string;
  email?: string;
  phone?: string;
  password?: string;
  confirmPassword?: string;
  termsAccepted?: string;
}

export const SignupPage: React.FC = () => {
  const { signUp } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [termsAccepted, setTermsAccepted] = useState(false);
  const [errors, setErrors] = useState<SignupErrors>({});
  const [formError, setFormError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const validate = (): boolean => {
    const next: SignupErrors = {};

    if (!fullName.trim() || fullName.trim().length < 2) {
      next.fullName = 'Please enter your full name (at least 2 characters).';
    }
    if (!email.trim()) {
      next.email = 'Email address is required.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!phone.trim()) {
      next.phone = 'Phone number is required.';
    } else if (!/^[+]?[\d\s-]{8,15}$/.test(phone.trim())) {
      next.phone = 'Enter a valid 10-digit phone number (e.g. +91 98200 11234).';
    }
    if (!password) {
      next.password = 'Password is required.';
    } else if (password.length < 8 || !/[A-Za-z]/.test(password) || !/\d/.test(password)) {
      next.password = 'Password must be at least 8 characters and include both a letter and a number.';
    }
    if (!confirmPassword) {
      next.confirmPassword = 'Please confirm your password.';
    } else if (confirmPassword !== password) {
      next.confirmPassword = 'Passwords do not match.';
    }
    if (!termsAccepted) {
      next.termsAccepted = 'You must accept the Terms and Conditions to create an account.';
    }

    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');
    if (!validate()) return;

    setSubmitting(true);
    try {
      const user = await signUp({ fullName, email, phone, password });
      showToast('Account created (Demo Mode)', `Welcome to VELORA, ${user.fullName}.`, 'success');
      navigate('/account');
    } catch (err) {
      setFormError(err instanceof Error ? err.message : 'Could not create account.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#FAFAF8] lg:grid lg:grid-cols-12">
      {/* Left Visual */}
      <div className="relative hidden overflow-hidden bg-[#171717] lg:col-span-5 lg:flex lg:flex-col lg:justify-between">
        <ImageWithFallback
          src="/images/auth-lifestyle.jpg"
          alt="VELORA calm architectural study"
          loading="eager"
          aspectClassName="absolute inset-0 h-full w-full"
          className="object-cover opacity-75"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#171717]/90 via-[#171717]/35 to-[#171717]/40"
          aria-hidden="true"
        />
        <div className="relative z-10 p-10">
          <Link to="/" aria-label="VELORA Home" className="inline-block">
            <VeloraLogo variant="horizontal" theme="light" size="lg" />
          </Link>
        </div>
        <div className="relative z-10 p-10 xl:p-12">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D8CEF8]">
            VELORA Membership
          </p>
          <p className="mt-3 font-sans text-2xl font-semibold leading-snug text-[#FAFAF8]">
            Thoughtful objects, calm experience, refined from first click to arrival.
          </p>
        </div>
      </div>

      {/* Right Signup Form */}
      <div className="flex flex-col justify-center px-4 py-10 sm:px-8 lg:col-span-7 lg:px-14 xl:px-20">
        <div className="mx-auto w-full max-w-lg">
          <div className="mb-6 flex items-center justify-between">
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
            Create Your Account
          </h1>
          <p className="mt-2 text-sm text-[#52524E]">
            Join VELORA to save favorites and preview express checkouts.
          </p>

          <div className="mt-5 flex items-start gap-2.5 rounded-xl border border-[#7254D8]/25 bg-[#F1EDFC]/65 px-3.5 py-3 text-xs">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#7254D8]" aria-hidden="true" />
            <p className="leading-relaxed text-[#52524E]">
              <strong className="text-[#171717]">Local Demonstration Mode:</strong> Passwords are
              hashed with a random salt via Web Crypto SHA-256 and never stored in plaintext in{' '}
              <code>localStorage</code>.
            </p>
          </div>

          {formError && (
            <div
              className="mt-4 flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 px-3.5 py-3 text-xs font-medium text-red-700"
              role="alert"
            >
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{formError}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
            <div>
              <label htmlFor="signup-name" className="block text-xs font-medium text-[#171717]">
                Full Name *
              </label>
              <div className="relative mt-1.5">
                <User
                  className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#787772]"
                  aria-hidden="true"
                />
                <input
                  id="signup-name"
                  type="text"
                  autoComplete="name"
                  value={fullName}
                  onChange={(e) => {
                    setFullName(e.target.value);
                    if (errors.fullName) setErrors({ ...errors, fullName: undefined });
                  }}
                  placeholder="Rohan Kulkarni"
                  aria-invalid={Boolean(errors.fullName)}
                  className="w-full rounded-xl border border-[#D8D5CD] bg-white py-2.5 pl-10 pr-4 text-sm text-[#171717] focus:border-[#7254D8] focus:outline-none"
                />
              </div>
              {errors.fullName && <p className="mt-1 text-xs font-medium text-red-600">{errors.fullName}</p>}
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="signup-email" className="block text-xs font-medium text-[#171717]">
                  Email Address *
                </label>
                <div className="relative mt-1.5">
                  <Mail
                    className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#787772]"
                    aria-hidden="true"
                  />
                  <input
                    id="signup-email"
                    type="email"
                    autoComplete="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (errors.email) setErrors({ ...errors, email: undefined });
                    }}
                    placeholder="rohan@example.com"
                    aria-invalid={Boolean(errors.email)}
                    className="w-full rounded-xl border border-[#D8D5CD] bg-white py-2.5 pl-10 pr-4 text-sm text-[#171717] focus:border-[#7254D8] focus:outline-none"
                  />
                </div>
                {errors.email && <p className="mt-1 text-xs font-medium text-red-600">{errors.email}</p>}
              </div>

              <div>
                <label htmlFor="signup-phone" className="block text-xs font-medium text-[#171717]">
                  Phone Number *
                </label>
                <div className="relative mt-1.5">
                  <Phone
                    className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#787772]"
                    aria-hidden="true"
                  />
                  <input
                    id="signup-phone"
                    type="tel"
                    autoComplete="tel"
                    value={phone}
                    onChange={(e) => {
                      setPhone(e.target.value);
                      if (errors.phone) setErrors({ ...errors, phone: undefined });
                    }}
                    placeholder="+91 98200 11234"
                    aria-invalid={Boolean(errors.phone)}
                    className="w-full rounded-xl border border-[#D8D5CD] bg-white py-2.5 pl-10 pr-4 text-sm text-[#171717] focus:border-[#7254D8] focus:outline-none"
                  />
                </div>
                {errors.phone && <p className="mt-1 text-xs font-medium text-red-600">{errors.phone}</p>}
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="signup-password" className="block text-xs font-medium text-[#171717]">
                  Password *
                </label>
                <div className="relative mt-1.5">
                  <Lock
                    className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#787772]"
                    aria-hidden="true"
                  />
                  <input
                    id="signup-password"
                    type={showPassword ? 'text' : 'password'}
                    autoComplete="new-password"
                    value={password}
                    onChange={(e) => {
                      setPassword(e.target.value);
                      if (errors.password) setErrors({ ...errors, password: undefined });
                    }}
                    placeholder="Min. 8 chars (letters + digits)"
                    aria-invalid={Boolean(errors.password)}
                    className="w-full rounded-xl border border-[#D8D5CD] bg-white py-2.5 pl-10 pr-10 text-sm text-[#171717] focus:border-[#7254D8] focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((p) => !p)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-[#787772] hover:text-[#171717]"
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
                {errors.password && (
                  <p className="mt-1 text-xs font-medium text-red-600">{errors.password}</p>
                )}
              </div>

              <div>
                <label htmlFor="signup-confirm" className="block text-xs font-medium text-[#171717]">
                  Confirm Password *
                </label>
                <div className="relative mt-1.5">
                  <Lock
                    className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#787772]"
                    aria-hidden="true"
                  />
                  <input
                    id="signup-confirm"
                    type={showConfirmPassword ? 'text' : 'password'}
                    autoComplete="new-password"
                    value={confirmPassword}
                    onChange={(e) => {
                      setConfirmPassword(e.target.value);
                      if (errors.confirmPassword) {
                        setErrors({ ...errors, confirmPassword: undefined });
                      }
                    }}
                    placeholder="Re-enter password"
                    aria-invalid={Boolean(errors.confirmPassword)}
                    className="w-full rounded-xl border border-[#D8D5CD] bg-white py-2.5 pl-10 pr-10 text-sm text-[#171717] focus:border-[#7254D8] focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword((p) => !p)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-[#787772] hover:text-[#171717]"
                    aria-label={showConfirmPassword ? 'Hide confirm password' : 'Show confirm password'}
                  >
                    {showConfirmPassword ? (
                      <EyeOff className="h-4 w-4" />
                    ) : (
                      <Eye className="h-4 w-4" />
                    )}
                  </button>
                </div>
                {errors.confirmPassword && (
                  <p className="mt-1 text-xs font-medium text-red-600">{errors.confirmPassword}</p>
                )}
              </div>
            </div>

            <div>
              <label className="inline-flex cursor-pointer items-start gap-2.5 text-xs text-[#52524E]">
                <input
                  type="checkbox"
                  checked={termsAccepted}
                  onChange={(e) => {
                    setTermsAccepted(e.target.checked);
                    if (errors.termsAccepted) setErrors({ ...errors, termsAccepted: undefined });
                  }}
                  className="mt-0.5 h-4 w-4 rounded border-[#D8D5CD] accent-[#7254D8]"
                />
                <span>
                  I agree to the{' '}
                  <Link to="/terms" className="font-medium text-[#7254D8] hover:underline">
                    Terms and Conditions
                  </Link>{' '}
                  and{' '}
                  <Link to="/privacy-policy" className="font-medium text-[#7254D8] hover:underline">
                    Privacy Policy
                  </Link>
                  .
                </span>
              </label>
              {errors.termsAccepted && (
                <p className="mt-1 text-xs font-medium text-red-600">{errors.termsAccepted}</p>
              )}
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full rounded-xl bg-[#171717] px-5 py-3 text-sm font-medium text-[#FAFAF8] transition-colors hover:bg-[#7254D8] disabled:opacity-60"
            >
              {submitting ? 'Creating Account...' : 'Create Account'}
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-[#52524E]">
            Already have an account?{' '}
            <Link to="/login" className="font-semibold text-[#7254D8] hover:underline">
              Sign In
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};
