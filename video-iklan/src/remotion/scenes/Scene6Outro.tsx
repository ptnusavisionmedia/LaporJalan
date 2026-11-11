import React from 'react';
import { AbsoluteFill, useCurrentFrame, interpolate, staticFile, Img } from 'remotion';
import { COLORS, FONTS } from '../constants';

export const Scene6Outro: React.FC<{ isVertical?: boolean }> = ({ isVertical = true }) => {
  const frame = useCurrentFrame();

  // Phase 1: Before/After slider wipe (frames 0 to 60 / 25.0s - 27.0s)
  // Phase 2: Final Outro Card (frames 60 to 150 / 27.0s - 30.0s)

  // Wipe progress: 0% to 100% from left to right over frames 4 to 52
  const wipeProgress = interpolate(frame, [4, 52], [0, 100], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Transition from slider to Outro Card around frame 56-66
  const sliderOpacity = interpolate(frame, [54, 64], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const outroOpacity = interpolate(frame, [60, 70], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Outro card entrance scale
  const cardScale = interpolate(frame, [62, 78], [0.94, 1.0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.primaryGreen, overflow: 'hidden' }}>
      {/* PHASE 1: BEFORE / AFTER SLIDER WIPE */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          opacity: sliderOpacity,
          pointerEvents: 'none',
        }}
      >
        {/* Layer 1: BEFORE Image (Full background) */}
        <div style={{ position: 'absolute', inset: 0 }}>
          <Img
            src={staticFile('assets/foto/jalan-berlubang.png')}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
          {/* Label "SEBELUM" */}
          <div
            style={{
              position: 'absolute',
              top: isVertical ? 110 : 50,
              right: 48,
              backgroundColor: COLORS.dangerRed,
              color: '#FFFFFF',
              fontFamily: FONTS.title,
              fontWeight: 700,
              fontSize: isVertical ? 32 : 25,
              padding: isVertical ? '10px 28px' : '8px 22px',
              borderRadius: 16,
              border: '2.5px solid #FFFFFF',
              boxShadow: '0 8px 20px rgba(0,0,0,0.55)',
              letterSpacing: 0.5,
            }}
          >
            ⚠ SEBELUM
          </div>
        </div>

        {/* Layer 2: AFTER Image (Revealed from Left to Right as slider moves) */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            clipPath: `polygon(0 0, ${wipeProgress}% 0, ${wipeProgress}% 100%, 0 100%)`,
          }}
        >
          <Img
            src={staticFile('assets/foto/jalan-sesudah.png')}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
          {/* Label "SESUDAH DIPERBAIKI" */}
          <div
            style={{
              position: 'absolute',
              top: isVertical ? 110 : 50,
              left: 48,
              backgroundColor: COLORS.primaryGreen,
              color: '#FFFFFF',
              fontFamily: FONTS.title,
              fontWeight: 700,
              fontSize: isVertical ? 32 : 25,
              padding: isVertical ? '10px 28px' : '8px 22px',
              borderRadius: 16,
              border: '2.5px solid #FFFFFF',
              boxShadow: '0 8px 20px rgba(0,0,0,0.55)',
              letterSpacing: 0.5,
            }}
          >
            ✓ SESUDAH DIPERBAIKI
          </div>
        </div>

        {/* Wipe Divider Line with Circular Handle - Enlarged */}
        {wipeProgress > 1 && wipeProgress < 99 && (
          <div
            style={{
              position: 'absolute',
              top: 0,
              bottom: 0,
              left: `${wipeProgress}%`,
              width: 7,
              backgroundColor: '#FFFFFF',
              boxShadow: '0 0 25px rgba(0,0,0,0.75)',
              transform: 'translateX(-50%)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <div
              style={{
                width: 72,
                height: 72,
                borderRadius: '50%',
                backgroundColor: COLORS.accentYellow,
                border: '3.5px solid #FFFFFF',
                boxShadow: '0 6px 22px rgba(0,0,0,0.65)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: 32,
                fontWeight: 800,
                color: '#3A2A00',
              }}
            >
              ↔
            </div>
          </div>
        )}
      </div>

      {/* PHASE 2: OUTRO CARD (Holds for >1.5s until end) - Enlarged commanding assets */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          opacity: outroOpacity,
          transform: `scale(${cardScale})`,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '0 40px',
        }}
      >
        {/* Indonesian Road Sign Outline Frame */}
        <div
          style={{
            position: 'absolute',
            inset: isVertical ? 32 : 24,
            borderRadius: 36,
            border: '3px solid rgba(255, 255, 255, 0.92)',
            boxShadow: 'inset 0 0 50px rgba(0, 0, 0, 0.3)',
            pointerEvents: 'none',
          }}
        />

        {/* Central Logo Box - Enlarged */}
        <div
          style={{
            width: isVertical ? 250 : 190,
            height: isVertical ? 250 : 190,
            borderRadius: 56,
            backgroundColor: '#FFFFFF',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 0 0 10px rgba(255, 249, 235, 0.92), 0 30px 70px rgba(0,0,0,0.45)',
            overflow: 'hidden',
          }}
        >
          <Img
            src={staticFile('assets/logo.png')}
            style={{ width: isVertical ? 210 : 160, height: isVertical ? 210 : 160, objectFit: 'contain' }}
          />
        </div>

        {/* App Title - Enlarged */}
        <h1
          style={{
            fontFamily: FONTS.title,
            fontSize: isVertical ? 96 : 70,
            fontWeight: 700,
            color: '#FFFFFF',
            margin: isVertical ? '26px 0 8px' : '18px 0 6px',
            textTransform: 'uppercase',
            letterSpacing: 2.5,
            textShadow: '0 4px 18px rgba(0,0,0,0.35)',
          }}
        >
          LaporJalan
        </h1>

        {/* Official Tagline - Enlarged */}
        <div
          style={{
            fontFamily: FONTS.title,
            fontSize: isVertical ? 48 : 34,
            fontWeight: 700,
            color: COLORS.cream,
            textAlign: 'center',
            lineHeight: 1.2,
            letterSpacing: 1.2,
          }}
        >
          Laporkan. Pantau.<br />Sampai diperbaiki.
        </div>

        {/* White Dashed Road Line */}
        <div
          style={{
            width: isVertical ? 380 : 300,
            borderTop: '6px dashed rgba(255, 255, 255, 0.8)',
            margin: isVertical ? '26px 0' : '18px 0',
          }}
        />

        {/* Call-to-Action Download Button - Enlarged for maximum conversion & visibility */}
        <div
          style={{
            backgroundColor: COLORS.accentYellow,
            color: '#3A2A00',
            fontFamily: FONTS.title,
            fontWeight: 700,
            fontSize: isVertical ? 38 : 28,
            padding: isVertical ? '20px 52px' : '14px 40px',
            borderRadius: 99,
            boxShadow: '0 12px 35px rgba(0,0,0,0.4)',
            border: '2.5px solid rgba(255,255,255,0.85)',
            letterSpacing: 1.2,
            textTransform: 'uppercase',
            display: 'flex',
            alignItems: 'center',
            gap: 14,
          }}
        >
          <span>Unduh LaporJalan Sekarang</span>
        </div>

        {/* Footer Subtitle - Enlarged & clear */}
        <div
          style={{
            marginTop: isVertical ? 22 : 14,
            fontFamily: FONTS.body,
            fontSize: isVertical ? 26 : 19,
            color: '#CFE5DE',
            letterSpacing: 1,
            fontWeight: 600,
            opacity: 0.95,
          }}
        >
          Jalan kita, laporan kita.
        </div>
      </div>
    </AbsoluteFill>
  );
};
