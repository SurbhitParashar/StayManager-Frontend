'use client';

import { useState } from 'react';
import API from '@/services/api';
import Icon from '@/components/ui/Icon';

export default function Login() {
  const [form, setForm] = useState({ email: '', password: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleLogin = async (event) => {
    event.preventDefault();
    setLoading(true);
    setError('');
    try {
      const { data } = await API.post('/auth/login', form);
      window.location.href = data.user.permissions.includes('data.write') ? '/dashboard' : '/history';
    } catch {
      setError('Unable to sign in. Check your email and password and try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="login-page">
      <div className="login-container">
        <aside className="login-story">
          <div className="brand login-brand"><span className="brand-mark"><Icon name="building" size={23} /></span><span className="brand-copy"><strong>StayManager.</strong><small>PROPERTY MANAGEMENT</small></span></div>
          <div className="login-story-copy">
            <span className="login-eyebrow">LESS ADMIN. MORE HOSPITALITY.</span>
            <h1>Make room for<br />better stays.</h1>
            <p>Your guests, reservations, and property insights. Thoughtfully organized in one place.</p>
            <div className="login-feature"><span><Icon name="calendar" size={19} /></span><div><strong>Every stay, in order</strong><p>Keep the details of each reservation together.</p></div></div>
            <div className="login-feature"><span><Icon name="chart" size={19} /></span><div><strong>A clearer view of your business</strong><p>Understand your bookings and property performance.</p></div></div>
          </div>
          <span className="login-story-footer">A little more organized. A better stay.</span>
        </aside>
        <section className="login-form-panel">
          <div className="login-form-icon"><Icon name="building" size={24} /></div>
          <span className="login-eyebrow">YOUR WORKSPACE AWAITS</span>
          <h2>Welcome back</h2>
          <p className="login-description">Sign in and make yourself at home.</p>
          <form onSubmit={handleLogin} className="login-form">
            <label>Email address<input required type="email" name="email" autoComplete="username" placeholder="you@company.com" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} /></label>
            <label>Password<input required type="password" name="password" autoComplete="current-password" placeholder="Enter your password" value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} /></label>
            {error && <p className="login-error" role="alert">{error}</p>}
            <button className="button button-primary" type="submit" disabled={loading}>{loading ? 'Signing in...' : 'Sign in to your workspace'}<Icon name="arrow" size={16} /></button>
          </form>
          <p className="login-help">Need access or help signing in?<br /><span>Contact your property administrator.</span></p>
        </section>
      </div>
    </main>
  );
}
