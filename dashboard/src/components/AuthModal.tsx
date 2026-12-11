import React, { useState } from 'react';
import { X, Mail, LogOut, Cloud, CloudOff, Check } from 'lucide-react';
import type { User } from '@supabase/supabase-js';
import { supabase, isSupabaseConfigured } from '../lib/supabase';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  user: User | null;
  syncStatus: 'local' | 'syncing' | 'synced' | 'error';
}

export const AuthModal: React.FC<AuthModalProps> = ({ isOpen, onClose, user, syncStatus }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [mode, setMode] = useState<'signin' | 'signup'>('signin');
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);

  if (!isOpen) return null;

  const handleGoogle = async () => {
    if (!supabase) return;
    setLoading(true);
    setMsg(null);
    const { error } = await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: { redirectTo: window.location.origin },
    });
    if (error) setMsg({ type: 'err', text: error.message });
    setLoading(false);
  };

  const handleEmailAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!supabase) return;
    setLoading(true);
    setMsg(null);
    const { error } =
      mode === 'signin'
        ? await supabase.auth.signInWithPassword({ email, password })
        : await supabase.auth.signUp({ email, password });
    if (error) {
      setMsg({ type: 'err', text: error.message });
    } else if (mode === 'signup') {
      setMsg({ type: 'ok', text: 'Account created! Check your email if confirmation is enabled.' });
    } else {
      onClose();
    }
    setLoading(false);
  };

  const handleSignOut = async () => {
    if (!supabase) return;
    await supabase.auth.signOut();
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-xs">
      <div className="w-full max-w-md bg-[#161b22] border border-[#30363d] rounded-lg shadow-2xl overflow-hidden">
        <div className="flex items-center justify-between px-4 py-3 border-b border-[#30363d]">
          <div className="flex items-center gap-2">
            {isSupabaseConfigured ? (
              <Cloud className="w-4 h-4 text-[#3fb950]" />
            ) : (
              <CloudOff className="w-4 h-4 text-[#8b949e]" />
            )}
            <h2 className="text-sm font-semibold text-[#e6edf3]">Supabase Cloud Sync</h2>
          </div>
          <button onClick={onClose} className="p-1 rounded-md text-[#8b949e] hover:text-[#e6edf3] hover:bg-[#21262d]">
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-4 space-y-4">
          {!isSupabaseConfigured ? (
            <div className="space-y-3 text-xs text-[#8b949e] leading-relaxed">
              <p className="text-[#e6edf3] font-medium">Local-only mode is active.</p>
              <p>
                To enable cross-device sync between your phone and PC on Vercel, add these environment variables in Vercel and your <code className="text-[#e6edf3] bg-[#0d1117] px-1.5 py-0.5 rounded border border-[#30363d]">.env.local</code>:
              </p>
              <pre className="bg-[#0d1117] border border-[#30363d] rounded-md p-2.5 text-[11px] font-mono text-[#79c0ff] overflow-x-auto">
                {`VITE_SUPABASE_URL=...\nVITE_SUPABASE_ANON_KEY=...`}
              </pre>
              <p>
                Then run <code className="text-[#e6edf3] bg-[#0d1117] px-1.5 py-0.5 rounded border border-[#30363d]">supabase/schema.sql</code> in your Supabase SQL Editor.
              </p>
            </div>
          ) : user ? (
            <div className="space-y-4">
              <div className="flex items-center justify-between p-3 rounded-md bg-[#0d1117] border border-[#30363d]">
                <div className="min-w-0">
                  <div className="text-xs font-medium text-[#e6edf3] truncate">{user.email}</div>
                  <div className="text-[11px] text-[#3fb950] flex items-center gap-1 mt-0.5">
                    <Check className="w-3 h-3" />
                    {syncStatus === 'syncing' ? 'Syncing...' : 'Synced with Supabase'}
                  </div>
                </div>
                <button
                  onClick={handleSignOut}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-[#21262d] hover:bg-[#30363d] border border-[#30363d] text-xs font-medium text-[#f85149]"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  Sign out
                </button>
              </div>
            </div>
          ) : (
            <div className="space-y-3">
              <button
                onClick={handleGoogle}
                disabled={loading}
                className="w-full flex items-center justify-center gap-2 py-2 px-3 rounded-md bg-[#21262d] hover:bg-[#30363d] border border-[#30363d] text-xs font-medium text-[#e6edf3] transition-colors"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" aria-hidden="true">
                  <path
                    fill="#EA4335"
                    d="M12 10.2v3.9h5.4c-.2 1.3-1.5 3.9-5.4 3.9-3.3 0-6-2.7-6-6s2.7-6 6-6c1.9 0 3.1.8 3.8 1.5l2.6-2.5C16.7 3.5 14.6 2.6 12 2.6 6.8 2.6 2.6 6.8 2.6 12s4.2 9.4 9.4 9.4c5.4 0 9-3.8 9-9.2 0-.6-.1-1.1-.2-1.6H12z"
                  />
                </svg>
                Continue with Google
              </button>

              <div className="relative flex py-1 items-center">
                <div className="flex-grow border-t border-[#30363d]" />
                <span className="flex-shrink mx-3 text-[11px] text-[#8b949e]">or email</span>
                <div className="flex-grow border-t border-[#30363d]" />
              </div>

              <form onSubmit={handleEmailAuth} className="space-y-2.5">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email address"
                  className="w-full rounded-md bg-[#0d1117] border border-[#30363d] px-3 py-2 text-xs text-[#e6edf3] placeholder:text-[#6e7681] focus:outline-none focus:border-[#58a6ff]"
                />
                <input
                  type="password"
                  required
                  minLength={6}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Password (min 6 chars)"
                  className="w-full rounded-md bg-[#0d1117] border border-[#30363d] px-3 py-2 text-xs text-[#e6edf3] placeholder:text-[#6e7681] focus:outline-none focus:border-[#58a6ff]"
                />
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full flex items-center justify-center gap-1.5 py-2 rounded-md bg-[#238636] hover:bg-[#2ea043] text-white text-xs font-medium transition-colors"
                >
                  <Mail className="w-3.5 h-3.5" />
                  {mode === 'signin' ? 'Sign in' : 'Create account'}
                </button>
              </form>

              <div className="text-center">
                <button
                  type="button"
                  onClick={() => setMode(mode === 'signin' ? 'signup' : 'signin')}
                  className="text-[11px] text-[#58a6ff] hover:underline"
                >
                  {mode === 'signin' ? "Don't have an account? Sign up" : 'Already have an account? Sign in'}
                </button>
              </div>

              {msg && (
                <p className={`text-xs ${msg.type === 'ok' ? 'text-[#3fb950]' : 'text-[#f85149]'}`}>
                  {msg.text}
                </p>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
