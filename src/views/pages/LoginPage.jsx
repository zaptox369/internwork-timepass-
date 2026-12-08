import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuthController } from '../../controllers/useAuthController';
import HoverLink from '../components/HoverLink';

export default function LoginPage() {
  const {
    brandName,
    user,
    isAuthenticated,
    loading,
    error,
    notice,
    login,
    logout,
  } = useAuthController();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    await login({ email, password });
  };

  return (
    <div className="max-w-[560px] mx-auto px-4 md:px-8 py-16 md:py-24">
      <div className="border border-ink p-8 md:p-12 space-y-8">
        <div className="border-b border-line pb-5">
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-brown mb-2">
            CLIENT ACCESS &mdash; {brandName}
          </p>
          <h1 className="font-display font-bold uppercase text-4xl md:text-5xl tracking-[-0.04em]">
            SIGN IN
          </h1>
        </div>

        {isAuthenticated ? (
          <div className="space-y-6">
            <div className="bg-ink text-beige p-5 space-y-1 font-mono text-xs uppercase tracking-widest">
              <p className="text-red">ACTIVE SESSION</p>
              <p>{user.name}</p>
              <p className="text-beige/60">{user.email}</p>
            </div>
            <div className="flex flex-wrap gap-4">
              <Link to="/products" className="brutal-btn">
                CONTINUE TO SHOP
              </Link>
              <button
                type="button"
                onClick={logout}
                className="brutal-btn-outline"
              >
                SIGN OUT
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-6">
            {error && (
              <p className="border border-red p-3 font-mono text-xs uppercase text-red">
                {error}
              </p>
            )}
            {notice && (
              <p className="bg-red text-beige p-3 font-mono text-xs uppercase font-bold">
                {notice}
              </p>
            )}

            <div>
              <label
                htmlFor="login-email"
                className="block font-mono text-[10px] uppercase tracking-[0.2em] text-ink/70"
              >
                EMAIL
              </label>
              <input
                id="login-email"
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
                htmlFor="login-password"
                className="block font-mono text-[10px] uppercase tracking-[0.2em] text-ink/70"
              >
                PASSWORD
              </label>
              <input
                id="login-password"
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
              {loading ? 'AUTHENTICATING...' : 'SIGN IN'}
            </button>

            <p className="font-mono text-xs uppercase tracking-wider text-ink/70 pt-2">
              NEW CLIENT?{' '}
              <HoverLink to="/register" className="text-ink font-bold">
                CREATE ACCOUNT
              </HoverLink>
            </p>
          </form>
        )}
      </div>
    </div>
  );
}
