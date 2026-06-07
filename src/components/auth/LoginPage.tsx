import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import { Button } from '../ui/button';

export const LoginPage: React.FC = () => {
  const { user, loginWithGoogle, loading } = useAuth();
  const navigate = useNavigate();
  const [error, setError] = useState<string | null>(null);
  const [authLoading, setAuthLoading] = useState(false);

  useEffect(() => {
    // If authenticated, redirect to Dashboard
    if (user) {
      navigate('/', { replace: true });
    }
  }, [user, navigate]);

  const handleLogin = async () => {
    setError(null);
    setAuthLoading(true);
    try {
      await loginWithGoogle();
      navigate('/', { replace: true });
    } catch (err: any) {
      console.error(err);
      setError(err.message || 'Authentication failed. Please try again.');
    } finally {
      setAuthLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex flex-col items-center justify-center space-y-4">
        <div className="w-12 h-12 rounded-full border-4 border-border border-t-accent animate-spin"></div>
        <p className="text-muted font-mono text-sm tracking-wider animate-pulse">
          VERIFYING SESSION...
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center p-4 relative overflow-hidden">
      {/* Decorative neon ambient glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-accent opacity-[0.03] blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-1/4 left-1/3 w-[500px] h-[500px] bg-easy opacity-[0.015] blur-[150px] rounded-full pointer-events-none" />

      {/* Main card */}
      <div className="w-full max-w-md bg-surface border border-accent/40 p-8 md:p-10 rounded-lg shadow-2xl relative z-10 transition-all duration-300 hover:border-accent hover:shadow-neon">
        
        {/* Wordmark logo */}
        <div className="text-center space-y-3 mb-10">
          <div className="inline-flex items-center justify-center space-x-2">
            {/* Custom glowing terminal-like bracket icon */}
            <span className="text-accent text-3xl font-mono font-bold animate-pulse">&lt;</span>
            <h1 className="text-3xl font-mono font-extrabold tracking-wider text-white bg-clip-text select-none">
              Code<span className="text-accent drop-shadow-[0_0_8px_rgba(0,229,255,0.3)]">Vault</span>
            </h1>
            <span className="text-accent text-3xl font-mono font-bold animate-pulse">/&gt;</span>
          </div>
          <p className="text-muted text-sm font-sans tracking-wide max-w-xs mx-auto">
            A developer-focused workspace to store and optimize your coding solutions.
          </p>
        </div>

        {/* Action area */}
        <div className="space-y-6">
          <Button
            onClick={handleLogin}
            disabled={authLoading}
            className="w-full bg-surface hover:bg-surface-raised text-white border border-accent/30 hover:border-accent py-6 flex items-center justify-center space-x-3 transition-all duration-200 hover:shadow-neon"
          >
            {authLoading ? (
              <div className="w-5 h-5 rounded-full border-2 border-white/20 border-t-accent animate-spin" />
            ) : (
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" fill="#FBBC05"/>
                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" fill="#EA4335"/>
              </svg>
            )}
            <span className="font-mono text-sm tracking-wide">
              {authLoading ? 'AUTHENTICATING...' : 'CONTINUE WITH GOOGLE'}
            </span>
          </Button>

          {error && (
            <div className="bg-hard/10 border border-hard/30 rounded p-3 text-center">
              <p className="text-hard text-xs font-mono tracking-wide">
                ERROR: {error}
              </p>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="mt-8 text-center">
          <p className="text-disabled text-xs font-mono tracking-widest uppercase">
            SECURE ACCESS PORTAL
          </p>
        </div>
      </div>
    </div>
  );
};
