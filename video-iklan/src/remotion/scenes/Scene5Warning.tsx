import React from 'react';
import { AbsoluteFill, useCurrentFrame, interpolate, staticFile, Img } from 'remotion';
import { COLORS, FONTS } from '../constants';
import { PhoneFrame } from '../components/PhoneFrame';
import { RoadSignPanel } from '../components/RoadSignPanel';

export const Scene5Warning: React.FC<{ isVertical?: boolean }> = ({ isVertical = true }) => {
  const frame = useCurrentFrame();

  // Radar Pulse waves from dangerous area icon
  const pulse1 = interpolate(frame % 28, [0, 28], [1.0, 2.5]);
  const pulse1Alpha = interpolate(frame % 28, [0, 28], [0.8, 0]);

  // Siluet avoids hazard / shifts aside safely
  const evadeShift = interpolate(frame, [25, 65], [0, isVertical ? -80 : -130], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#0A1713',
        overflow: 'hidden',
      }}
    >
      {/* Dark road night atmospheric background */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(180deg, #071914 0%, #061511 50%, #112620 100%)',
        }}
      />

      {/* Top Banner Road Sign - Enlarged for mobile readability */}
      <div
        style={{
          position: 'absolute',
          top: isVertical ? 70 : 34,
          left: 0,
          right: 0,
          display: 'flex',
          justifyContent: 'center',
          zIndex: 35,
        }}
      >
        <RoadSignPanel
          backgroundColor={COLORS.dangerRed}
          borderRadius={20}
          innerOffset={8}
          style={{ padding: isVertical ? '14px 38px' : '10px 30px' }}
        >
          <span
            style={{
              fontFamily: FONTS.title,
              fontSize: isVertical ? 42 : 32,
              fontWeight: 700,
              color: '#FFFFFF',
              letterSpacing: 1,
              textTransform: 'uppercase',
            }}
          >
            Peringatan Dini Saat Mendekati Bahaya
          </span>
        </RoadSignPanel>
      </div>

      {/* Dangerous Pothole Zone Marker on the road - Enlarged */}
      <div
        style={{
          position: 'absolute',
          top: isVertical ? '42%' : '52%',
          right: isVertical ? 35 : 'auto',
          left: isVertical ? 'auto' : '14%',
          transform: 'translateY(-50%)',
          width: isVertical ? 155 : 170,
          height: isVertical ? 86 : 94,
          borderRadius: '50%',
          border: '3px dashed #C8362B',
          backgroundColor: 'rgba(200, 54, 43, 0.32)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 5,
        }}
      >
        {/* Pulsing Alert Wave */}
        <div
          style={{
            position: 'absolute',
            inset: -14,
            borderRadius: '50%',
            border: '3.5px solid #C8362B',
            transform: `scale(${pulse1})`,
            opacity: pulse1Alpha,
            pointerEvents: 'none',
          }}
        />
        <Img
          src={staticFile('assets/icons/area-berbahaya.png')}
          style={{ width: isVertical ? 38 : 42, height: isVertical ? 38 : 42 }}
        />
        <span
          style={{
            fontFamily: FONTS.title,
            fontWeight: 700,
            fontSize: isVertical ? 14 : 16,
            color: '#FF8A8A',
            textTransform: 'uppercase',
            marginTop: 3,
            letterSpacing: 0.5,
          }}
        >
          Radius 200 m
        </span>
      </div>

      {/* Walking Silhouette Figure (without face) shifting safely - Enlarged */}
      <div
        style={{
          position: 'absolute',
          top: isVertical ? '42%' : '52%',
          left: isVertical ? 40 : '30%',
          transform: `translateY(-50%) translateX(${evadeShift * (isVertical ? 0.45 : 1)}px)`,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          zIndex: 10,
          opacity: 0.92,
        }}
      >
        <svg width={isVertical ? 130 : 160} height={isVertical ? 260 : 310} viewBox="0 0 100 200" fill="#E2EFEA">
          <circle cx="50" cy="24" r="14" fill="#E2EFEA" />
          <path
            d="M38 42 C38 42, 32 80, 30 110 L22 195 L34 195 L46 115 L54 115 L66 195 L78 195 L70 105 L62 42 Z"
            fill="#E2EFEA"
          />
          <path d="M38 46 L24 75 L38 85 L44 58 Z" fill="#E2EFEA" />
          <rect x="22" y="80" width="16" height="28" rx="3" fill="#6EE7B7" />
        </svg>

        {frame >= 35 && (
          <div
            style={{
              marginTop: 10,
              backgroundColor: COLORS.primaryGreen,
              color: '#fff',
              fontFamily: FONTS.title,
              fontSize: isVertical ? 18 : 20,
              fontWeight: 700,
              padding: '6px 18px',
              borderRadius: 99,
              border: '2px solid #fff',
              boxShadow: '0 6px 16px rgba(0,0,0,0.55)',
              whiteSpace: 'nowrap',
              letterSpacing: 0.5,
            }}
          >
            ✓ Menghindar Aman
          </div>
        )}
      </div>

      {/* Smartphone mockup displaying 05-notifikasi - Enlarged for clear reading of warning text */}
      <div
        style={{
          position: 'absolute',
          left: isVertical ? '50%' : '68%',
          top: isVertical ? '39%' : '51%',
          transform: 'translate(-50%, -50%)',
          zIndex: 25,
        }}
      >
        <PhoneFrame
          width={isVertical ? 530 : 440}
          scale={isVertical ? 0.96 : 0.90}
        >
          <div style={{ position: 'relative', width: '100%', height: '100%' }}>
            <Img
              src={staticFile('assets/screens/05-notifikasi.png')}
              style={{ width: '100%', height: '100%', objectFit: 'contain' }}
            />

            {/* Glowing highlight ring on the notification icon inside the screen */}
            <div
              style={{
                position: 'absolute',
                top: '36%',
                left: 18,
                width: 76,
                height: 76,
                borderRadius: '50%',
                border: '3.5px solid #C8362B',
                transform: `scale(${pulse1})`,
                opacity: pulse1Alpha,
                pointerEvents: 'none',
              }}
            />
          </div>
        </PhoneFrame>
      </div>
    </AbsoluteFill>
  );
};
