import { useState } from 'react';
import {
  ActivityIndicator,
  Image,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { Icon, Logo } from '../components/Icon';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useAuth } from '../lib/auth';
import { isConfigured } from '../lib/supabase';
import { colors, fonts } from '../lib/theme';
import { Sticker } from '../components/Sticker';
import { EyeIcon } from '../components/EyeIcon';

type AuthStack = { Login: undefined; Register: undefined; Tabs: undefined; ReportDetail: { id: string } };

function AuthForm({ mode, onSwitch }: { mode: 'login' | 'register'; onSwitch: () => void }) {
  const { signIn, signUp, signInWithGoogle } = useAuth();
  const insets = useSafeAreaInsets();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPw, setShowPw] = useState(false);
  const [confirm, setConfirm] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const [googleBusy, setGoogleBusy] = useState(false);
  const isLogin = mode === 'login';

  const submit = async () => {
    setError('');
    if (!username.trim() || !password) return setError('Username dan password wajib diisi.');
    if (!isLogin && password !== confirm) return setError('Konfirmasi password tidak sama.');
    setBusy(true);
    try {
      if (isLogin) await signIn(username, password);
      else await signUp(username, password);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Terjadi kesalahan.');
    } finally {
      setBusy(false);
    }
  };

  const google = async () => {
    setError('');
    setBusy(true);
    setGoogleBusy(true);
    try {
      await signInWithGoogle();
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Terjadi kesalahan.');
    } finally {
      setBusy(false);
      setGoogleBusy(false);
    }
  };

  return (
    <KeyboardAvoidingView style={{ flex: 1, backgroundColor: colors.bg }} behavior="padding">
      <ScrollView
        contentContainerStyle={[styles.wrap, { paddingBottom: insets.bottom + 16 }]}
        keyboardShouldPersistTaps="handled"
        automaticallyAdjustKeyboardInsets
      >
        <View style={[styles.hero, { marginTop: insets.top + 12 }]}>
          <View style={styles.heroInner}>
            <View style={styles.logo}>
              <Logo size={48} radius={12} />
            </View>
            <Text style={styles.brand}>LaporJalan</Text>
            <Text style={styles.sub}>
              {isLogin ? 'Laporkan jalan dan trotoar rusak.\nPantau sampai diperbaiki.' : 'Bantu perbaiki jalan\ndi sekitar tempat tinggalmu.'}
            </Text>
            <View style={styles.dash} />
          </View>
        </View>

        <View style={styles.formWrap}>
          <Sticker innerStyle={styles.form} radius={16}>
            <Text style={styles.formTitle}>{isLogin ? 'Masuk' : 'Buat akun'}</Text>

            {!isConfigured && (
              <Text style={styles.warn}>Supabase belum dikonfigurasi. Isi mobile/.env (lihat README) lalu restart Expo.</Text>
            )}

            <Text style={styles.label}>Username</Text>
            <View style={styles.inputRow}>
              <Icon name="profil" size={31} />
              <TextInput
                style={styles.input}
                value={username}
                onChangeText={setUsername}
                autoCapitalize="none"
                autoCorrect={false}
                placeholder="contoh: budi_123"
                placeholderTextColor={colors.muted}
              />
            </View>

            <Text style={styles.label}>Password</Text>
            <View style={styles.inputRow}>
              <Icon name="password" size={31} />
              <TextInput
                style={styles.input}
                value={password}
                onChangeText={setPassword}
                secureTextEntry={!showPw}
                autoCapitalize="none"
                autoCorrect={false}
                placeholder="minimal 6 karakter"
                placeholderTextColor={colors.muted}
              />
              <Pressable onPress={() => setShowPw((v) => !v)} hitSlop={12} style={styles.eyeBtn} accessibilityRole="button" accessibilityLabel={showPw ? 'Sembunyikan password' : 'Tampilkan password'}>
                <EyeIcon off={showPw} size={28} />
              </Pressable>
            </View>

            {!isLogin && (
              <>
                <Text style={styles.label}>Ulangi password</Text>
                <View style={styles.inputRow}>
                  <Icon name="password" size={31} />
                  <TextInput
                    style={styles.input}
                    value={confirm}
                    onChangeText={setConfirm}
                    secureTextEntry={!showPw}
                    autoCapitalize="none"
                    autoCorrect={false}
                    placeholderTextColor={colors.muted}
                  />
                <Pressable onPress={() => setShowPw((v) => !v)} hitSlop={12} style={styles.eyeBtn} accessibilityRole="button" accessibilityLabel={showPw ? 'Sembunyikan password' : 'Tampilkan password'}>
                  <EyeIcon off={showPw} size={28} />
                </Pressable>
                </View>
              </>
            )}

            {!!error && <Text style={styles.error}>{error}</Text>}

            <Pressable
              onPress={busy ? undefined : submit}
              disabled={busy}
              android_ripple={{ color: 'rgba(255,255,255,0.2)' }}
              style={({ pressed }) => [styles.primaryBtn, pressed && { backgroundColor: colors.primaryDark }]}
              accessibilityRole="button"
              accessibilityLabel={isLogin ? 'Masuk' : 'Daftar sekarang'}
            >
              {busy && !googleBusy ? <ActivityIndicator color="#fff" /> : <Text style={styles.primaryText}>{isLogin ? 'Masuk' : 'Daftar sekarang'}</Text>}
            </Pressable>

            <View style={styles.orRow}>
              <View style={styles.orLine} />
              <Text style={styles.orText}>atau</Text>
              <View style={styles.orLine} />
            </View>

            <Pressable
              onPress={busy ? undefined : google}
              disabled={busy}
              android_ripple={{ color: 'rgba(0,0,0,0.06)' }}
              style={({ pressed }) => [styles.googleBtn, pressed && { backgroundColor: '#F4F6F5' }, busy && { opacity: 0.6 }]}
              accessibilityRole="button"
              accessibilityLabel={isLogin ? 'Masuk dengan Google' : 'Daftar dengan Google'}
            >
              {googleBusy ? (
                <ActivityIndicator color={colors.primary} />
              ) : (
                <>
                  <Image source={require('../../assets/google-g.png')} style={styles.googleLogo} />
                  <Text style={styles.googleText}>{isLogin ? 'Masuk dengan Google' : 'Daftar dengan Google'}</Text>
                </>
              )}
            </Pressable>
          </Sticker>

          <View style={styles.switchWrap}>
            <Text style={styles.switch}>{isLogin ? 'Belum punya akun?' : 'Sudah punya akun?'}</Text>
            <Pressable
              onPress={onSwitch}
              android_ripple={{ color: 'rgba(11,93,75,0.12)' }}
              style={({ pressed }) => [styles.switchBtn, pressed && { backgroundColor: colors.primarySoft }]}
              accessibilityRole="button"
              accessibilityLabel={isLogin ? 'Buat akun baru' : 'Masuk ke akun'}
            >
              <Text style={styles.switchBtnText}>{isLogin ? 'Buat akun baru' : 'Masuk ke akun'}</Text>
            </Pressable>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

export function LoginScreen({ navigation }: NativeStackScreenProps<AuthStack, 'Login'>) {
  return <AuthForm mode="login" onSwitch={() => navigation.navigate('Register')} />;
}

export function RegisterScreen({ navigation }: NativeStackScreenProps<AuthStack, 'Register'>) {
  return <AuthForm mode="register" onSwitch={() => navigation.navigate('Login')} />;
}

const styles = StyleSheet.create({
  wrap: { flexGrow: 1 },
  hero: { backgroundColor: colors.primary, marginHorizontal: 12, borderRadius: 20, padding: 6, width: '100%', maxWidth: 520, alignSelf: 'center' },
  heroInner: { borderWidth: 1.5, borderColor: 'rgba(255,255,255,0.85)', borderRadius: 15, padding: 22, paddingBottom: 18 },
  logo: { width: 48, height: 48, borderRadius: 12, backgroundColor: '#fff', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' },
  brand: { fontSize: 40, fontFamily: fonts.displayBold, color: '#fff', marginTop: 14, lineHeight: 46 },
  sub: { fontSize: 16, color: '#CFE5DE', lineHeight: 22, marginTop: 4 },
  dash: { borderTopWidth: 2, borderStyle: 'dashed', borderColor: 'rgba(255,255,255,0.5)', marginTop: 20 },
  formWrap: { paddingHorizontal: 20, paddingTop: 16, paddingBottom: 24, width: '100%', maxWidth: 520, alignSelf: 'center' },
  form: { padding: 20 },
  formTitle: { fontSize: 30, fontFamily: fonts.displayBold, color: colors.ink },
  label: { fontWeight: '600', color: colors.ink, marginBottom: 6, marginTop: 14 },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    borderWidth: 1,
    borderColor: '#C3CBC7',
    borderRadius: 10,
    paddingHorizontal: 12,
    backgroundColor: '#fff',
  },
  eyeBtn: { paddingHorizontal: 4, paddingVertical: 6 },
  input: { flex: 1, paddingVertical: 12, fontSize: 16, color: colors.ink },
  btn: { paddingVertical: 14, alignItems: 'center' },
  btnText: { color: '#fff', fontWeight: '700', fontSize: 16 },
  error: { color: colors.danger, marginTop: 12, fontWeight: '600' },
  warn: { backgroundColor: '#FDF4D6', color: colors.ink, padding: 10, borderRadius: 8, marginTop: 10, borderWidth: 1, borderColor: '#ECD68A' },
  primaryBtn: { marginTop: 22, height: 54, borderRadius: 12, backgroundColor: colors.primary, alignItems: 'center', justifyContent: 'center', shadowColor: colors.primary, shadowOpacity: 0.25, shadowRadius: 8, shadowOffset: { width: 0, height: 3 }, elevation: 3, overflow: 'hidden' },
  primaryText: { color: '#fff', fontWeight: '700', fontSize: 17, letterSpacing: 0.2 },
  orRow: { flexDirection: 'row', alignItems: 'center', gap: 12, marginTop: 20 },
  orLine: { flex: 1, height: 1, backgroundColor: colors.line },
  orText: { color: colors.muted, fontSize: 13 },
  googleBtn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 12, marginTop: 16, height: 54, borderRadius: 12, borderWidth: 1.5, borderColor: '#DADCE0', backgroundColor: '#fff', overflow: 'hidden' },
  googleLogo: { width: 22, height: 22 },
  googleText: { fontWeight: '600', fontSize: 16, color: '#1F2937' },
  switchWrap: { marginTop: 24, alignItems: 'center', gap: 10 },
  switchBtn: { width: '100%', height: 52, borderRadius: 12, borderWidth: 2, borderColor: colors.primary, alignItems: 'center', justifyContent: 'center', backgroundColor: 'transparent', overflow: 'hidden' },
  switchBtnText: { color: colors.primary, fontWeight: '700', fontSize: 16 },
  switch: { textAlign: 'center', color: colors.text },
});