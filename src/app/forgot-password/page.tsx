'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import {
  Mail, ArrowRight, ArrowLeft, CheckCircle,
  AlertCircle, Loader2, Lock, Eye, EyeOff, Shield
} from 'lucide-react';
import api from '../lib/api';
import './forgot-password.css';
import { useSiteConfig } from '../hooks/Usesiteconfig';

type Stage = 'email' | 'otp' | 'reset' | 'done';

const emailSchema = z.object({ email: z.string().email('Enter a valid email address') });
const resetSchema = z.object({
  newPassword: z.string()
    .min(8, 'Min 8 characters')
    .regex(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])/, 'Must include upper, lower, number & special char'),
  confirmPassword: z.string().min(1, 'Confirm your password'),
}).refine(d => d.newPassword === d.confirmPassword, {
  message: 'Passwords do not match', path: ['confirmPassword'],
});

type EmailForm = z.infer<typeof emailSchema>;
type ResetForm = z.infer<typeof resetSchema>;

export default function ForgotPasswordPage() {
  const router              = useRouter();
  const { config }          = useSiteConfig();
  const bankName            = config?.bankName || 'Securesphere';
  const API_BASE            = process.env.NEXT_PUBLIC_API_URL?.replace('/api/v1', '') ?? 'http://localhost:3001';
  const logoUrl             = config?.logoUrl
    ? (/^https?:\/\//i.test(config.logoUrl) ? config.logoUrl : `${API_BASE}${config.logoUrl}`)
    : null;
  const [stage, setStage]   = useState<Stage>('email');
  const [email, setEmail]   = useState('');
  const [otp, setOtp]       = useState(['', '', '', '', '', '']);
  const [loading, setLoading]   = useState(false);
  const [error, setError]       = useState('');
  const [showPw, setShowPw]     = useState(false);
  const [showCPw, setShowCPw]   = useState(false);

  const emailForm = useForm<EmailForm>({ resolver: zodResolver(emailSchema) });
  const resetForm = useForm<ResetForm>({ resolver: zodResolver(resetSchema) });

  const sendEmail = async (data: EmailForm) => {
    setLoading(true); setError('');
    try {
      await api.post('/auth/forgot-password', { email: data.email });
      setEmail(data.email);
      setStage('otp');
    } catch {
      setError('Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const verifyOtp = async () => {
    const code = otp.join('');
    if (code.length !== 6) { setError('Enter the complete 6-digit code'); return; }
    setLoading(true); setError('');
    try {
      await api.post('/auth/forgot-password/verify-otp', { email, otp: code });
      setStage('reset');
    } catch (e: any) {
      const msg = e.response?.data?.message;
      setError(Array.isArray(msg) ? msg[0] : msg || 'Invalid code. Try again.');
      setOtp(['', '', '', '', '', '']);
    } finally {
      setLoading(false);
    }
  };

  const doReset = async (data: ResetForm) => {
    const code = otp.join('');
    setLoading(true); setError('');
    try {
      await api.post('/auth/reset-password', {
        email,
        otp: code,
        newPassword:     data.newPassword,
        confirmPassword: data.confirmPassword,
      });
      setStage('done');
    } catch (e: any) {
      const msg = e.response?.data?.message;
      setError(Array.isArray(msg) ? msg[0] : msg || 'Reset failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleOtpChange = (i: number, val: string) => {
    const v = val.replace(/\D/g, '').slice(-1);
    const next = [...otp]; next[i] = v; setOtp(next);
    if (v && i < 5) document.querySelectorAll<HTMLInputElement>('.fp-otp')[i + 1]?.focus();
  };

  const handleOtpKey = (i: number, e: React.KeyboardEvent) => {
    if (e.key === 'Backspace' && !otp[i] && i > 0)
      document.querySelectorAll<HTMLInputElement>('.fp-otp')[i - 1]?.focus();
  };

  const STAGE_TITLES: Record<Stage, string> = {
    email: 'Reset your password',
    otp:   'Check your email',
    reset: 'Create new password',
    done:  'Password reset!',
  };

  return (
    <div className="fp-page">
      <div className="fp-bg">
        <div className="fp-orb fp-orb-1" />
        <div className="fp-orb fp-orb-2" />
        <div className="fp-grid" />
      </div>

      <nav className="fp-nav">
        <Link href="/" className="fp-logo">
          {logoUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={logoUrl} alt={bankName} style={{ height: 34, width: 'auto', maxWidth: 120, objectFit: 'contain' }}
              onError={e => { (e.target as HTMLImageElement).style.display = 'none'; }} />
          ) : (
            <div className="fp-logo-icon">{bankName[0]}</div>
          )}
          <span className="fp-logo-text">{bankName}</span>
        </Link>
        <Link href="/login" className="fp-nav-link">← Back to login</Link>
      </nav>

      <div className="fp-center">
        <div className="fp-card">
          {/* Progress indicator */}
          {stage !== 'done' && (
            <div className="fp-progress">
              {(['email','otp','reset'] as Stage[]).map((s, i) => (
                <div key={s} className="fp-progress-item">
                  <div className={`fp-progress-dot ${['email','otp','reset'].indexOf(stage) >= i ? 'fp-dot-active' : ''}`} />
                  {i < 2 && <div className={`fp-progress-line ${['email','otp','reset'].indexOf(stage) > i ? 'fp-line-done' : ''}`} />}
                </div>
              ))}
            </div>
          )}

          <h1 className="fp-title">{STAGE_TITLES[stage]}</h1>

          {error && (
            <div className="fp-alert">
              <AlertCircle size={15} /> {error}
            </div>
          )}

          {/* Stage: Email */}
          {stage === 'email' && (
            <form onSubmit={emailForm.handleSubmit(sendEmail)} className="fp-form">
              <p className="fp-desc">
                Enter your email address and we'll send you a 6-digit reset code.
              </p>
              <div className="fp-field-group">
                <label className="fp-field-label">Email Address</label>
                <div className="fp-field-wrap">
                  <span className="fp-field-icon"><Mail size={15} /></span>
                  <input
                    {...emailForm.register('email')}
                    type="email"
                    className={`fp-field-input ${emailForm.formState.errors.email ? 'fp-field-error' : ''}`}
                    placeholder="john@example.com"
                    autoFocus
                  />
                </div>
                {emailForm.formState.errors.email && (
                  <span className="fp-field-msg">{emailForm.formState.errors.email.message}</span>
                )}
              </div>
              <button type="submit" className="fp-btn-fp" disabled={loading}>
                {loading ? <><Loader2 size={16} className="fp-spin" /> Sending...</> : <>Send Reset Code <ArrowRight size={16} /></>}
              </button>
              <Link href="/login" className="fp-back-link">
                <ArrowLeft size={14} /> Back to login
              </Link>
            </form>
          )}

          {/* Stage: OTP */}
          {stage === 'otp' && (
            <div className="fp-form">
              <p className="fp-desc">
                We sent a code to <strong style={{ color: 'rgba(255,255,255,0.8)' }}>{email}</strong>. Enter it below.
              </p>
              <div className="fp-otp-group">
                {otp.map((d, i) => (
                  <input
                    key={i}
                    className={`fp-otp ${d ? 'fp-otp-filled' : ''}`}
                    type="text" inputMode="numeric"
                    maxLength={1} value={d}
                    onChange={e => handleOtpChange(i, e.target.value)}
                    onKeyDown={e => handleOtpKey(i, e)}
                    autoFocus={i === 0}
                  />
                ))}
              </div>
              <button className="fp-btn-fp" onClick={verifyOtp} disabled={loading || otp.join('').length !== 6}>
                {loading ? <><Loader2 size={16} className="fp-spin" /> Verifying...</> : <>Verify Code <ArrowRight size={16} /></>}
              </button>
              <button className="fp-ghost-btn" onClick={() => { setStage('email'); setError(''); setOtp(['','','','','','']); }}>
                <ArrowLeft size={14} /> Try a different email
              </button>
            </div>
          )}

          {/* Stage: Reset */}
          {stage === 'reset' && (
            <form onSubmit={resetForm.handleSubmit(doReset)} className="fp-form">
              <p className="fp-desc">Choose a strong new password for your account.</p>
              <div className="fp-field-group">
                <label className="fp-field-label">New Password</label>
                <div className="fp-field-wrap">
                  <span className="fp-field-icon"><Lock size={15} /></span>
                  <input
                    {...resetForm.register('newPassword')}
                    type={showPw ? 'text' : 'password'}
                    className={`fp-field-input fp-field-input-pw ${resetForm.formState.errors.newPassword ? 'fp-field-error' : ''}`}
                    placeholder="New strong password"
                  />
                  <button type="button" className="fp-field-eye" onClick={() => setShowPw(!showPw)}>
                    {showPw ? <EyeOff size={14} /> : <Eye size={14} />}
                  </button>
                </div>
                {resetForm.formState.errors.newPassword && (
                  <span className="fp-field-msg">{resetForm.formState.errors.newPassword.message}</span>
                )}
              </div>
              <div className="fp-field-group">
                <label className="fp-field-label">Confirm New Password</label>
                <div className="fp-field-wrap">
                  <span className="fp-field-icon"><Lock size={15} /></span>
                  <input
                    {...resetForm.register('confirmPassword')}
                    type={showCPw ? 'text' : 'password'}
                    className={`fp-field-input fp-field-input-pw ${resetForm.formState.errors.confirmPassword ? 'fp-field-error' : ''}`}
                    placeholder="Repeat new password"
                  />
                  <button type="button" className="fp-field-eye" onClick={() => setShowCPw(!showCPw)}>
                    {showCPw ? <EyeOff size={14} /> : <Eye size={14} />}
                  </button>
                </div>
                {resetForm.formState.errors.confirmPassword && (
                  <span className="fp-field-msg">{resetForm.formState.errors.confirmPassword.message}</span>
                )}
              </div>
              <button type="submit" className="fp-btn-fp" disabled={loading}>
                {loading ? <><Loader2 size={16} className="fp-spin" /> Resetting...</> : <>Reset Password <ArrowRight size={16} /></>}
              </button>
            </form>
          )}

          {/* Stage: Done */}
          {stage === 'done' && (
            <div className="fp-done">
              <div className="fp-done-icon">
                <CheckCircle size={36} color="#10b981" />
              </div>
              <p className="fp-desc" style={{ textAlign: 'center' }}>
                Your password has been reset successfully. You can now sign in with your new password.
              </p>
              <div className="fp-done-security">
                <Shield size={14} color="#f59e0b" />
                <span>A security confirmation was sent to your email</span>
              </div>
              <button className="fp-btn-fp" onClick={() => router.push('/login')}>
                Go to Login <ArrowRight size={16} />
              </button>
            </div>
          )}
        </div>
      </div>

    </div>
  );
}