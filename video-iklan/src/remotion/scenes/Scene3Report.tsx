import React from 'react';
import {
  AbsoluteFill,
  useCurrentFrame,
  spring,
  useVideoConfig,
  interpolate,
  staticFile,
  Img,
  Easing,
} from 'remotion';
import { COLORS, FONTS } from '../constants';
import { PhoneFrame } from '../components/PhoneFrame';
import { RoadSignPanel } from '../components/RoadSignPanel';

export const Scene3Report: React.FC<{ isVertical?: boolean }> = ({ isVertical = true }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // 3D Perspective Phone Entrance
  const phoneEntrance = spring({
    frame,
    fps,
    config: { damping: 16, stiffness: 85, mass: 1.0 },
  });
  const phoneY = interpolate(phoneEntrance, [0, 1], [320, 0]);
  const phoneTiltX = interpolate(phoneEntrance, [0, 1], [10, 0]);
  const phoneTiltY = interpolate(phoneEntrance, [0, 1], [-8, 0]);

  // Ambient gentle floating motion
  const ambientFloat = Math.sin(frame * 0.06) * 5;
  const ambientTiltX = Math.cos(frame * 0.05) * 1.2;
  const ambientTiltY = Math.sin(frame * 0.04) * 1.5;

  // Header Banner Entrance
  const headerSpring = spring({
    frame: frame - 4,
    fps,
    config: { damping: 15, stiffness: 100 },
  });
  const headerY = interpolate(headerSpring, [0, 1], [-60, 0]);

  // Step 1: "1. Foto Kerusakan" (Frames 15 to 60)
  const isStep1Active = frame >= 15 && frame < 65;
  const step1Spring = spring({
    frame: frame - 14,
    fps,
    config: { damping: 14, stiffness: 110 },
  });
  const step1Opacity = interpolate(step1Spring, [0, 1], [0, 1]);
  const step1TranslateX = interpolate(step1Spring, [0, 1], [30, 0]);

  // Camera shutter flash on photo box (Frames 24 to 34)
  const shutterFlash = interpolate(frame, [24, 27, 34], [0, 0.85, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.quad),
  });

  // Step 2: "2. Lokasi Otomatis" (Frames 65 to 110)
  const isStep2Active = frame >= 65 && frame < 115;
  const step2Spring = spring({
    frame: frame - 64,
    fps,
    config: { damping: 14, stiffness: 110 },
  });
  const step2Opacity = interpolate(step2Spring, [0, 1], [0, 1]);
  const step2TranslateX = interpolate(step2Spring, [0, 1], [30, 0]);

  // GPS Pin drop on form at frame 68
  const pinSpring = spring({
    frame: frame - 68,
    fps,
    config: { damping: 11, stiffness: 130, mass: 0.9 },
  });
  const pinScale = interpolate(pinSpring, [0, 1], [0, 1.15]);

  // GPS Radar ripple waves (Frames 72 to 115)
  const gpsRadar1 = ((Math.max(0, frame - 72)) % 28) / 28;
  const gpsRadar1Scale = interpolate(gpsRadar1, [0, 1], [0.8, 2.3]);
  const gpsRadar1Alpha = interpolate(gpsRadar1, [0, 0.2, 0.8, 1], [0, 0.8, 0.2, 0]);

  // Step 3: "3. Sekali Klik Kirim!" (Frames 115 to 175)
  const isStep3Active = frame >= 115;
  const step3Spring = spring({
    frame: frame - 114,
    fps,
    config: { damping: 14, stiffness: 110 },
  });
  const step3Opacity = interpolate(step3Spring, [0, 1], [0, 1]);
  const step3TranslateX = interpolate(step3Spring, [0, 1], [30, 0]);

  // Tactile button press recoil & golden ripple (Frame 122 to 148)
  const buttonPressScale = interpolate(frame, [121, 124, 128], [1.0, 0.94, 1.0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.quad),
  });

  const rippleProgress = interpolate(frame, [122, 146], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });
  const rippleScale = interpolate(rippleProgress, [0, 1], [0.4, 2.8]);
  const rippleOpacity = interpolate(rippleProgress, [0, 0.2, 0.7, 1], [0, 0.9, 0.35, 0]);

  // Success Confirmation badge after send (Frame 128 to 175)
  const successBadgeSpring = spring({
    frame: frame - 128,
    fps,
    config: { damping: 12, stiffness: 140 },
  });
  const successScale = interpolate(successBadgeSpring, [0, 1], [0.6, 1.0]);
  const successOpacity = interpolate(frame, [128, 134], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: COLORS.bg,
        overflow: 'hidden',
      }}
    >
      {/* Background Highway Aesthetic */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(140deg, #E6EBE8 0%, #D5DDD8 100%)',
          zIndex: 0,
        }}
      />
      <div
        style={{
          position: 'absolute',
          top: 0,
          bottom: 0,
          left: isVertical ? '50%' : '32%',
          width: 8,
          borderRight: '4px dashed rgba(11, 93, 75, 0.16)',
          transform: 'translateX(-50%)',
        }}
      />

      {/* Top Banner Header */}
      <div
        style={{
          position: 'absolute',
          top: isVertical ? 70 : 34,
          left: 0,
          right: 0,
          display: 'flex',
          justifyContent: 'center',
          zIndex: 30,
          transform: `translateY(${headerY}px)`,
        }}
      >
        <RoadSignPanel
          backgroundColor={COLORS.primaryGreen}
          borderRadius={20}
          innerOffset={8}
          style={{ padding: isVertical ? '14px 38px' : '10px 30px' }}
        >
          <span
            style={{
              fontFamily: FONTS.title,
              fontSize: isVertical ? 42 : 32,
              fontWeight: 700,
              color: COLORS.cream,
              letterSpacing: 1,
              textTransform: 'uppercase',
              textShadow: '0 2px 4px rgba(0,0,0,0.3)',
            }}
          >
            Lapor Jalan Rusak Semudah 1-2-3
          </span>
        </RoadSignPanel>
      </div>

      {/* Central Phone Mockup - Calibrated coordinates preventing overlap in both 9:16 and 16:9 */}
      <div
        style={{
          position: 'absolute',
          left: isVertical ? '50%' : '32%',
          top: isVertical ? '36%' : '44%',
          transform: `translate(-50%, -50%) translateY(${phoneY}px)`,
          zIndex: 20,
        }}
      >
        <PhoneFrame
          width={isVertical ? 530 : 430}
          scale={isVertical ? 0.94 : 0.75}
          tiltX={phoneTiltX + ambientTiltX}
          tiltY={phoneTiltY + ambientTiltY}
          floatY={ambientFloat}
        >
          <div style={{ position: 'relative', width: '100%', height: '100%' }}>
            <Img
              src={staticFile('assets/screens/02-buat-laporan.png')}
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'contain',
              }}
            />

            {/* Step 1 Shutter Flash on Photo Box (around frame 24-34) */}
            {frame >= 24 && frame <= 36 && (
              <div
                style={{
                  position: 'absolute',
                  top: '18%',
                  left: '12%',
                  right: '12%',
                  height: '24%',
                  borderRadius: 16,
                  backgroundColor: `rgba(255, 255, 255, ${shutterFlash})`,
                  pointerEvents: 'none',
                  zIndex: 45,
                  boxShadow: '0 0 30px rgba(255, 255, 255, 0.8)',
                }}
              />
            )}

            {/* Step 2 Simulated Live Location Pin Drop Highlight */}
            {frame >= 68 && (
              <div
                style={{
                  position: 'absolute',
                  top: '54%',
                  left: '16%',
                  transform: `scale(${pinScale})`,
                  display: 'flex',
                  alignItems: 'center',
                  gap: 10,
                  backgroundColor: COLORS.cream,
                  border: '2.5px solid #EFE0B8',
                  padding: '8px 16px',
                  borderRadius: 14,
                  boxShadow: '0 12px 28px rgba(0,0,0,0.35)',
                  zIndex: 50,
                }}
              >
                {/* Sonar Radar Wave around GPS Pin */}
                {frame >= 72 && (
                  <div
                    style={{
                      position: 'absolute',
                      left: 24,
                      top: '50%',
                      transform: `translate(-50%, -50%) scale(${gpsRadar1Scale})`,
                      width: 36,
                      height: 36,
                      borderRadius: '50%',
                      border: '2.5px solid #0B5D4B',
                      opacity: gpsRadar1Alpha,
                      pointerEvents: 'none',
                    }}
                  />
                )}
                <Img
                  src={staticFile('assets/icons/lokasi.png')}
                  style={{ width: 36, height: 36 }}
                />
                <div>
                  <b style={{ color: COLORS.ink, fontSize: 15, display: 'block' }}>GPS Terkunci</b>
                  <small style={{ color: COLORS.primaryGreen, fontSize: 13, fontWeight: 700 }}>
                    Akurat & Otomatis ✓
                  </small>
                </div>
              </div>
            )}

            {/* Step 3 Button Tap Ripple & Recoil */}
            {frame >= 120 && frame <= 150 && (
              <div
                style={{
                  position: 'absolute',
                  bottom: '10%',
                  left: '50%',
                  transform: 'translate(-50%, 50%)',
                  pointerEvents: 'none',
                  zIndex: 80,
                }}
              >
                <div
                  style={{
                    width: 85,
                    height: 85,
                    borderRadius: '50%',
                    backgroundColor: COLORS.accentYellow,
                    opacity: rippleOpacity,
                    transform: `scale(${rippleScale})`,
                    boxShadow: '0 0 35px rgba(242, 183, 5, 0.9)',
                  }}
                />
              </div>
            )}

            {/* Post-Send Success Toast Badge */}
            {frame >= 128 && (
              <div
                style={{
                  position: 'absolute',
                  bottom: '12%',
                  left: '50%',
                  transform: `translateX(-50%) scale(${successScale})`,
                  opacity: successOpacity,
                  backgroundColor: COLORS.primaryGreen,
                  color: '#FFFFFF',
                  fontFamily: FONTS.title,
                  fontSize: 16,
                  fontWeight: 700,
                  padding: '10px 22px',
                  borderRadius: 99,
                  border: '2px solid #FFFFFF',
                  boxShadow: '0 10px 25px rgba(0,0,0,0.45)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 8,
                  zIndex: 85,
                  whiteSpace: 'nowrap',
                }}
              >
                <span>✓ Laporan Terkirim!</span>
              </div>
            )}
          </div>
        </PhoneFrame>
      </div>

      {/* Floating Callout Badges - Safe Buffer >60px above subtitle */}
      <div
        style={{
          position: 'absolute',
          left: isVertical ? 0 : '58%',
          right: isVertical ? 0 : 'auto',
          top: isVertical ? 'auto' : '44%',
          bottom: isVertical ? 295 : 'auto',
          transform: isVertical ? 'none' : 'translateY(-50%)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: isVertical ? 'center' : 'flex-start',
          gap: isVertical ? 12 : 16,
          zIndex: 40,
        }}
      >
        {/* Step 1 Callout */}
        <div
          style={{
            opacity: step1Opacity,
            transform: `translateX(${step1TranslateX}px) scale(${isStep1Active ? 1.04 : 0.98})`,
            backgroundColor: isStep1Active ? COLORS.darkGreen : 'rgba(6, 45, 36, 0.88)',
            border: isStep1Active
              ? '3px solid #F2B705'
              : '2px solid rgba(255,255,255,0.85)',
            borderRadius: 18,
            padding: isVertical ? '11px 28px' : '11px 26px',
            color: '#fff',
            fontFamily: FONTS.title,
            fontSize: isVertical ? 32 : 26,
            fontWeight: 700,
            display: 'flex',
            alignItems: 'center',
            gap: 12,
            boxShadow: isStep1Active
              ? '0 10px 30px rgba(242, 183, 5, 0.4), 0 4px 12px rgba(0,0,0,0.3)'
              : '0 6px 18px rgba(0,0,0,0.25)',
            letterSpacing: 0.5,
            transition: 'all 0.25s ease',
          }}
        >
          <span style={{ color: COLORS.accentYellow }}>
            {frame >= 65 ? '✓' : '1.'}
          </span>{' '}
          Foto Kerusakan
        </div>

        {/* Step 2 Callout */}
        <div
          style={{
            opacity: step2Opacity,
            transform: `translateX(${step2TranslateX}px) scale(${isStep2Active ? 1.04 : 0.98})`,
            backgroundColor: isStep2Active ? COLORS.primaryGreen : 'rgba(11, 93, 75, 0.88)',
            border: isStep2Active
              ? '3px solid #F2B705'
              : '2px solid rgba(255,255,255,0.85)',
            borderRadius: 18,
            padding: isVertical ? '11px 28px' : '11px 26px',
            color: '#fff',
            fontFamily: FONTS.title,
            fontSize: isVertical ? 32 : 26,
            fontWeight: 700,
            display: 'flex',
            alignItems: 'center',
            gap: 12,
            boxShadow: isStep2Active
              ? '0 10px 30px rgba(242, 183, 5, 0.4), 0 4px 12px rgba(0,0,0,0.3)'
              : '0 6px 18px rgba(0,0,0,0.25)',
            letterSpacing: 0.5,
            transition: 'all 0.25s ease',
          }}
        >
          <span style={{ color: COLORS.accentYellow }}>
            {frame >= 115 ? '✓' : '2.'}
          </span>{' '}
          Lokasi Otomatis
        </div>

        {/* Step 3 Callout */}
        <div
          style={{
            opacity: step3Opacity,
            transform: `translateX(${step3TranslateX}px) scale(${isStep3Active ? 1.05 : 0.98})`,
            backgroundColor: isStep3Active ? COLORS.accentYellow : 'rgba(242, 183, 5, 0.85)',
            border: isStep3Active ? '3px solid #FFFFFF' : '2.5px solid #3A2A00',
            borderRadius: 18,
            padding: isVertical ? '11px 28px' : '11px 26px',
            color: '#3A2A00',
            fontFamily: FONTS.title,
            fontSize: isVertical ? 33 : 27,
            fontWeight: 700,
            display: 'flex',
            alignItems: 'center',
            gap: 12,
            boxShadow: isStep3Active
              ? '0 12px 35px rgba(242, 183, 5, 0.6), 0 4px 14px rgba(0,0,0,0.35)'
              : '0 6px 18px rgba(0,0,0,0.25)',
            letterSpacing: 0.5,
            transition: 'all 0.25s ease',
          }}
        >
          <span>3.</span> Sekali Klik Kirim!
        </div>
      </div>
    </AbsoluteFill>
  );
};
