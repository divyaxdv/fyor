import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import type { Session, User } from '@supabase/supabase-js';
import { isSupabaseConfigured, supabase } from '@/lib/supabase';

type AuthState = {
  session: Session | null;
  user: User | null;
  loading: boolean;
  configured: boolean;
  isEmailVerified: boolean;
  signUp: (email: string, password: string) => Promise<{ needsVerification: boolean; error?: string }>;
  signIn: (email: string, password: string) => Promise<{ verified?: boolean; error?: string }>;
  signOut: () => Promise<void>;
  refreshSession: () => Promise<{ verified: boolean }>;
  resendVerification: (email: string) => Promise<{ error?: string }>;
};

const AuthContext = createContext<AuthState | null>(null);

function isVerified(user: User | null | undefined) {
  if (!user) return false;
  return Boolean(user.email_confirmed_at);
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!isSupabaseConfigured) {
      setLoading(false);
      return;
    }

    let mounted = true;

    void supabase.auth.getSession().then(({ data }) => {
      if (!mounted) return;
      setSession(data.session);
      setLoading(false);
    });

    const { data } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      setSession(nextSession);
      setLoading(false);
    });

    return () => {
      mounted = false;
      data.subscription.unsubscribe();
    };
  }, []);

  const signUp = useCallback(async (email: string, password: string) => {
    if (!isSupabaseConfigured) {
      return { needsVerification: false, error: 'Supabase is not configured yet. Add keys to .env.local.' };
    }

    const { data, error } = await supabase.auth.signUp({ email, password });
    if (error) return { needsVerification: false, error: error.message };

    const needsVerification = !data.session || !isVerified(data.user);
    return { needsVerification };
  }, []);

  const signIn = useCallback(async (email: string, password: string) => {
    if (!isSupabaseConfigured) {
      return { error: 'Supabase is not configured yet. Add keys to .env.local.' };
    }

    const { data, error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) return { error: error.message };
    return { verified: isVerified(data.user) };
  }, []);

  const signOut = useCallback(async () => {
    if (!isSupabaseConfigured) return;
    await supabase.auth.signOut();
  }, []);

  const refreshSession = useCallback(async () => {
    if (!isSupabaseConfigured) return { verified: false };
    const { data } = await supabase.auth.refreshSession();
    const next = data.session;
    setSession(next);
    return { verified: isVerified(next?.user) };
  }, []);

  const resendVerification = useCallback(async (email: string) => {
    if (!isSupabaseConfigured) {
      return { error: 'Supabase is not configured yet. Add keys to .env.local.' };
    }

    const { error } = await supabase.auth.resend({
      type: 'signup',
      email,
    });
    if (error) return { error: error.message };
    return {};
  }, []);

  const value = useMemo<AuthState>(
    () => ({
      session,
      user: session?.user ?? null,
      loading,
      configured: isSupabaseConfigured,
      isEmailVerified: isVerified(session?.user),
      signUp,
      signIn,
      signOut,
      refreshSession,
      resendVerification,
    }),
    [session, loading, signUp, signIn, signOut, refreshSession, resendVerification],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return ctx;
}
