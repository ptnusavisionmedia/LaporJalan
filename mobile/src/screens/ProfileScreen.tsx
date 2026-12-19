import { useState } from 'react';
import { ActivityIndicator, KeyboardAvoidingView, Modal, Platform, Pressable, StyleSheet, Switch, Text, TextInput, View } from 'react-native';
import { toggleAlerts, useAlertsEnabled } from '../lib/proximity';
import { diagnoseAlerts } from '../lib/proximityTask';
import { alert } from '../components/Dialog';
import { Icon } from '../components/Icon';
import { useAuth } from '../lib/auth';
import { colors, fonts } from '../lib/theme';
import { ReportList } from './FeedScreen';

export function ProfileScreen() {
  const { username, signOut, updateUsername } = useAuth();
  const alertsOn = useAlertsEnabled();
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState('');
  const [err, setErr] = useState('');
  const [saving, setSaving] = useState(false);

  const openEdit = () => {
    setDraft(username);
    setErr('');
    setEditing(true);
  };

  const saveName = async () => {
    const name = draft.trim();
    if (name.length < 3 || name.length > 30) return setErr('Username 3-30 karakter.');
    if (name === username) return setEditing(false);
    setSaving(true);
    setErr('');
    try {
      await updateUsername(name);
      setEditing(false);
      // Beri jeda supaya Modal edit sudah tertutup sebelum dialog sukses tampil (Android).
      setTimeout(() => alert('Username diperbarui', `Sekarang kamu tampil sebagai @${name}.`), 350);
    } catch (e) {
      setErr(e instanceof Error ? e.message : 'Gagal menyimpan.');
    } finally {
      setSaving(false);
    }
  };

  const confirmLogout = () =>
    alert('Keluar', 'Yakin ingin keluar dari akun?', [
      { text: 'Batal', style: 'cancel' },
      { text: 'Keluar', style: 'destructive', onPress: signOut },
    ]);

  const header = (
    <>
    <View style={styles.head}>
      <View style={styles.avatar}>
        <Text style={styles.avatarText}>{(username || '?')[0].toUpperCase()}</Text>
      </View>
      <View style={{ flex: 1 }}>
        <Text style={[styles.name, { color: '#fff' }]}>@{username}</Text>
        <Text style={[styles.sub, { color: '#C9CCE8' }]}>Warga pelapor</Text>
      </View>
      <Pressable onPress={confirmLogout} style={styles.logout}>
        <Icon name="keluar" size={31} />
        <Text style={{ color: colors.danger, fontFamily: fonts.displayBold }}>Keluar</Text>
      </Pressable>
    </View>
    <Pressable
      onPress={openEdit}
      hitSlop={8}
      android_ripple={{ color: 'rgba(255,255,255,0.25)' }}
      style={({ pressed }) => [styles.editBtn, pressed && { opacity: 0.85 }]}
      accessibilityRole="button"
      accessibilityLabel="Ubah username"
    >
      <Text style={styles.editBtnText}>✎  Ubah username</Text>
    </Pressable>
    <View style={styles.alertRow}>
      <Icon name="sekitar-saya" size={40} />
      <View style={{ flex: 1 }}>
        <Text style={[styles.name, { fontSize: 15 }]}>Peringatan area berbahaya</Text>
        <Text style={styles.sub}>Diberi notifikasi saat dalam 200 m dari kerusakan berbahaya.</Text>
      </View>
      <Switch value={alertsOn} onValueChange={toggleAlerts} trackColor={{ true: colors.primary, false: '#cfd6d2' }} thumbColor="#fff" />
    </View>
    <Pressable
      style={styles.testBtn}
      onPress={async () => {
        const d = await diagnoseAlerts();
        alert(d.ok ? 'Peringatan siap' : 'Ada yang perlu dibenahi', d.lines.join('\n'));
      }}
    >
      <Text style={styles.testText}>Uji peringatan area berbahaya</Text>
    </Pressable>
    <Text style={styles.listTitle}>Laporan saya</Text>
    </>
  );

  return (
    <View style={{ flex: 1, backgroundColor: colors.bg }}>
      <ReportList onlyMine header={header} />
      <Modal visible={editing} transparent animationType="fade" onRequestClose={() => setEditing(false)}>
        <KeyboardAvoidingView style={styles.backdrop} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
          <View style={styles.card}>
            <Text style={styles.cardTitle}>Ubah username</Text>
            <Text style={styles.sub}>3-30 karakter, bebas. Boleh sama dengan pengguna lain.</Text>
            <TextInput
              style={styles.input}
              value={draft}
              onChangeText={setDraft}
              autoCapitalize="none"
              autoCorrect={false}
              autoFocus
              placeholder="contoh: Budi Santoso"
              placeholderTextColor={colors.muted}
            />
            {!!err && <Text style={styles.err}>{err}</Text>}
            <View style={styles.row}>
              <Pressable style={styles.btnGhost} onPress={() => setEditing(false)} disabled={saving}>
                <Text style={styles.btnGhostText}>Batal</Text>
              </Pressable>
              <Pressable style={styles.btn} onPress={saveName} disabled={saving}>
                {saving ? <ActivityIndicator color="#fff" /> : <Text style={styles.btnText}>Simpan</Text>}
              </Pressable>
            </View>
          </View>
        </KeyboardAvoidingView>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  editBtn: { backgroundColor: colors.primary, borderRadius: 12, minHeight: 52, alignItems: 'center', justifyContent: 'center', marginBottom: 14, paddingHorizontal: 16 },
  editBtnText: { color: '#fff', fontFamily: fonts.displayBold, fontSize: 18 },
  backdrop: { flex: 1, backgroundColor: 'rgba(0,0,0,0.45)', justifyContent: 'center', padding: 24 },
  card: { backgroundColor: '#fff', borderRadius: 16, padding: 20, width: '100%', maxWidth: 420, alignSelf: 'center' },
  cardTitle: { fontSize: 22, fontFamily: fonts.displayBold, color: colors.ink, marginBottom: 4 },
  input: { borderWidth: 1, borderColor: '#C3CBC7', borderRadius: 10, paddingHorizontal: 12, paddingVertical: 12, fontSize: 16, color: colors.ink, marginTop: 14 },
  err: { color: colors.danger, marginTop: 10, fontWeight: '600' },
  row: { flexDirection: 'row', gap: 10, marginTop: 18 },
  btn: { flex: 1, backgroundColor: colors.primary, borderRadius: 10, paddingVertical: 13, alignItems: 'center' },
  btnText: { color: '#fff', fontWeight: '700', fontSize: 16 },
  btnGhost: { flex: 1, borderRadius: 10, paddingVertical: 13, alignItems: 'center', borderWidth: 1, borderColor: '#C3CBC7' },
  btnGhostText: { color: colors.ink, fontWeight: '700', fontSize: 16 },
  testBtn: { alignSelf: 'flex-start', marginBottom: 16, paddingVertical: 10, paddingHorizontal: 16, borderRadius: 10, borderWidth: 2, borderColor: colors.primary, backgroundColor: '#fff' },
  testText: { color: colors.primary, fontFamily: fonts.displayBold, fontSize: 15 },
  listTitle: { fontSize: 20, fontFamily: fonts.displayBold, color: colors.ink, marginBottom: 14 },
  alertRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: '#FBF0CF',
    padding: 14,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.line,
    marginBottom: 14,
  },
  head: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: colors.primary,
    padding: 16,
    borderRadius: 20,
    marginBottom: 20,
  },
  avatar: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: { color: colors.primary, fontSize: 24, fontWeight: '700' },
  name: { fontSize: 18, fontFamily: fonts.displayBold, color: colors.ink },
  sub: { color: colors.muted, fontSize: 12 },
  logout: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 999,
    backgroundColor: '#fff',
  },
});
