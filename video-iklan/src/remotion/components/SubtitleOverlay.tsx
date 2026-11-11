import React from 'react';
import { useCurrentFrame, interpolate } from 'remotion';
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

  // Smooth fade in per subtitle
  const localTime = time - activeSub.start;
  const opacity = interpolate(localTime, [0, 0.12], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <div
      style={{
        position: 'absolute',
        bottom: isVertical ? 80 : 32,
        left: 0,
        right: 0,
        display: 'flex',
        justifyContent: 'center',
        padding: isVertical ? '0 32px' : '0 40px',
        zIndex: 900,
        pointerEvents: 'none',
        opacity,
      }}
    >
      <div
        style={{
          backgroundColor: 'rgba(6, 45, 36, 0.94)',
          backdropFilter: 'blur(10px)',
          color: COLORS.cream,
          fontFamily: FONTS.title,
          fontSize: isVertical ? 35 : 27,
          fontWeight: 700,
          letterSpacing: 0.5,
          lineHeight: 1.25,
          textAlign: 'center',
          padding: isVertical ? '14px 30px' : '10px 24px',
          borderRadius: 20,
          border: '2px solid rgba(255, 255, 255, 0.9)',
          boxShadow: '0 8px 30px rgba(0, 0, 0, 0.55)',
          maxWidth: isVertical ? 920 : 960,
          textShadow: '0 2px 4px rgba(0,0,0,0.6)',
        }}
      >
        {activeSub.text}
      </div>
    </div>
  );
};
