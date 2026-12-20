import { useState } from 'react';
import {
  ActivityIndicator,
  Image,
  KeyboardAvoidingView,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { Icon, Logo } from '../components/Icon';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useAuth } from '../lib/auth';
import { isConfigured } from '../lib/supabase';
import { colors, fonts } from '../lib/theme';
import { Sticker } from '../components/Sticker';
import { EyeIcon } from '../components/EyeIcon';

/** Google adalah jalur utama (akun baru dibuat otomatis). Username + password hanya untuk akun lama. */
export function LoginScreen() {
  const { signIn, signInWithGoogle } = useAuth();
  const insets = useSafeAreaInsets();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPw, setShowPw] = useState(false);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const [googleBusy, setGoogleBusy] = useState(false);
  const [showUsername, setShowUsername] = useState(false);

  const submit = async () => {
    setError('');
    if (!username.trim() || !password) return setError('Username dan password wajib diisi.');
    setBusy(true);
    try {
      await signIn(username, password);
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
              {'Laporkan jalan dan trotoar rusak.\nPantau sampai diperbaiki.'}
            </Text>
            <View style={styles.dash} />
          </View>
        </View>

        <View style={styles.formWrap}>
          <Sticker innerStyle={styles.form} radius={16}>
            <Text style={styles.formTitle}>Masuk</Text>
            <Text style={styles.intro}>Pakai akun Google kamu. Kalau belum punya akun LaporJalan, akunmu langsung dibuatkan.</Text>

            {!isConfigured && (
              <Text style={styles.warn}>Supabase belum dikonfigurasi. Isi mobile/.env (lihat README) lalu restart Expo.</Text>
            )}

            <Pressable
              onPress={busy ? undefined : google}
              disabled={busy}
              android_ripple={{ color: 'rgba(0,0,0,0.06)' }}
              style={({ pressed }) => [styles.googleBtn, pressed && { backgroundColor: '#F4F6F5' }, busy && { opacity: 0.6 }]}
              accessibilityRole="button"
              accessibilityLabel="Lanjutkan dengan Google"
            >
              {googleBusy ? (
                <ActivityIndicator color={colors.primary} />
              ) : (
                <>
                  <Image source={require('../../assets/google-g.png')} style={styles.googleLogo} />
                  <Text style={styles.googleText}>Lanjutkan dengan Google</Text>
                </>
              )}
            </Pressable>

            {!!error && <Text style={styles.error}>{error}</Text>}

            {showUsername ? (
              <>
                <View style={styles.orRow}>
                  <View style={styles.orLine} />
                  <Text style={styles.orText}>atau pakai akun lama</Text>
                  <View style={styles.orLine} />
                </View>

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

                <Pressable
                  onPress={busy ? undefined : submit}
                  disabled={busy}
                  android_ripple={{ color: 'rgba(255,255,255,0.2)' }}
                  style={({ pressed }) => [styles.primaryBtn, pressed && { backgroundColor: colors.primaryDark }]}
                  accessibilityRole="button"
                  accessibilityLabel="Masuk dengan username"
                >
                  {busy && !googleBusy ? <ActivityIndicator color="#fff" /> : <Text style={styles.primaryText}>Masuk</Text>}
                </Pressable>
              </>
            ) : (
              <Pressable
                onPress={() => {
                  setError('');
                  setShowUsername(true);
                }}
                disabled={busy}
                style={({ pressed }) => [styles.linkBtn, pressed && { opacity: 0.6 }]}
                accessibilityRole="button"
              >
                <Text style={styles.linkText}>Punya akun lama? Masuk dengan username</Text>
              </Pressable>
            )}
          </Sticker>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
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
  intro: { color: colors.muted, fontSize: 14, lineHeight: 20, marginTop: 4 },
  linkBtn: { minHeight: 48, marginTop: 10, alignItems: 'center', justifyContent: 'center' },
  linkText: { color: colors.primary, fontWeight: '600', fontSize: 14 },
});