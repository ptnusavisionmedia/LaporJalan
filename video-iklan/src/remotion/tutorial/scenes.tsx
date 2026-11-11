import React from 'react';
import { AbsoluteFill, Img, interpolate, spring, staticFile, useCurrentFrame } from 'remotion';
import { COLORS, FONTS } from '../constants';
import { cueT, FPS, rects, scene } from './data';
import { Backdrop, Flash, PopIcon, Screens, SceneFade, Spot, StepLayout, Tap, Toast, ease, prog, useT } from './ui';

type P = { isVertical: boolean };
const clamp = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;
const S = (n: string) => `assets/screens/${n}.png`;

// ---------- Pengenalan ----------
export const SceneIntro: React.FC<P> = ({ isVertical }) => {
  const frame = useCurrentFrame();
  const t = useT();
  const logoAt = cueT('intro', 'logo');
  const drop = spring({ frame: frame - logoAt * FPS, fps: FPS, config: { damping: 10, stiffness: 110 } });
  const zoom = 1 + t * 0.012;
  const toBrand = prog(t, logoAt - 0.2, 0.6);
  const chips = [
    { icon: 'buat-laporan', label: 'Lapor', at: cueT('intro', 'chip0') },
    { icon: 'peta', label: 'Pantau', at: cueT('intro', 'chip1') },
    { icon: 'area-berbahaya', label: 'Waspada', at: cueT('intro', 'chip2') },
  ];
  const hook = interpolate(t, [0.2, 0.9, logoAt - 0.5, logoAt - 0.1], [0, 1, 1, 0], clamp);
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ transform: `scale(${zoom})` }}>
        <Img src={staticFile('assets/foto/area-berbahaya.png')} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
      </AbsoluteFill>
      <AbsoluteFill style={{ background: `linear-gradient(180deg, rgba(6,55,45,${0.35 + toBrand * 0.5}) 0%, rgba(6,55,45,${0.7 + toBrand * 0.25}) 100%)` }} />
      {/* pertanyaan pembuka */}
      <div style={{ position: 'absolute', left: 0, right: 0, top: isVertical ? 560 : 330, textAlign: 'center', opacity: hook, transform: `translateY(${(1 - hook) * 30}px)` }}>
        <div style={{ fontFamily: FONTS.title, fontWeight: 800, fontSize: isVertical ? 128 : 120, lineHeight: 1.02, color: COLORS.cream, textShadow: '0 6px 30px rgba(0,0,0,.6)', padding: '0 80px' }}>
          Jalan rusak,<br />dibiarkan berbulan-bulan?
        </div>
      </div>
      {/* logo + chips */}
      <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center', opacity: toBrand }}>
        <div style={{ transform: `translateY(${(1 - drop) * -700}px)`, textAlign: 'center' }}>
          <Img src={staticFile('assets/logo.png')} style={{ width: isVertical ? 300 : 240, height: isVertical ? 300 : 240, borderRadius: 66, boxShadow: '0 0 0 8px rgba(255,249,235,.9), 0 24px 60px rgba(0,0,0,.5)' }} />
        </div>
        <div style={{ fontFamily: FONTS.title, fontWeight: 800, fontSize: isVertical ? 150 : 130, color: '#fff', marginTop: 26, textShadow: '0 6px 24px rgba(0,0,0,.5)', opacity: prog(t, logoAt + 0.3, 0.5) }}>LaporJalan</div>
        <div style={{ display: 'flex', gap: isVertical ? 34 : 60, marginTop: 40 }}>
          {chips.map((c) => {
            const s = spring({ frame: frame - c.at * FPS, fps: FPS, config: { damping: 11, stiffness: 150 } });
            return (
              <div key={c.label} style={{ transform: `scale(${s})`, opacity: s > 0.01 ? 1 : 0, textAlign: 'center' }}>
                <div style={{ width: isVertical ? 210 : 190, background: 'rgba(255,249,235,.96)', borderRadius: 34, padding: '22px 10px 16px', boxShadow: '0 14px 34px rgba(0,0,0,.4)' }}>
                  <Img src={staticFile(`assets/icons/${c.icon}.png`)} style={{ width: 120, height: 120 }} />
                  <div style={{ fontFamily: FONTS.title, fontWeight: 800, fontSize: 46, color: COLORS.primaryGreen }}>{c.label}</div>
                </div>
              </div>
            );
          })}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// ---------- 1. Akun ----------
export const SceneAkun: React.FC<P> = ({ isVertical }) => {
  const m = rects['08-masuk'];
  const d = rects['09-daftar'];
  const tapD = cueT('akun', 'tapDaftar');
  const tapM = cueT('akun', 'tapMasuk');
  return (
    <StepLayout isVertical={isVertical} step={1} title="Buat akun" sub="Cukup username dan password. Tanpa email.">
      <Screens
        shots={[
          { src: S('08-masuk'), at: 0 },
          { src: S('09-daftar'), at: tapD + 0.3 },
          { src: S('08-masuk'), at: cueT('akun', 'tapMasuk') - 0.4 },
        ]}
      >
        <Tap x={m.daftarLink.x} y={m.daftarLink.y} at={tapD} />
        <Spot r={d.rows[0]} at={cueT('akun', 'hl1')} dur={1.0} />
        <Spot r={d.rows[1]} at={cueT('akun', 'hl2')} dur={0.8} />
        <Spot r={d.rows[2]} at={cueT('akun', 'hl3')} dur={0.8} />
        <Tap x={m.masukBtn.x} y={m.masukBtn.y} at={tapM} />
      </Screens>
    </StepLayout>
  );
};

// ---------- 2. Lapor ----------
export const SceneLapor: React.FC<P> = ({ isVertical }) => {
  const b = rects['01-beranda'];
  const l = rects['02-buat-laporan'];
  const tapL = cueT('lapor', 'tapLapor');
  const kirim = cueT('lapor', 'tapKirim');
  return (
    <StepLayout isVertical={isVertical} step={2} title="Buat laporan" sub="Foto, pilih jenis, lokasi terisi otomatis, lalu kirim.">
      <Screens
        shots={[
          { src: S('01-beranda'), at: 0 },
          { src: S('02-buat-laporan'), at: tapL + 0.35 },
        ]}
      >
        <Tap x={b.tabs[2].x} y={b.tabs[2].y} at={tapL} />
        <Spot r={l.foto} at={cueT('lapor', 'foto')} dur={1.5} />
        <Flash at={cueT('lapor', 'flash')} />
        <Spot r={l.jenis} at={cueT('lapor', 'jenis')} dur={1.6} />
        <Spot r={l.lokasi} at={cueT('lapor', 'lokasi')} dur={1.4} />
        <Tap x={l.kirim.x} y={l.kirim.y} at={kirim} />
        <Toast text="Laporan terkirim" at={kirim + 0.3} />
      </Screens>
    </StepLayout>
  );
};

// ---------- 3. Pantau ----------
export const ScenePantau: React.FC<P> = ({ isVertical }) => {
  const p = rects['03-peta'];
  const dt = rects['04-detail-status'];
  const tapS = cueT('pantau', 'tapSheet');
  const frame = useCurrentFrame();
  return (
    <StepLayout isVertical={isVertical} step={3} title="Pantau di peta" sub="Menunggu, diverifikasi, diproses, selesai.">
      <Screens
        shots={[
          { src: S('03-peta'), at: 0 },
          { src: S('04-detail-status'), at: tapS + 0.35 },
        ]}
      >
        {p.pins.map((pin, i) => {
          const at = cueT('pantau', `pin${i}`);
          const s = spring({ frame: frame - at * FPS, fps: FPS, config: { damping: 9, stiffness: 170 } });
          const show = frame / FPS < tapS + 0.35 && frame >= at * FPS;
          return show ? (
            <div key={i} style={{ position: 'absolute', left: `${pin.x}%`, top: `${pin.y}%`, width: 120, height: 120, marginLeft: -60, marginTop: -60, borderRadius: '50%', border: '6px solid #F2B705', opacity: 1 - Math.min(1, s * 0.0 + (frame - at * FPS) / 28), transform: `scale(${0.6 + (frame - at * FPS) / 28 * 1.2})` }} />
          ) : null;
        })}
        <Tap x={p.sheet.x} y={p.sheet.y} at={tapS} />
        {dt.steps.map((st, i) => (
          <Spot key={i} r={st} at={cueT('pantau', `st${i}`)} dur={1.05} pad={0.8} />
        ))}
      </Screens>
    </StepLayout>
  );
};

// ---------- Ikut membantu ----------
export const SceneIkut: React.FC<P> = ({ isVertical }) => {
  const dt = rects['04-detail-status'];
  return (
    <StepLayout isVertical={isVertical} title="Ikut membantu" sub="Suka, komentar, dan konfirmasi kondisi jalan.">
      <Screens shots={[{ src: S('04-detail-status'), at: 0 }]} zoom={{ to: 1.16, origin: '50% 60%', at: 0.5, dur: 1.0 }}>
        <PopIcon icon="suka" x={22} y={56} at={cueT('ikut', 'like')} label="Suka" />
        <PopIcon icon="komentar" x={78} y={56} at={cueT('ikut', 'comment')} label="Komentar" />
        <Spot r={dt.vote[0]} at={cueT('ikut', 'vote')} dur={1.5} color={COLORS.dangerRed} />
        <Spot r={dt.vote[1]} at={cueT('ikut', 'vote') + 0.9} dur={1.5} color="#12705A" />
      </Screens>
    </StepLayout>
  );
};

// ---------- 4. Peringatan ----------
export const ScenePeringatan: React.FC<P> = ({ isVertical }) => {
  const pr = rects['10-profil-off'];
  const tapS = cueT('peringatan', 'tapSaklar');
  const notif = cueT('peringatan', 'notif');
  return (
    <StepLayout isVertical={isVertical} step={4} title="Peringatan bahaya" sub="Nyalakan di Profil. Diberi tahu saat dekat kerusakan parah.">
      <Screens
        shots={[
          { src: S('10-profil-off'), at: 0 },
          { src: S('10-profil-on'), at: tapS + 0.15 },
          { src: S('05-notifikasi'), at: notif - 0.3 },
        ]}
      >
        <Spot r={pr.baris} at={0.4} dur={1.6} pad={0.6} />
        <Tap x={pr.saklar.x} y={pr.saklar.y} at={tapS} />
        <Spot r={{ x: 50, y: 41, w: 93, h: 11 }} at={notif + 0.2} dur={2.4} color={COLORS.dangerRed} pad={0.8} />
      </Screens>
    </StepLayout>
  );
};

// ---------- Penutup ----------
export const ScenePenutup: React.FC<P> = ({ isVertical }) => {
  const t = useT();
  const frame = useCurrentFrame();
  const wipeAt = cueT('penutup', 'wipe');
  const wipe = prog(t, wipeAt + 0.6, 1.4);
  const endAt = cueT('penutup', 'end');
  const end = prog(t, endAt, 0.7);
  const pop = spring({ frame: frame - (endAt + 0.5) * FPS, fps: FPS, config: { damping: 11, stiffness: 120 } });
  const w = isVertical ? 940 : 1100;
  const h = isVertical ? 700 : 760;
  const pill = (txt: string, bg: string, fg: string, side: 'left' | 'right') => (
    <div style={{ position: 'absolute', top: 24, [side]: 24, background: bg, color: fg, fontFamily: FONTS.title, fontWeight: 800, fontSize: 44, padding: '8px 26px', borderRadius: 99, boxShadow: '0 8px 20px rgba(0,0,0,.4)' }}>{txt}</div>
  );
  return (
    <AbsoluteFill>
      <Backdrop isVertical={isVertical} />
      {/* sebelum / sesudah */}
      <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center', opacity: 1 - end, transform: `scale(${1 - end * 0.06})` }}>
        <div style={{ textAlign: 'center', marginBottom: 36, fontFamily: FONTS.title, fontWeight: 800, fontSize: isVertical ? 88 : 80, color: COLORS.cream, lineHeight: 1 }}>
          Sudah diperbaiki?
          <div style={{ fontWeight: 600, fontSize: 40, color: '#CFE5DE', marginTop: 12 }}>Laporanmu pindah ke Laporan Selesai</div>
        </div>
        <div style={{ position: 'relative', width: w, height: h, borderRadius: 36, overflow: 'hidden', border: '6px solid #FFF9EB', boxShadow: '0 30px 70px rgba(0,0,0,.5)' }}>
          <Img src={staticFile('assets/foto/jalan-berlubang.png')} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }} />
          <div style={{ position: 'absolute', inset: 0, clipPath: `inset(0 ${(1 - wipe) * 100}% 0 0)` }}>
            <Img src={staticFile('assets/foto/jalan-sesudah.png')} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          </div>
          <div style={{ position: 'absolute', top: 0, bottom: 0, left: `${wipe * 100}%`, width: 8, background: '#fff', boxShadow: '0 0 20px rgba(0,0,0,.6)', opacity: wipe > 0 && wipe < 1 ? 1 : 0 }} />
          {pill('Sebelum', COLORS.dangerRed, '#fff', 'left')}
          {wipe > 0.5 && pill('Selesai', COLORS.primaryGreen, '#fff', 'right')}
        </div>
      </AbsoluteFill>
      {/* kartu akhir */}
      <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center', opacity: end, textAlign: 'center' }}>
        <Img src={staticFile('assets/logo.png')} style={{ width: isVertical ? 300 : 240, height: isVertical ? 300 : 240, borderRadius: 66, boxShadow: '0 0 0 8px rgba(255,249,235,.9), 0 24px 60px rgba(0,0,0,.5)', transform: `scale(${0.8 + end * 0.2})` }} />
        <div style={{ fontFamily: FONTS.title, fontWeight: 800, fontSize: isVertical ? 168 : 140, color: '#fff', marginTop: 30, lineHeight: 1 }}>LaporJalan</div>
        <div style={{ fontFamily: FONTS.title, fontWeight: 700, fontSize: isVertical ? 76 : 64, color: COLORS.cream, marginTop: 16, lineHeight: 1.1 }}>Laporkan. Pantau.<br />Sampai diperbaiki.</div>
        <div style={{ marginTop: 52, transform: `scale(${pop})`, background: COLORS.accentYellow, color: '#3A2A00', fontFamily: FONTS.body, fontWeight: 700, fontSize: 52, padding: '24px 64px', borderRadius: 99, boxShadow: '0 14px 34px rgba(0,0,0,.4)' }}>Unduh LaporJalan</div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

export const SCENES: { id: string; C: React.FC<P> }[] = [
  { id: 'intro', C: SceneIntro },
  { id: 'akun', C: SceneAkun },
  { id: 'lapor', C: SceneLapor },
  { id: 'pantau', C: ScenePantau },
  { id: 'ikut', C: SceneIkut },
  { id: 'peringatan', C: ScenePeringatan },
  { id: 'penutup', C: ScenePenutup },
];

export { scene, SceneFade };
