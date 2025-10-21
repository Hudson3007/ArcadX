import React, { useState } from 'react';
import { User } from '../types';
import * as authService from '../services/authService';
import InputField from '../components/InputField';
import Button from '../components/Button';
import { GoogleIcon, AppleIcon, SpinnerIcon } from '../components/Icons';

interface LoginScreenProps {
  onLoginSuccess: (user: User) => void;
  onNavigateToSignup: () => void;
}

const LoginScreen: React.FC<LoginScreenProps> = ({ onLoginSuccess, onNavigateToSignup }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loadingProvider, setLoadingProvider] = useState<string | null>(null);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoadingProvider('form');

    const result = await authService.login(username, password);

    setLoadingProvider(null);
    if (result.success && result.user) {
      onLoginSuccess(result.user);
    } else {
      setError(result.message || 'Invalid username or password.');
    }
  };
  
  const handleSocialLogin = async (provider: 'google' | 'apple') => {
    setError(null);
    setLoadingProvider(provider);

    const result = provider === 'google'
      ? await authService.signInWithGoogle()
      : await authService.signInWithApple();
    
    setLoadingProvider(null);
    if (result.success && result.user) {
      onLoginSuccess(result.user);
    } else {
      setError(result.message || `Failed to sign in with ${provider}.`);
    }
  };

  const isLoading = loadingProvider !== null;

  return (
    <div className="flex flex-col min-h-screen p-4 justify-center items-center bg-light-bg dark:bg-dark-bg">
      <div className="w-full max-w-md text-center mb-8">
        <h1 className="font-orbitron text-5xl font-bold">ArcadX</h1>
        <p className="text-gray-500 dark:text-gray-400 mt-2">Log in to continue</p>
      </div>
      
      <div className="w-full max-w-md">
        <form onSubmit={handleLogin} className="space-y-6">
          {error && <p className="text-red-500 text-center bg-red-500/10 p-3 rounded-lg">{error}</p>}
          <InputField
            id="username"
            type="text"
            label="Username"
            placeholder="Enter your username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            disabled={isLoading}
            required
          />
          <InputField
            id="password"
            type="password"
            label="Password"
            placeholder="••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            disabled={isLoading}
            required
          />
          <Button type="submit" size="lg" className="w-full flex justify-center" disabled={isLoading}>
            {loadingProvider === 'form' ? <SpinnerIcon className="w-6 h-6" /> : 'Log In'}
          </Button>
        </form>

        <div className="flex items-center my-6">
            <div className="flex-grow border-t border-gray-300 dark:border-gray-600"></div>
            <span className="flex-shrink mx-4 text-gray-500 dark:text-gray-400">OR</span>
            <div className="flex-grow border-t border-gray-300 dark:border-gray-600"></div>
        </div>

        <div className="space-y-4">
            <button
                onClick={() => handleSocialLogin('google')}
                disabled={isLoading}
                className="w-full flex items-center justify-center p-3 bg-white text-gray-700 rounded-lg border border-gray-300 hover:bg-gray-100 transition-colors font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
            >
                {loadingProvider === 'google' ? <SpinnerIcon className="w-6 h-6" /> : (
                    <>
                        <GoogleIcon className="w-6 h-6 mr-3" />
                        Sign In with Google
                    </>
                )}
            </button>
            <button
                onClick={() => handleSocialLogin('apple')}
                disabled={isLoading}
                className="w-full flex items-center justify-center p-3 bg-black text-white rounded-lg hover:bg-gray-800 transition-colors font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
            >
                {loadingProvider === 'apple' ? <SpinnerIcon className="w-6 h-6" /> : (
                    <>
                        <AppleIcon className="w-6 h-6 mr-3" />
                        Sign In with Apple
                    </>
                )}
            </button>
        </div>

        <div className="text-center mt-6">
            <p>
            Don't have an account?{' '}
            <button onClick={onNavigateToSignup} className="font-bold text-primary hover:underline" disabled={isLoading}>
                Sign Up
            </button>
            </p>
        </div>
      </div>
    </div>
  );
};

export default LoginScreen;