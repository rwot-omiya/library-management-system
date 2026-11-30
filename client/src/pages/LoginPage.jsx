import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { API_URL } from '../api';

function LoginPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const [form, setForm] = useState({ email: '', password: '' });
  const [status, setStatus] = useState('idle');
  const [error, setError] = useState('');

  function handleChange(event) {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setStatus('loading');
    setError('');
    try {
      const response = await fetch(`${API_URL}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(Array.isArray(data.message) ? data.message.join(', ') : data.message || 'Unable to log in.');
      localStorage.setItem('access_token', data.access_token);
      localStorage.setItem('auth_user', JSON.stringify(data.user || {}));
      navigate(location.state?.from || '/book-space', { replace: true });
    } catch (requestError) {
      setError(requestError.message);
      setStatus('idle');
    }
  }

  return (
    <section className="auth-page">
      <div className="auth-copy"><p className="hero-kicker">WELCOME BACK</p><h1>Return to<br /><em>your shelves.</em></h1><p>Sign in to reserve a reading space and keep your next books close.</p></div>
      <form className="auth-form" onSubmit={handleSubmit}>
        <h2>Log in</h2>
        {error && <p className="form-error" role="alert">{error}</p>}
        <label>Email<input name="email" type="email" value={form.email} onChange={handleChange} required autoComplete="email" /></label>
        <label>Password<input name="password" type="password" value={form.password} onChange={handleChange} required autoComplete="current-password" /></label>
        <button className="primary-button form-submit" type="submit" disabled={status === 'loading'}>{status === 'loading' ? 'Signing in…' : 'Sign in'}</button>
        <p className="form-footnote">New to Northstar? <Link to="/register">Create an account</Link></p>
      </form>
    </section>
  );
}

export default LoginPage;
