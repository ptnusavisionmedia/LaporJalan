import React from 'react';
import { AbsoluteFill, Easing, Img, interpolate, spring, staticFile, useCurrentFrame } from 'remotion';
import { COLORS, FONTS } from '../constants';
import { PhoneFrame } from '../components/PhoneFrame';
import { FPS, Rect } from './data';

export const useT = () => useCurrentFrame() / FPS;
const clamp = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;
export const ease = Easing.bezier(0.22, 1, 0.36, 1);

export const prog = (t: number, at: number, dur = 0.5) => interpolate(t, [at, at + dur], [0, 1], { ...clamp, easing: ease });

/** Latar hijau papan rambu dengan garis putus-putus. */
export const Backdrop: React.FC<{ isVertical: boolean }> = ({ isVertical }) => {
  const t = useT();
  const drift = (t * 60) % 120;
  return (
    <AbsoluteFill style={{ background: `radial-gradient(120% 90% at 50% 20%, ${COLORS.brightGreen} 0%, ${COLORS.primaryGreen} 55%, ${COLORS.darkGreen} 100%)` }}>
      <div style={{ position: 'absolute', inset: 26, borderRadius: 40, outline: '3px solid rgba(255,255,255,.9)', outlineOffset: -14 }} />
      {/* marka jalan bergerak pelan */}
      <div style={{ position: 'absolute', left: isVertical ? 70 : 90, top: 0, bottom: 0, width: 8, overflow: 'hidden', opacity: 0.25 }}>
        <div style={{ position: 'absolute', left: 0, right: 0, top: -120 + drift, height: 2400, backgroundImage: 'repeating-linear-gradient(to bottom, #fff 0 56px, transparent 56px 120px)' }} />
      </div>
    </AbsoluteFill>
  );
};

type StepProps = {
  isVertical: boolean;
  step?: number;
  title: string;
  sub?: string;
  children: React.ReactNode; // isi layar HP
  phoneWidth?: number;
};

/** Susunan satu langkah: judul + penjelasan di satu sisi, HP di sisi lain. */
export const StepLayout: React.FC<StepProps> = ({ isVertical, step, title, sub, children, phoneWidth }) => {
  const frame = useCurrentFrame();
  const enter = spring({ frame, fps: FPS, config: { damping: 18, stiffness: 120 } });
  const out = interpolate(frame, [0, 8], [0, 1], clamp);
  const pw = phoneWidth ?? (isVertical ? 520 : 470);
  const ph = Math.round((pw - 28) * (2400 / 1080) + 28);
  const float = Math.sin(frame / 26) * 7;

  const text = (
    <div style={{ opacity: out, transform: `translateY(${(1 - enter) * 40}px)`, textAlign: isVertical ? 'center' : 'left' }}>
      {step != null && (
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: 16, marginBottom: 18 }}>
          <div style={{ width: 64, height: 64, borderRadius: 32, background: COLORS.accentYellow, color: '#3A2A00', fontFamily: FONTS.title, fontWeight: 800, fontSize: 40, display: 'grid', placeItems: 'center', boxShadow: '0 6px 18px rgba(0,0,0,.35)' }}>{step}</div>
          <div style={{ fontFamily: FONTS.title, fontWeight: 600, fontSize: 36, color: '#CFE5DE' }}>Langkah {step}</div>
        </div>
      )}
      <div style={{ fontFamily: FONTS.title, fontWeight: 800, fontSize: isVertical ? 96 : 104, lineHeight: 1, color: COLORS.cream, textShadow: '0 4px 20px rgba(0,0,0,.35)' }}>{title}</div>
      {sub && <div style={{ fontFamily: FONTS.body, fontWeight: 500, fontSize: isVertical ? 38 : 40, lineHeight: 1.3, color: '#CFE5DE', marginTop: 20, maxWidth: isVertical ? 880 : 760, marginInline: isVertical ? 'auto' : 0 }}>{sub}</div>}
    </div>
  );

  const phone = (
    <div style={{ transform: `translateY(${(1 - enter) * 120}px)`, opacity: enter }}>
      <PhoneFrame width={pw} height={ph} floatY={float} tiltY={isVertical ? 0 : -4}>
        {children}
      </PhoneFrame>
    </div>
  );

  return (
    <AbsoluteFill>
      <Backdrop isVertical={isVertical} />
      {isVertical ? (
        <>
          <div style={{ position: 'absolute', top: 150, left: 70, right: 70 }}>{text}</div>
          <div style={{ position: 'absolute', top: 470, left: 0, right: 0, display: 'flex', justifyContent: 'center' }}>{phone}</div>
        </>
      ) : (
        <>
          <div style={{ position: 'absolute', left: 150, top: 0, bottom: 0, width: 860, display: 'flex', alignItems: 'center' }}>{text}</div>
          <div style={{ position: 'absolute', right: 150, top: 0, bottom: 0, display: 'flex', alignItems: 'center' }}>{phone}</div>
        </>
      )}
    </AbsoluteFill>
  );
};

/** Layar HP: gambar bergantian (crossfade) + lapisan sorotan. */
export const Screens: React.FC<{ shots: { src: string; at: number }[]; zoom?: { to: number; origin: string; at: number; dur?: number }; children?: React.ReactNode }> = ({ shots, zoom, children }) => {
  const t = useT();
  const idx = shots.reduce((acc, s, i) => (t >= s.at ? i : acc), 0);
  const cur = shots[idx];
  const prev = idx > 0 ? shots[idx - 1] : null;
  const fade = prog(t, cur.at, 0.28);
  const sc = zoom ? 1 + (zoom.to - 1) * prog(t, zoom.at, zoom.dur ?? 0.9) : 1;
  return (
    <div style={{ position: 'absolute', inset: 0, transform: `scale(${sc})`, transformOrigin: zoom?.origin ?? '50% 50%' }}>
      {prev && fade < 1 && <Img src={staticFile(prev.src)} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }} />}
      <Img src={staticFile(cur.src)} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', opacity: idx === 0 ? 1 : fade }} />
      {children}
    </div>
  );
};

/** Ketukan jari: lingkaran yang menekan lalu riak. */
export const Tap: React.FC<{ x: number; y: number; at: number }> = ({ x, y, at }) => {
  const t = useT();
  const l = t - at;
  if (l < -0.4 || l > 1.1) return null;
  const approach = interpolate(l, [-0.4, 0], [1, 0], { ...clamp, easing: ease });
  const press = interpolate(l, [0, 0.12, 0.3], [1, 0.82, 1], clamp);
  const ripple = interpolate(l, [0, 0.8], [0, 1], { ...clamp, easing: ease });
  const op = interpolate(l, [-0.4, -0.2, 0.7, 1.1], [0, 1, 1, 0], clamp);
  return (
    <div style={{ position: 'absolute', left: `${x}%`, top: `${y}%`, opacity: op, pointerEvents: 'none' }}>
      <div style={{ position: 'absolute', width: 150 * ripple + 20, height: 150 * ripple + 20, left: -(75 * ripple + 10), top: -(75 * ripple + 10), borderRadius: '50%', border: '6px solid rgba(242,183,5,.9)', opacity: 1 - ripple, display: l > 0 ? 'block' : 'none' }} />
      <div style={{ position: 'absolute', width: 76, height: 76, left: -38 + approach * 60, top: -38 + approach * 90, borderRadius: '50%', background: 'rgba(255,255,255,.88)', border: '5px solid #0B5D4B', boxShadow: '0 8px 22px rgba(0,0,0,.4)', transform: `scale(${press})` }} />
    </div>
  );
};

/** Bingkai sorotan kuning berdenyut di sekeliling suatu area (persen layar). */
export const Spot: React.FC<{ r: Rect; at: number; dur: number; color?: string; pad?: number }> = ({ r, at, dur, color = COLORS.accentYellow, pad = 1.2 }) => {
  const t = useT();
  const l = t - at;
  if (l < 0 || l > dur) return null;
  const inn = interpolate(l, [0, 0.3], [0, 1], { ...clamp, easing: ease });
  const outn = interpolate(l, [dur - 0.3, dur], [1, 0], clamp);
  const pulse = 1 + Math.sin(l * 9) * 0.015;
  return (
    <div
      style={{
        position: 'absolute',
        left: `${r.x - r.w / 2 - pad}%`,
        top: `${r.y - r.h / 2 - pad * 0.45}%`,
        width: `${r.w + pad * 2}%`,
        height: `${r.h + pad * 0.9}%`,
        border: `6px solid ${color}`,
        borderRadius: 26,
        boxShadow: `0 0 0 8px ${color}33, 0 0 40px ${color}88`,
        opacity: Math.min(inn, outn),
        transform: `scale(${(0.9 + inn * 0.1) * pulse})`,
        pointerEvents: 'none',
      }}
    />
  );
};

/** Pil pesan singkat di atas layar HP. */
export const Toast: React.FC<{ text: string; at: number; dur?: number }> = ({ text, at, dur = 2.2 }) => {
  const t = useT();
  const l = t - at;
  if (l < 0 || l > dur) return null;
  const inn = interpolate(l, [0, 0.4], [0, 1], { ...clamp, easing: ease });
  const out = interpolate(l, [dur - 0.4, dur], [1, 0], clamp);
  return (
    <div style={{ position: 'absolute', top: '9%', left: '6%', right: '6%', opacity: Math.min(inn, out), transform: `translateY(${(1 - inn) * -50}px)` }}>
      <div style={{ background: COLORS.primaryGreen, color: '#fff', fontFamily: FONTS.title, fontWeight: 700, fontSize: 40, padding: '18px 24px', borderRadius: 20, display: 'flex', alignItems: 'center', gap: 14, boxShadow: '0 14px 36px rgba(0,0,0,.4)', border: '3px solid rgba(255,255,255,.9)' }}>
        <div style={{ width: 44, height: 44, borderRadius: 22, background: COLORS.accentYellow, color: '#3A2A00', display: 'grid', placeItems: 'center', fontSize: 28 }}>✓</div>
        {text}
      </div>
    </div>
  );
};

/** Ikon pin yang muncul membal (suka, komentar, dsb.). */
export const PopIcon: React.FC<{ icon: string; x: number; y: number; at: number; size?: number; label?: string }> = ({ icon, x, y, at, size = 130, label }) => {
  const frame = useCurrentFrame();
  const s = spring({ frame: frame - at * FPS, fps: FPS, config: { damping: 9, stiffness: 160 } });
  if (frame < at * FPS) return null;
  const rise = interpolate((frame - at * FPS) / FPS, [0, 1.6], [0, -70], clamp);
  return (
    <div style={{ position: 'absolute', left: `${x}%`, top: `${y}%`, transform: `translate(-50%, ${rise}px) scale(${s})`, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}>
      <Img src={staticFile(`assets/icons/${icon}.png`)} style={{ width: size, height: size, filter: 'drop-shadow(0 10px 14px rgba(0,0,0,.4))' }} />
      {label && <div style={{ background: '#fff', color: COLORS.ink, fontFamily: FONTS.title, fontWeight: 700, fontSize: 32, padding: '4px 16px', borderRadius: 99, boxShadow: '0 6px 16px rgba(0,0,0,.3)' }}>{label}</div>}
    </div>
  );
};

/** Kedipan putih seperti kilatan kamera. */
export const Flash: React.FC<{ at: number }> = ({ at }) => {
  const t = useT();
  const o = interpolate(t, [at, at + 0.05, at + 0.35], [0, 0.95, 0], clamp);
  return <div style={{ position: 'absolute', inset: 0, background: '#fff', opacity: o, pointerEvents: 'none' }} />;
};

/** Pemudaran masuk sebuah adegan. */
export const SceneFade: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const frame = useCurrentFrame();
  const o = interpolate(frame, [0, 9], [0, 1], clamp);
  return <AbsoluteFill style={{ opacity: o }}>{children}</AbsoluteFill>;
};
