import { useEffect } from 'react';
import { AppState } from 'react-native';
import * as Updates from 'expo-updates';

// Cek update OTA (EAS Update) saat app dibuka dan setiap kembali ke foreground.
// Kalau ada versi baru: unduh lalu muat ulang otomatis, tanpa build ulang APK.
let checking = false;

async function checkAndApply() {
  if (__DEV__ || !Updates.isEnabled || checking) return;
  checking = true;
  try {
    const res = await Updates.checkForUpdateAsync();
    if (res.isAvailable) {
      await Updates.fetchUpdateAsync();
      await Updates.reloadAsync();
    }
  } catch {
    // offline / server tidak terjangkau: abaikan, coba lagi nanti
  } finally {
    checking = false;
  }
}

export function useAutoUpdate() {
  useEffect(() => {
    checkAndApply();
    const sub = AppState.addEventListener('change', (s) => {
      if (s === 'active') checkAndApply();
    });
    return () => sub.remove();
  }, []);
}
