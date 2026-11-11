import React from 'react';
import {
  AbsoluteFill,
  useCurrentFrame,
  interpolate,
  staticFile,
  Img,
  spring,
  useVideoConfig,
  Easing,
} from 'remotion';
import { COLORS, FONTS } from '../constants';

export const Scene6Outro: React.FC<{ isVertical?: boolean }> = ({ isVertical = true }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Phase 1: Before/After slider wipe (frames 0 to 58)
  // Phase 2: Final Outro Card (frames 58 to 150)

  // Smooth S-curve wipe progress from 0% to 100%
  const wipeProgress = interpolate(frame, [4, 52], [0, 100], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.bezier(0.42, 0, 0.18, 1),
  });

  // Handle pulse
  const handlePulse = interpolate(
    Math.sin((frame / 8) * Math.PI),
    [-1, 1],
    [1.0, 1.08]
  );

  // Transition from slider to Outro Card around frame 54-66
  const sliderOpacity = interpolate(frame, [54, 64], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.in(Easing.quad),
  });

  const outroSpring = spring({
    frame: frame - 58,
    fps,
    config: { damping: 14, stiffness: 100, mass: 0.9 },
  });
  const outroOpacity = interpolate(frame, [58, 66], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const cardScale = interpolate(outroSpring, [0, 1], [0.94, 1.0]);

  // Logo light shimmer sweep on Outro Card (Frames 78 to 104)
  const shimmerPos = interpolate(frame, [78, 104], [-120, 220], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.inOut(Easing.cubic),
  });

  // CTA Button magnetic breathing pulse
  const buttonBreath = interpolate(
    Math.sin(((Math.max(0, frame - 70)) / 20) * Math.PI),
    [-1, 1],
    [1.0, 1.03]
  );

  // Light streak sweep on CTA button (recurring every 50 frames)
  const ctaSweepPos = ((frame * 2.8) % 180) - 40;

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
        {/* Layer 1: BEFORE Image */}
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
              boxShadow: '0 8px 25px rgba(0,0,0,0.6)',
              letterSpacing: 0.8,
              textShadow: '0 1px 3px rgba(0,0,0,0.5)',
            }}
          >
            ⚠ SEBELUM
          </div>
        </div>

        {/* Layer 2: AFTER Image (Revealed via clipPath polygon) */}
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
              boxShadow: '0 8px 25px rgba(0,0,0,0.6)',
              letterSpacing: 0.8,
              textShadow: '0 1px 3px rgba(0,0,0,0.5)',
            }}
          >
            ✓ SESUDAH DIPERBAIKI
          </div>
        </div>

        {/* Wipe Divider Laser Beam with Glowing Dial Handle */}
        {wipeProgress > 1 && wipeProgress < 99 && (
          <div
            style={{
              position: 'absolute',
              top: 0,
              bottom: 0,
              left: `${wipeProgress}%`,
              width: 6,
              backgroundColor: '#FFFFFF',
              boxShadow:
                '0 0 16px rgba(255, 255, 255, 0.9), 0 0 30px rgba(242, 183, 5, 0.8), 0 0 50px rgba(0, 0, 0, 0.8)',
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
                boxShadow:
                  '0 8px 25px rgba(0,0,0,0.65), 0 0 20px rgba(242, 183, 5, 0.75)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: 32,
                fontWeight: 800,
                color: '#3A2A00',
                transform: `scale(${handlePulse})`,
              }}
            >
              ↔
            </div>
          </div>
        )}
      </div>

      {/* PHASE 2: OUTRO CARD (Holds for >1.5s until end) */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          opacity: outroOpacity,
          transform: `scale(${cardScale * (isVertical ? 1.0 : 0.94)})`,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '0 40px',
        }}
      >
        {/* Highway Sign Outline Frame */}
        <div
          style={{
            position: 'absolute',
            inset: isVertical ? 32 : 24,
            borderRadius: 36,
            border: '3px solid rgba(255, 255, 255, 0.94)',
            boxShadow: 'inset 0 0 50px rgba(0, 0, 0, 0.3)',
            pointerEvents: 'none',
          }}
        />

        {/* Authentic Road Sign Mounting Rivets on 4 corners */}
        {[
          { top: isVertical ? 48 : 38, left: isVertical ? 48 : 38 },
          { top: isVertical ? 48 : 38, right: isVertical ? 48 : 38 },
          { bottom: isVertical ? 48 : 38, left: isVertical ? 48 : 38 },
          { bottom: isVertical ? 48 : 38, right: isVertical ? 48 : 38 },
        ].map((pos, idx) => (
          <div
            key={idx}
            style={{
              position: 'absolute',
              ...pos,
              width: 8,
              height: 8,
              borderRadius: '50%',
              backgroundColor: 'rgba(255,255,255,0.85)',
              boxShadow: '0 1px 3px rgba(0,0,0,0.5)',
              pointerEvents: 'none',
            }}
          />
        ))}

        {/* Ambient Radial Specular Spotlight */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'radial-gradient(ellipse at 50% 35%, rgba(255, 255, 255, 0.14) 0%, rgba(0, 0, 0, 0.22) 100%)',
            pointerEvents: 'none',
          }}
        />

        {/* Central Logo Box with Shimmer */}
        <div
          style={{
            width: isVertical ? 250 : 180,
            height: isVertical ? 250 : 180,
            borderRadius: 56,
            backgroundColor: '#FFFFFF',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow:
              '0 0 0 10px rgba(255, 249, 235, 0.95), 0 30px 75px rgba(0,0,0,0.5)',
            overflow: 'hidden',
            position: 'relative',
          }}
        >
          <Img
            src={staticFile('assets/logo.png')}
            style={{
              width: isVertical ? 210 : 150,
              height: isVertical ? 210 : 150,
              objectFit: 'contain',
            }}
          />

          {/* Specular Shimmer Streak Sweep */}
          {frame >= 76 && frame <= 106 && (
            <div
              style={{
                position: 'absolute',
                inset: 0,
                transform: `translateX(${shimmerPos}%) rotate(25deg)`,
                background:
                  'linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.7) 50%, transparent 100%)',
                width: '70%',
                pointerEvents: 'none',
              }}
            />
          )}
        </div>

        {/* App Title */}
        <h1
          style={{
            fontFamily: FONTS.title,
            fontSize: isVertical ? 96 : 68,
            fontWeight: 700,
            color: '#FFFFFF',
            margin: isVertical ? '26px 0 8px' : '16px 0 6px',
            textTransform: 'uppercase',
            letterSpacing: 2.5,
            textShadow: '0 4px 20px rgba(0,0,0,0.4)',
          }}
        >
          LaporJalan
        </h1>

        {/* Official Tagline */}
        <div
          style={{
            fontFamily: FONTS.title,
            fontSize: isVertical ? 48 : 32,
            fontWeight: 700,
            color: COLORS.cream,
            textAlign: 'center',
            lineHeight: 1.2,
            letterSpacing: 1.2,
            textShadow: '0 2px 6px rgba(0,0,0,0.4)',
          }}
        >
          Laporkan. Pantau.<br />Sampai diperbaiki.
        </div>

        {/* White Dashed Road Line */}
        <div
          style={{
            width: isVertical ? 380 : 280,
            borderTop: '6px dashed rgba(255, 255, 255, 0.85)',
            margin: isVertical ? '26px 0' : '16px 0',
          }}
        />

        {/* Call-to-Action Download Button with Magnetic Breathing Pulse & Light Sweep */}
        <div
          style={{
            backgroundColor: COLORS.accentYellow,
            color: '#3A2A00',
            fontFamily: FONTS.title,
            fontWeight: 700,
            fontSize: isVertical ? 38 : 26,
            padding: isVertical ? '20px 52px' : '13px 38px',
            borderRadius: 99,
            boxShadow:
              '0 14px 40px rgba(0,0,0,0.45), 0 0 25px rgba(242, 183, 5, 0.4)',
            border: '2.5px solid rgba(255,255,255,0.92)',
            letterSpacing: 1.2,
            textTransform: 'uppercase',
            display: 'flex',
            alignItems: 'center',
            gap: 14,
            transform: `scale(${buttonBreath})`,
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          {/* Subtle CTA light streak sweep */}
          <div
            style={{
              position: 'absolute',
              top: 0,
              bottom: 0,
              width: 50,
              left: `${ctaSweepPos}%`,
              background:
                'linear-gradient(90deg, transparent, rgba(255,255,255,0.45), transparent)',
              transform: 'skewX(-20deg)',
              pointerEvents: 'none',
            }}
          />
          <span style={{ position: 'relative', zIndex: 2 }}>
            Unduh LaporJalan Sekarang
          </span>
        </div>

        {/* Footer Subtitle */}
        <div
          style={{
            marginTop: isVertical ? 22 : 12,
            fontFamily: FONTS.body,
            fontSize: isVertical ? 26 : 18,
            color: '#CFE5DE',
            letterSpacing: 1,
            fontWeight: 600,
            opacity: 0.95,
            textShadow: '0 1px 3px rgba(0,0,0,0.4)',
          }}
        >
          Jalan kita, laporan kita.
        </div>
      </div>
    </AbsoluteFill>
  );
};
