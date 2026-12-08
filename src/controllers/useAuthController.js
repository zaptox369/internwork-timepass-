import { useState } from 'react';
import { useAuthContext } from '../context/AuthContext';
import { loginRequest, registerRequest } from '../services/authService';
import { BRAND_NAME } from '../models/brand';

export function useAuthController() {
  const { user, isAuthenticated, signIn, signOut } = useAuthContext();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');

  const login = async ({ email, password }) => {
    setError('');
    setNotice('');
    setLoading(true);
    try {
      const account = await loginRequest({ email, password });
      signIn(account);
      setNotice(`SIGNED IN AS ${account.name}`);
      return true;
    } catch (err) {
      setError(err.message || 'Login failed.');
      return false;
    } finally {
      setLoading(false);
    }
  };

  const register = async ({ name, email, password }) => {
    setError('');
    setNotice('');
    setLoading(true);
    try {
      const account = await registerRequest({ name, email, password });
      signIn(account);
      setNotice(`ACCOUNT CREATED FOR ${account.name}`);
      return true;
    } catch (err) {
      setError(err.message || 'Registration failed.');
      return false;
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    signOut();
    setNotice('');
    setError('');
  };

  return {
    brandName: BRAND_NAME,
    user,
    isAuthenticated,
    loading,
    error,
    notice,
    login,
    register,
    logout,
  };
}
