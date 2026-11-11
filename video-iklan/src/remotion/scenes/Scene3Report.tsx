import React from 'react';
import { AbsoluteFill, useCurrentFrame, spring, useVideoConfig, interpolate, staticFile, Img } from 'remotion';
import { COLORS, FONTS } from '../constants';
import { PhoneFrame } from '../components/PhoneFrame';
import { RoadSignPanel } from '../components/RoadSignPanel';

export const Scene3Report: React.FC<{ isVertical?: boolean }> = ({ isVertical = true }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Phone slide in from bottom
  const phoneEntrance = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 100 },
  });
  const phoneY = interpolate(phoneEntrance, [0, 1], [300, 0]);

  // Stage 1: "1. Foto." (frames 15 to 65)
  const step1Opacity = interpolate(frame, [15, 25, 60, 68], [0, 1, 1, 0.4], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Stage 2: "2. Lokasi otomatis." (frames 65 to 115)
  const step2Opacity = interpolate(frame, [65, 75, 110, 118], [0, 1, 1, 0.4], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  // Pin drop animation on the form at frame 70
  const pinSpring = spring({
    frame: frame - 68,
    fps,
    config: { damping: 10, stiffness: 120 },
  });
  const pinScale = interpolate(pinSpring, [0, 1], [0, 1.2]);

  // Stage 3: "3. Kirim." & Yellow Touch Ripple (frames 115 to 175)
  const step3Opacity = interpolate(frame, [115, 125], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  // Touch ripple circle on the Send button around frame 122
  const rippleProgress = interpolate(frame, [122, 145], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const rippleScale = interpolate(rippleProgress, [0, 1], [0.4, 2.4]);
  const rippleOpacity = interpolate(rippleProgress, [0, 0.2, 0.8, 1], [0, 0.9, 0.4, 0]);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: COLORS.bg,
        overflow: 'hidden',
      }}
    >
      {/* Background highway aesthetic grid/accent */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(135deg, #E6EBE8 0%, #D8DFDB 100%)',
          zIndex: 0,
        }}
      />
      <div
        style={{
          position: 'absolute',
          top: 0,
          bottom: 0,
          left: isVertical ? '50%' : '35%',
          width: 8,
          borderRight: '4px dashed rgba(11, 93, 75, 0.15)',
          transform: 'translateX(-50%)',
        }}
      />

      {/* Top Banner Header - Enlarged for mobile readability */}
      <div
        style={{
          position: 'absolute',
          top: isVertical ? 70 : 34,
          left: 0,
          right: 0,
          display: 'flex',
          justifyContent: 'center',
          zIndex: 30,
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
            }}
          >
            Lapor Jalan Rusak Semudah 1-2-3
          </span>
        </RoadSignPanel>
      </div>

      {/* Central Phone Mockup - Enlarged for clear app UI detail visibility */}
      <div
        style={{
          position: 'absolute',
          left: isVertical ? '50%' : '32%',
          top: isVertical ? '39%' : '51%',
          transform: `translate(-50%, -50%) translateY(${phoneY}px)`,
          zIndex: 20,
        }}
      >
        <PhoneFrame
          width={isVertical ? 530 : 440}
          scale={isVertical ? 0.96 : 0.90}
        >
          {/* Inner Screenshot 02-buat-laporan with 100% visible unclipped UI */}
          <div style={{ position: 'relative', width: '100%', height: '100%' }}>
            <Img
              src={staticFile('assets/screens/02-buat-laporan.png')}
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'contain',
              }}
            />

            {/* Simulated Live Location Pin Drop Highlight - Enlarged badge */}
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
                  boxShadow: '0 10px 25px rgba(0,0,0,0.3)',
                  zIndex: 50,
                }}
              >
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

            {/* Yellow Touch Ripple on Send Button (Frame 122) */}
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
                    boxShadow: '0 0 30px rgba(242, 183, 5, 0.85)',
                  }}
                />
              </div>
            )}
          </div>
        </PhoneFrame>
      </div>

      {/* Floating Callout Badges - Enlarged for quick visual recognition */}
      <div
        style={{
          position: 'absolute',
          left: isVertical ? 0 : '58%',
          right: isVertical ? 0 : 'auto',
          top: isVertical ? 'auto' : '51%',
          bottom: isVertical ? 185 : 'auto',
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
            transform: `translateX(${interpolate(step1Opacity, [0, 1], [24, 0])}px)`,
            backgroundColor: COLORS.darkGreen,
            border: '2.5px solid rgba(255,255,255,0.95)',
            borderRadius: 18,
            padding: isVertical ? '11px 28px' : '11px 26px',
            color: '#fff',
            fontFamily: FONTS.title,
            fontSize: isVertical ? 32 : 26,
            fontWeight: 700,
            display: 'flex',
            alignItems: 'center',
            gap: 12,
            boxShadow: '0 8px 24px rgba(0,0,0,0.35)',
            letterSpacing: 0.5,
          }}
        >
          <span style={{ color: COLORS.accentYellow }}>1.</span> Foto Kerusakan
        </div>

        {/* Step 2 Callout */}
        <div
          style={{
            opacity: step2Opacity,
            transform: `translateX(${interpolate(step2Opacity, [0, 1], [24, 0])}px)`,
            backgroundColor: COLORS.primaryGreen,
            border: '2.5px solid rgba(255,255,255,0.95)',
            borderRadius: 18,
            padding: isVertical ? '11px 28px' : '11px 26px',
            color: '#fff',
            fontFamily: FONTS.title,
            fontSize: isVertical ? 32 : 26,
            fontWeight: 700,
            display: 'flex',
            alignItems: 'center',
            gap: 12,
            boxShadow: '0 8px 24px rgba(0,0,0,0.35)',
            letterSpacing: 0.5,
          }}
        >
          <span style={{ color: COLORS.accentYellow }}>2.</span> Lokasi Otomatis
        </div>

        {/* Step 3 Callout */}
        <div
          style={{
            opacity: step3Opacity,
            transform: `translateX(${interpolate(step3Opacity, [0, 1], [24, 0])}px)`,
            backgroundColor: COLORS.accentYellow,
            border: '2.5px solid #3A2A00',
            borderRadius: 18,
            padding: isVertical ? '11px 28px' : '11px 26px',
            color: '#3A2A00',
            fontFamily: FONTS.title,
            fontSize: isVertical ? 33 : 27,
            fontWeight: 700,
            display: 'flex',
            alignItems: 'center',
            gap: 12,
            boxShadow: '0 8px 24px rgba(0,0,0,0.35)',
            letterSpacing: 0.5,
          }}
        >
          <span>3.</span> Sekali Klik Kirim!
        </div>
      </div>
    </AbsoluteFill>
  );
};
