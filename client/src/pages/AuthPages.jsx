import { useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { AtSign, LockKeyhole, Sparkles, UserRound } from 'lucide-react';
import AuthLayout from '../components/AuthLayout.jsx';
import Brand from '../components/Brand.jsx';
import Field from '../components/Field.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import api, { getErrorMessage } from '../lib/api.js';

function validate(values, isRegister) {
  const errors = {};
  if (isRegister && values.name.trim().length < 2) errors.name = 'Please enter at least 2 characters.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) errors.email = 'Please enter a valid email address.';
  if (values.password.length < 8) errors.password = 'Use at least 8 characters.';
  if (isRegister && values.password !== values.confirmPassword) errors.confirmPassword = 'Your passwords do not match.';
  return errors;
}

export function LoginPage() {
  const [values, setValues] = useState({ email: '', password: '' });
  const [errors, setErrors] = useState({}); const [notice, setNotice] = useState(''); const [busy, setBusy] = useState(false);
  const { user, acceptSession } = useAuth(); const navigate = useNavigate();
  if (user) return <Navigate to="/customers" replace />;
  const change = (key) => (event) => setValues({ ...values, [key]: event.target.value });
  async function submit(event) {
    event.preventDefault(); setNotice(''); const next = validate(values, false); setErrors(next); if (Object.keys(next).length) return;
    setBusy(true); try { const { data } = await api.post('/auth/login', values); acceptSession(data); navigate('/customers'); } catch (error) { setNotice(getErrorMessage(error)); } finally { setBusy(false); }
  }
  return <AuthLayout><div className="mobile-brand"><Brand /></div><div className="form-eyebrow"><span className="eyebrow-dot" /> YOUR WORKSPACE AWAITS</div><h2>Welcome back<span className="green-period">.</span></h2><p className="form-subtitle">Pick up right where your people are.</p>
    <button className="google-button" type="button" onClick={() => setNotice('Google sign-in is not enabled yet. Sign in with your email below.')}><span className="google-g">G</span> Continue with Google</button>
    <div className="divider"><span /> <small>OR, THE CLASSIC WAY</small> <span /></div>
    {notice && <div className="notice error-notice" role="alert">{notice}</div>}
    <form onSubmit={submit} noValidate className="auth-fields"><Field label="Email address" icon={AtSign} type="email" autoComplete="email" placeholder="you@company.com" value={values.email} onChange={change('email')} error={errors.email} /><Field label="Password" icon={LockKeyhole} type="password" autoComplete="current-password" placeholder="Your password" value={values.password} onChange={change('password')} error={errors.password} /><div className="form-options"><label className="check-label"><input type="checkbox" /> <span>Keep me signed in</span></label><button type="button" className="text-button" onClick={() => setNotice('Password reset is not available yet. Please contact your workspace administrator.')}>Forgot password?</button></div><button className="primary-button" type="submit" disabled={busy}>{busy ? 'Signing in…' : 'Sign in to your workspace'} <span>→</span></button></form>
    <p className="auth-switch">New around here? <Link to="/register">Create your account <span>↗</span></Link></p><p className="legal-line">By continuing, you agree to our <a href="#terms">Terms</a> &amp; <a href="#privacy">Privacy Policy</a>.</p>
  </AuthLayout>;
}

export function RegisterPage() {
  const [values, setValues] = useState({ name: '', email: '', password: '', confirmPassword: '' });
  const [errors, setErrors] = useState({}); const [notice, setNotice] = useState(''); const [busy, setBusy] = useState(false);
  const { user, acceptSession } = useAuth(); const navigate = useNavigate();
  if (user) return <Navigate to="/customers" replace />;
  const change = (key) => (event) => setValues({ ...values, [key]: event.target.value });
  async function submit(event) {
    event.preventDefault(); setNotice(''); const next = validate(values, true); setErrors(next); if (Object.keys(next).length) return;
    setBusy(true); try { const { data } = await api.post('/auth/register', { name: values.name, email: values.email, password: values.password }); acceptSession(data); navigate('/customers'); } catch (error) { setNotice(getErrorMessage(error)); } finally { setBusy(false); }
  }
  return <AuthLayout mode="register"><div className="mobile-brand"><Brand /></div><div className="form-eyebrow"><span className="eyebrow-dot" /> A BETTER WAY TO KEEP IN TOUCH</div><h2>Make room for<br />good things<span className="green-period">.</span></h2><p className="form-subtitle">Start your space. Bring your people along.</p>
    <button className="google-button" type="button" onClick={() => setNotice('Google sign-up is not enabled yet. Create your account with email below.')}><span className="google-g">G</span> Sign up with Google</button>
    <div className="divider"><span /> <small>OR START WITH EMAIL</small> <span /></div>
    {notice && <div className="notice error-notice" role="alert">{notice}</div>}
    <form onSubmit={submit} noValidate className="auth-fields"><Field label="Your name" icon={UserRound} autoComplete="name" placeholder="What should we call you?" value={values.name} onChange={change('name')} error={errors.name} /><Field label="Work email" icon={AtSign} type="email" autoComplete="email" placeholder="you@company.com" value={values.email} onChange={change('email')} error={errors.email} /><Field label="Create a password" icon={LockKeyhole} type="password" autoComplete="new-password" placeholder="At least 8 characters" value={values.password} onChange={change('password')} error={errors.password} /><Field label="Confirm password" icon={LockKeyhole} type="password" autoComplete="new-password" placeholder="One more time" value={values.confirmPassword} onChange={change('confirmPassword')} error={errors.confirmPassword} /><button className="primary-button" type="submit" disabled={busy}>{busy ? 'Creating your space…' : 'Create your free account'} <span>→</span></button></form>
    <p className="auth-switch">Already have a space? <Link to="/login">Sign in <span>↗</span></Link></p><p className="legal-line"><Sparkles size={12} /> Your contacts are private to your account.</p>
  </AuthLayout>;
}
