import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuthController } from '../../controllers/useAuthController';
import HoverLink from '../components/HoverLink';

export default function RegisterPage() {
  const { brandName, loading, error, register } = useAuthController();
  const navigate = useNavigate();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    const ok = await register({ name, email, password });
    if (ok) {
      navigate('/login');
    }
  };

  return (
    <div className="max-w-[560px] mx-auto px-4 md:px-8 py-16 md:py-24">
      <div className="border border-ink p-8 md:p-12 space-y-8">
        <div className="border-b border-line pb-5">
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-brown mb-2">
            NEW CLIENT / UI ONLY &mdash; {brandName}
          </p>
          <h1 className="font-display font-bold uppercase text-4xl md:text-5xl tracking-[-0.04em]">
            REGISTER
          </h1>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {error && (
            <p className="border border-red p-3 font-mono text-xs uppercase text-red">
              {error}
            </p>
          )}

          <div>
            <label
              htmlFor="register-name"
              className="block font-mono text-[10px] uppercase tracking-[0.2em] text-ink/70"
            >
              FULL NAME
            </label>
            <input
              id="register-name"
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="SORA TAKAHASHI"
              className="brutal-input"
            />
          </div>

          <div>
            <label
              htmlFor="register-email"
              className="block font-mono text-[10px] uppercase tracking-[0.2em] text-ink/70"
            >
              EMAIL
            </label>
            <input
              id="register-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="CLIENT@DOMAIN.COM"
              className="brutal-input"
            />
          </div>

          <div>
            <label
              htmlFor="register-password"
              className="block font-mono text-[10px] uppercase tracking-[0.2em] text-ink/70"
            >
              PASSWORD
            </label>
            <input
              id="register-password"
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="brutal-input"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="brutal-btn w-full py-4"
          >
            {loading ? 'CREATING...' : 'CREATE ACCOUNT'}
          </button>

          <p className="font-mono text-xs uppercase tracking-wider text-ink/70 pt-2">
            ALREADY REGISTERED?{' '}
            <HoverLink to="/login" className="text-ink font-bold">
              SIGN IN
            </HoverLink>
          </p>
        </form>
      </div>
    </div>
  );
}
