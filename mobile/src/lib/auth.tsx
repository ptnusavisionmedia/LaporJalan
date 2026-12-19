import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import type { Session } from '@supabase/supabase-js';
import * as WebBrowser from 'expo-web-browser';
import * as Linking from 'expo-linking';
import { supabase, usernameToEmail } from './supabase';

WebBrowser.maybeCompleteAuthSession();

interface AuthValue {
  session: Session | null;
  username: string;
  loading: boolean;
  signIn: (username: string, password: string) => Promise<void>;
  signUp: (username: string, password: string) => Promise<void>;
  signInWithGoogle: () => Promise<void>;
  updateUsername: (username: string) => Promise<void>;
  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthValue | null>(null);

export const USERNAME_RE = /^[a-z0-9_]{3,20}$/;

function friendly(message: string): string {
  const m = message.toLowerCase();
  if (m.includes('invalid login')) return 'Username atau password salah.';
  if (m.includes('already registered') || m.includes('already been registered'))
    return 'Username sudah dipakai, coba yang lain.';
  if (m.includes('email not confirmed'))
    return 'Akun belum aktif. Matikan "Confirm email" di pengaturan Supabase Auth.';
  if (m.includes('password')) return 'Password minimal 6 karakter.';
  if (m.includes('network') || m.includes('fetch')) return 'Tidak bisa terhubung ke server. Cek internet / konfigurasi .env.';
  return message;
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState(true);
  const [profileName, setProfileName] = useState('');

  useEffect(() => {
    supabase.auth
      .getSession()
      .then(({ data }) => setSession(data.session))
      .catch(() => setSession(null))
      .finally(() => setLoading(false));
    const { data } = supabase.auth.onAuthStateChange((_e, s) => setSession(s));
    return () => data.subscription.unsubscribe();
  }, []);

  const signIn = async (username: string, password: string) => {
    // Email auth tidak ikut berubah saat username diganti, jadi cari dulu lewat profiles.
    const { data: found } = await supabase.rpc('login_email', { p_username: username });
    const { error } = await supabase.auth.signInWithPassword({
      email: (found as string | null) || usernameToEmail(username),
      password,
    });
    if (error) throw new Error(friendly(error.message));
  };

  const signUp = async (username: string, password: string) => {
    const name = username.trim().toLowerCase();
    if (!USERNAME_RE.test(name)) throw new Error('Username 3-20 karakter: huruf kecil, angka, atau _.');
    const { data, error } = await supabase.auth.signUp({
      email: usernameToEmail(name),
      password,
      options: { data: { username: name } },
    });
    if (error) throw new Error(friendly(error.message));
    if (!data.session) throw new Error(friendly('email not confirmed'));
  };

  // Username yang tampil diambil dari tabel profiles (bisa diubah pengguna).
  const uid = session?.user.id;
  useEffect(() => {
    if (!uid) {
      setProfileName('');
      return;
    }
    supabase
      .from('profiles')
      .select('username')
      .eq('id', uid)
      .maybeSingle()
      .then(({ data }) => setProfileName(data?.username ?? ''));
  }, [uid]);

  const updateUsername = async (value: string) => {
    const name = value.trim().toLowerCase();
    if (!USERNAME_RE.test(name)) throw new Error('Username 3-20 karakter: huruf kecil, angka, atau _.');
    const { data, error } = await supabase.rpc('set_my_username', { new_username: name });
    if (error) throw new Error(friendly(error.message));
    setProfileName((data as string) ?? name);
  };

  const signInWithGoogle = async () => {
    const redirectTo = Linking.createURL('auth/callback');
    const { data, error } = await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: { redirectTo, skipBrowserRedirect: true, queryParams: { prompt: 'select_account' } },
    });
    if (error || !data?.url) throw new Error(friendly(error?.message ?? 'Gagal membuka login Google.'));
    const res = await WebBrowser.openAuthSessionAsync(data.url, redirectTo);
    if (res.type !== 'success') return; // dibatalkan pengguna
    const params = new URLSearchParams(res.url.split('#')[1] ?? res.url.split('?')[1] ?? '');
    const code = new URLSearchParams(res.url.split('?')[1]?.split('#')[0] ?? '').get('code');
    if (code) {
      const { error: e } = await supabase.auth.exchangeCodeForSession(code);
      if (e) throw new Error(friendly(e.message));
      return;
    }
    const access_token = params.get('access_token');
    const refresh_token = params.get('refresh_token');
    if (!access_token || !refresh_token) throw new Error('Login Google gagal. Coba lagi.');
    const { error: e } = await supabase.auth.setSession({ access_token, refresh_token });
    if (e) throw new Error(friendly(e.message));
  };

  const signOut = async () => {
    await supabase.auth.signOut();
  };

  const meta = session?.user.user_metadata;
  const username =
    profileName ||
    ((meta?.username as string | undefined) ??
      (meta?.full_name as string | undefined) ??
      session?.user.email?.split('@')[0] ??
      '');

  return (
    <AuthContext.Provider value={{ session, username, loading, signIn, signUp, signInWithGoogle, updateUsername, signOut }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthValue {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth harus di dalam AuthProvider');
  return ctx;
}
