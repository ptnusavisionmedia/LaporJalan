import React from 'react';
import { useCurrentFrame, interpolate, Easing } from 'remotion';
import { COLORS, FONTS } from '../constants';

interface SubtitleItem {
  start: number; // in seconds
  end: number;   // in seconds
  text: string;
}

const SUBTITLES: SubtitleItem[] = [
  { start: 0.2, end: 3.9, text: "Jalan rusak di depan rumahmu... sudah berapa lama dibiarkan?" },
  { start: 4.3, end: 6.5, text: "Kini ada LaporJalan!" },
  { start: 7.2, end: 12.3, text: "Cukup foto kerusakannya, lokasi otomatis terdeteksi, langsung kirim." },
  { start: 13.2, end: 17.9, text: "Pantau statusnya di peta, dari verifikasi sampai selesai diperbaiki." },
  { start: 19.2, end: 23.9, text: "Lewat dekat area berbahaya? Kamu langsung diberi tahu." },
  { start: 25.2, end: 28.3, text: "LaporJalan! Laporkan, pantau, sampai diperbaiki." },
];

export const SubtitleOverlay: React.FC<{ isVertical?: boolean }> = ({ isVertical = true }) => {
  const frame = useCurrentFrame();
  const time = frame / 30;

  // Find active subtitle
  const activeSub = SUBTITLES.find((s) => time >= s.start && time < s.end);

  if (!activeSub) return null;

  const duration = activeSub.end - activeSub.start;
  const localTime = time - activeSub.start;
  const timeRemaining = activeSub.end - time;

  // Smooth cinematic ease-in and ease-out
  const fadeIn = interpolate(localTime, [0, 0.16], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });

  const fadeOut = interpolate(timeRemaining, [0, 0.14], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.in(Easing.quad),
  });

  const opacity = Math.min(fadeIn, fadeOut);

  // Subtle natural micro slide-up on entrance
  const translateY = interpolate(fadeIn, [0, 1], [6, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <div
      style={{
        position: 'absolute',
        // Safe bottom margins: 110px for 9:16 mobile safe zone (~5.7%), 50px for 16:9 desktop/web safe zone (~4.6%)
        bottom: isVertical ? 110 : 50,
        left: 0,
        right: 0,
        display: 'flex',
        justifyContent: 'center',
        padding: isVertical ? '0 40px' : '0 60px',
        zIndex: 900,
        pointerEvents: 'none',
        opacity,
        transform: `translateY(${translateY}px)`,
      }}
    >
      <div
        style={{
          position: 'relative',
          backgroundColor: 'rgba(5, 38, 30, 0.95)',
          backdropFilter: 'blur(16px)',
          color: COLORS.cream,
          fontFamily: FONTS.title,
          fontSize: isVertical ? 34 : 28,
          fontWeight: 700,
          letterSpacing: 0.5,
          lineHeight: 1.25,
          textAlign: 'center',
          padding: isVertical ? '14px 34px' : '11px 28px',
          borderRadius: 20,
          border: '2px solid rgba(255, 255, 255, 0.94)',
          boxShadow:
            '0 14px 36px rgba(0, 0, 0, 0.6), 0 4px 12px rgba(0, 0, 0, 0.35), inset 0 1px 1px rgba(255, 255, 255, 0.35)',
          maxWidth: isVertical ? 920 : 1050,
          textShadow: '0 2px 6px rgba(0, 0, 0, 0.7)',
          overflow: 'hidden',
        }}
      >
        {/* Subtle top specular sheen */}
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            height: '45%',
            background:
              'linear-gradient(180deg, rgba(255, 255, 255, 0.12) 0%, rgba(255, 255, 255, 0) 100%)',
            pointerEvents: 'none',
          }}
        />
        <span style={{ position: 'relative', zIndex: 2 }}>{activeSub.text}</span>
      </div>
    </div>
  );
};
