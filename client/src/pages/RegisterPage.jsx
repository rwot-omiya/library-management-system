import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { API_URL } from '../api';

function RegisterPage() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', password: '' });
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
      const response = await fetch(`${API_URL}/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(Array.isArray(data.message) ? data.message.join(', ') : data.message || 'Unable to register.');
      localStorage.setItem('access_token', data.access_token);
      localStorage.setItem('auth_user', JSON.stringify(data.user || {}));
      navigate('/book-space', { replace: true });
    } catch (requestError) {
      setError(requestError.message);
      setStatus('idle');
    }
  }

  return (
    <section className="auth-page">
      <div className="auth-copy"><p className="hero-kicker">JOIN THE LIBRARY</p><h1>Make room for<br /><em>good stories.</em></h1><p>Create your patron account to reserve a quiet place to read, work, and wonder.</p></div>
      <form className="auth-form" onSubmit={handleSubmit}>
        <h2>Create account</h2>
        {error && <p className="form-error" role="alert">{error}</p>}
        <label>Name<input name="name" type="text" value={form.name} onChange={handleChange} required autoComplete="name" /></label>
        <label>Email<input name="email" type="email" value={form.email} onChange={handleChange} required autoComplete="email" /></label>
        <label>Password<input name="password" type="password" value={form.password} onChange={handleChange} minLength="8" required autoComplete="new-password" /></label>
        <button className="primary-button form-submit" type="submit" disabled={status === 'loading'}>{status === 'loading' ? 'Creating…' : 'Create account'}</button>
        <p className="form-footnote">Already a patron? <Link to="/login">Log in</Link></p>
      </form>
    </section>
  );
}

export default RegisterPage;
