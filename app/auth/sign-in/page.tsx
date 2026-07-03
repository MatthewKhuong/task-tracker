'use client';

import { useState, useActionState } from 'react';
import Link from 'next/link';
import { signIn } from '@/app/features/auth/actions/sign-in';
import { EMPTY_ACTION_STATE } from '@/components/form/utils/to-action-state';

export default function SignInPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [state, formAction, isPending] = useActionState(signIn, EMPTY_ACTION_STATE);

  return (
    <div className="login-page">
      <div className="login-card">
        {/* Title */}
        <h1 className="login-brand">Task Tracker</h1>
        <h2 className="login-heading">Welcome Back</h2>

        {/* Error */}
        {state.status === 'ERROR' && state.message && (
          <div className="login-error">
            <svg width="16" height="16" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.28 7.22a.75.75 0 00-1.06 1.06L8.94 10l-1.72 1.72a.75.75 0 101.06 1.06L10 11.06l1.72 1.72a.75.75 0 101.06-1.06L11.06 10l1.72-1.72a.75.75 0 00-1.06-1.06L10 8.94 8.28 7.22z" clipRule="evenodd" />
            </svg>
            <span>{state.message}</span>
          </div>
        )}

        {/* Form */}
        <form action={formAction}>
          {/* Email */}
          <div className="login-field">
            <label htmlFor="email">Email address</label>
            <input
              id="email"
              name="email"
              type="email"
              placeholder="example@gmail.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              autoComplete="email"
              autoFocus
            />
          </div>

          {/* Password */}
          <div className="login-field">
            <label htmlFor="password">Password</label>
            <input
              id="password"
              name="password"
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              autoComplete="current-password"
            />
          </div>

          {/* Forgot password */}
          <div className="login-forgot">
            <Link href="/auth/forgot-password">Forget Password ?</Link>
          </div>

          {/* Submit */}
          <button type="submit" className="login-btn" disabled={isPending}>
            {isPending ? (
              <span className="btn-spinner-wrap">
                <span className="btn-spinner" />
                Signing in...
              </span>
            ) : (
              'Login'
            )}
          </button>
        </form>

        {/* Footer */}
        <p className="login-footer">
          Are You New Member ?{' '}
          <Link href="/auth/sign-up">Sign UP</Link>
        </p>
      </div>
    </div>
  );
}

