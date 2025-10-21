import React, { useState, useContext } from 'react';
import * as authService from '../services/authService';
import InputField from '../components/InputField';
import Button from '../components/Button';
import { AppContext, AppContextType } from '../App';
import { User } from '../types';
import { GoogleIcon, AppleIcon, SpinnerIcon } from '../components/Icons';

interface SignupScreenProps {
  onNavigateToLogin: () => void;
  onLoginSuccess: (user: User) => void;
}

const SignupScreen: React.FC<SignupScreenProps> = ({ onNavigateToLogin, onLoginSuccess }) => {
  const context = useContext(AppContext) as AppContextType;
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  
  const [error, setError] = useState<string | null>(null);
  const [emailError, setEmailError] = useState<string | null>(null);
  const [isEmailValid, setIsEmailValid] = useState(false);
  
  const [success, setSuccess] = useState<string | null>(null);
  const [loadingProvider, setLoadingProvider] = useState<string | null>(null);

  const validateEmail = (value: string): boolean => {
    if (!value) {
      setEmailError('Email is required.');
      setIsEmailValid(false);
      return false;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(value)) {
      setEmailError("Please enter a valid email address.");
      setIsEmailValid(false);
      return false;
    }
    setEmailError(null);
    setIsEmailValid(true);
    return true;
  };

  const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setEmail(value);
    validateEmail(value);
  };

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccess(null);

    const isFormEmailValid = validateEmail(email);
    if (!isFormEmailValid) {
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }
    
    setLoadingProvider('form');
    const result = await authService.signup(username, email, password);
    setLoadingProvider(null);

    if (result.success) {
      setSuccess('Account created successfully! Please log in.');
      setTimeout(() => {
        onNavigateToLogin();
      }, 2000);
    } else {
      setError(result.message || 'An error occurred during signup.');
    }
  };

  const handleSocialSignup = async (provider: 'google' | 'apple') => {
    setError(null);
    setSuccess(null);
    setLoadingProvider(provider);

    const result = provider === 'google'
      ? await authService.signInWithGoogle()
      : await authService.signInWithApple();
      
    setLoadingProvider(null);
    if (result.success && result.user) {
      onLoginSuccess(result.user);
    } else {
      setError(result.message || `Failed to sign up with ${provider}.`);
    }
  };

  const isLoading = loadingProvider !== null;

  return (
    <div className="flex flex-col min-h-screen p-4 justify-center items-center bg-light-bg dark:bg-dark-bg">
      <div className="w-full max-w-md text-center mb-8">
        <h1 className="font-orbitron text-5xl font-bold">Create Account</h1>
        <p className="text-gray-500 dark:text-gray-400 mt-2">Join ArcadX</p>
      </div>
      
      <div className="w-full max-w-md">
        <form onSubmit={handleSignup} className="space-y-4">
          {error && <p className="text-red-500 text-center bg-red-500/10 p-3 rounded-lg">{error}</p>}
          {success && <p className="text-green-500 text-center bg-green-500/10 p-3 rounded-lg">{success}</p>}
          
          <InputField
            id="username"
            type="text"
            label="Username"
            placeholder="Choose a username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            disabled={isLoading}
            required
          />
          <InputField
            id="email"
            type="email"
            label="Email"
            placeholder="your@email.com"
            value={email}
            onChange={handleEmailChange}
            onBlur={(e) => validateEmail(e.target.value)}
            disabled={isLoading}
            required
            error={emailError}
            isValid={isEmailValid}
          />
          <InputField
            id="password"
            type="password"
            label="Password"
            placeholder="Create a password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            disabled={isLoading}
            required
          />
          <InputField
            id="confirmPassword"
            type="password"
            label="Confirm Password"
            placeholder="Confirm your password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            disabled={isLoading}
            required
          />
          
          <div className="pt-2">
              <Button type="submit" size="lg" className="w-full flex justify-center" disabled={isLoading || !!success}>
                  {loadingProvider === 'form' ? <SpinnerIcon className="w-6 h-6" /> : 'Create Account'}
              </Button>
          </div>
        </form>
        
        <div className="flex items-center my-6">
            <div className="flex-grow border-t border-gray-300 dark:border-gray-600"></div>
            <span className="flex-shrink mx-4 text-gray-500 dark:text-gray-400">OR</span>
            <div className="flex-grow border-t border-gray-300 dark:border-gray-600"></div>
        </div>

        <div className="space-y-4">
            <button
              onClick={() => handleSocialSignup('google')}
              disabled={isLoading}
              className="w-full flex items-center justify-center p-3 bg-white text-gray-700 rounded-lg border border-gray-300 hover:bg-gray-100 transition-colors font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loadingProvider === 'google' ? <SpinnerIcon className="w-6 h-6" /> : (
                <>
                  <GoogleIcon className="w-6 h-6 mr-3" />
                  Sign Up with Google
                </>
              )}
            </button>
            <button
              onClick={() => handleSocialSignup('apple')}
              disabled={isLoading}
              className="w-full flex items-center justify-center p-3 bg-black text-white rounded-lg hover:bg-gray-800 transition-colors font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loadingProvider === 'apple' ? <SpinnerIcon className="w-6 h-6" /> : (
                <>
                  <AppleIcon className="w-6 h-6 mr-3" />
                  Sign Up with Apple
                </>
              )}
            </button>
        </div>

        <div className="text-center mt-6">
          <p>
            Already have an account?{' '}
            <button onClick={onNavigateToLogin} className="font-bold text-primary hover:underline" disabled={isLoading}>
              Log In
            </button>
          </p>
        </div>
      </div>
    </div>
  );
};

export default SignupScreen;