'use client';

import { useState, useActionState } from 'react';
import { verifyEmail } from '@/app/features/auth/actions/verify-email';
import { EMPTY_ACTION_STATE } from '@/components/form/utils/to-action-state';
import { useSearchParams } from 'next/navigation';

export default function VerifyEmailPage() {
  const [verifyCode, setVerifyCode] = useState('');
  const [state, formAction, isPending] = useActionState(verifyEmail, EMPTY_ACTION_STATE);
  const searchParams = useSearchParams()
  const email = searchParams.get('email') || ''

  return (
    <div className="login-page">
      <div className="login-card">
        {/* Title */}
        <h1 className="login-brand">Task Tracker</h1>
        <h2 className="login-heading">Verify Email</h2>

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
            <label htmlFor="verifyCode">Verification Code</label>
            <input
              id="verifyCode"
              name="verifyCode"
              value={verifyCode}
              onChange={(e) => setVerifyCode(e.target.value)}
              required
              autoFocus
            />
            <input id="email" name="email" type='hidden' value={email} />
          </div>

          {/* Submit */}
          <button type="submit" className="login-btn" disabled={isPending}>
            {isPending ? (
              <span className="btn-spinner-wrap">
                <span className="btn-spinner" />
                Verifing in...
              </span>
            ) : (
              'Verify'
            )}
          </button>
        </form>
      </div>
    </div>
  );
}

