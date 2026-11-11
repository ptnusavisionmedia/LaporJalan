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
import { PhoneFrame } from '../components/PhoneFrame';
import { RoadSignPanel } from '../components/RoadSignPanel';

export const Scene4MapStatus: React.FC<{ isVertical?: boolean }> = ({ isVertical = true }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Gentle ambient float and 3D perspective for phone
  const ambientFloat = Math.sin(frame * 0.06) * 5;
  const ambientTiltX = Math.cos(frame * 0.05) * 1.5;
  const ambientTiltY = Math.sin(frame * 0.04) * 1.2;

  // Header Banner Entrance
  const headerSpring = spring({
    frame: frame - 4,
    fps,
    config: { damping: 15, stiffness: 100 },
  });
  const headerY = interpolate(headerSpring, [0, 1], [-60, 0]);

  // Subtle live map pan & zoom (Frames 0 to 70)
  const mapZoom = interpolate(frame, [0, 70], [1.0, 1.08], {
    extrapolateRight: 'clamp',
    easing: Easing.bezier(0.25, 0.1, 0.25, 1.0),
  });
  const mapPanY = interpolate(frame, [0, 70], [0, -18], {
    extrapolateRight: 'clamp',
    easing: Easing.bezier(0.25, 0.1, 0.25, 1.0),
  });

  // Pin pulse & concentric radar rings on map
  const pinPulse = interpolate(
    Math.sin((frame / 10) * Math.PI),
    [-1, 1],
    [1.0, 1.25]
  );
  const mapRadar = ((frame * 1.5) % 30) / 30;
  const mapRadarScale = interpolate(mapRadar, [0, 1], [0.8, 2.5]);
  const mapRadarAlpha = interpolate(mapRadar, [0, 0.2, 0.8, 1], [0, 0.8, 0.2, 0]);

  // Fluid card slide transition from Map to Detail Status (Frames 66 to 78)
  const mapSlideY = interpolate(frame, [66, 76], [0, -40], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.bezier(0.4, 0, 0.2, 1),
  });
  const mapOpacity = interpolate(frame, [66, 75], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const detailSlideY = interpolate(frame, [68, 78], [60, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });
  const detailOpacity = interpolate(frame, [68, 76], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Animated 4-step status progression corresponding to SFX pops:
  // Pop 1 @ 13.5s (frame 15) -> Menunggu
  // Pop 2 @ 14.5s (frame 45) -> Diverifikasi
  // Pop 3 @ 15.5s (frame 75) -> Diproses
  // Pop 4 @ 16.5s (frame 105) -> Selesai!
  let currentStep = 0;
  let activePopFrame = frame - 15;
  if (frame >= 105) {
    currentStep = 3;
    activePopFrame = frame - 105;
  } else if (frame >= 75) {
    currentStep = 2;
    activePopFrame = frame - 75;
  } else if (frame >= 45) {
    currentStep = 1;
    activePopFrame = frame - 45;
  } else {
    currentStep = 0;
    activePopFrame = Math.max(0, frame - 15);
  }

  const statuses = [
    { label: 'Menunggu', color: COLORS.statusMenunggu, desc: 'Laporan warga diterima' },
    { label: 'Diverifikasi', color: COLORS.statusDiverifikasi, desc: 'Ditinjau dinas teknis' },
    { label: 'Diproses', color: COLORS.statusDiproses, desc: 'Petugas mulai perbaikan' },
    { label: 'Selesai', color: COLORS.statusSelesai, desc: 'Jalan mulus & aman dilalui! ✓' },
  ];

  // Elastic pop punch scale on status trigger
  const chipScale = interpolate(activePopFrame, [0, 5, 14], [1.0, 1.15, 1.0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });

  // Celebration glow on Step 4 (frame 105+)
  const completionGlow = frame >= 105
    ? interpolate(Math.sin((frame - 105) * 0.2), [-1, 1], [15, 30])
    : 0;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: COLORS.bg,
        overflow: 'hidden',
      }}
    >
      {/* Background Accent Gradient */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(145deg, #DFE6E1 0%, #CCD7D0 100%)',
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

      {/* Top Road Sign Header */}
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
            Pantau Progres Sampai Selesai
          </span>
        </RoadSignPanel>
      </div>

      {/* Smartphone Mockup - Optimized coordinates preventing lower-screen congestion */}
      <div
        style={{
          position: 'absolute',
          left: isVertical ? '50%' : '32%',
          top: isVertical ? '36%' : '44%',
          transform: 'translate(-50%, -50%)',
          zIndex: 20,
        }}
      >
        <PhoneFrame
          width={isVertical ? 530 : 430}
          scale={isVertical ? 0.94 : 0.75}
          tiltX={ambientTiltX}
          tiltY={ambientTiltY}
          floatY={ambientFloat}
        >
          <div style={{ position: 'relative', width: '100%', height: '100%' }}>
            {/* Screen 1: 03-peta (Live dynamic map with subtle camera movement) */}
            <div
              style={{
                position: 'absolute',
                inset: 0,
                opacity: mapOpacity,
                transform: `translateY(${mapSlideY}px) scale(${mapZoom})`,
                transformOrigin: 'center 50%',
              }}
            >
              <Img
                src={staticFile('assets/screens/03-peta.png')}
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'contain',
                  transform: `translateY(${mapPanY}px)`,
                }}
              />

              {/* Pulsing hazard pin on map */}
              <div
                style={{
                  position: 'absolute',
                  left: '52%',
                  top: '48%',
                  transform: `translate(-50%, -100%) scale(${pinPulse})`,
                  filter: 'drop-shadow(0 8px 16px rgba(0,0,0,0.6))',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                }}
              >
                {/* Sonar Radar Wave on map pin */}
                <div
                  style={{
                    position: 'absolute',
                    top: '50%',
                    left: '50%',
                    transform: `translate(-50%, -50%) scale(${mapRadarScale})`,
                    width: 50,
                    height: 50,
                    borderRadius: '50%',
                    border: '3px solid #E53935',
                    opacity: mapRadarAlpha,
                    pointerEvents: 'none',
                  }}
                />
                <Img
                  src={staticFile('assets/icons/area-berbahaya.png')}
                  style={{ width: 64, height: 64 }}
                />
              </div>
            </div>

            {/* Screen 2: 04-detail-status (Slides up into view smoothly) */}
            <div
              style={{
                position: 'absolute',
                inset: 0,
                opacity: detailOpacity,
                transform: `translateY(${detailSlideY}px)`,
                boxShadow: frame >= 68 ? '0 -15px 35px rgba(0,0,0,0.35)' : 'none',
              }}
            >
              <Img
                src={staticFile('assets/screens/04-detail-status.png')}
                style={{ width: '100%', height: '100%', objectFit: 'contain' }}
              />
            </div>
          </div>
        </PhoneFrame>
      </div>

      {/* Real-time Stepper Box - Ample breathing room above Subtitle Safe Zone */}
      <div
        style={{
          position: 'absolute',
          left: isVertical ? 32 : '58%',
          right: isVertical ? 32 : 'auto',
          bottom: isVertical ? 295 : 'auto',
          top: isVertical ? 'auto' : '44%',
          transform: isVertical ? 'none' : 'translateY(-50%)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: isVertical ? 'center' : 'flex-start',
          gap: 14,
          zIndex: 40,
        }}
      >
        <div
          style={{
            backgroundColor: '#FFFFFF',
            border: `3px solid ${statuses[currentStep].color}`,
            borderRadius: 22,
            padding: isVertical ? '15px 30px' : '14px 26px',
            boxShadow:
              currentStep === 3
                ? `0 16px 45px rgba(0,0,0,0.25), 0 0 ${completionGlow}px rgba(46, 125, 50, 0.5)`
                : '0 16px 42px rgba(0,0,0,0.22)',
            display: 'flex',
            alignItems: 'center',
            gap: 18,
            transform: `scale(${chipScale})`,
            transition: 'border-color 0.25s ease',
          }}
        >
          {/* Animated Chip Number / Checkmark */}
          <div
            style={{
              width: 50,
              height: 50,
              borderRadius: '50%',
              backgroundColor: statuses[currentStep].color,
              color: '#FFFFFF',
              fontFamily: FONTS.title,
              fontSize: 26,
              fontWeight: 700,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 4px 14px rgba(0,0,0,0.25)',
              transition: 'background-color 0.25s ease',
            }}
          >
            {currentStep === 3 ? '✓' : currentStep + 1}
          </div>

          <div>
            <div
              style={{
                fontFamily: FONTS.title,
                fontSize: isVertical ? 32 : 26,
                fontWeight: 700,
                color: statuses[currentStep].color,
                textTransform: 'uppercase',
                letterSpacing: 0.5,
              }}
            >
              Status: {statuses[currentStep].label}
            </div>
            <div
              style={{
                fontFamily: FONTS.body,
                fontSize: isVertical ? 20 : 17,
                color: COLORS.muted,
                marginTop: 3,
                fontWeight: 600,
              }}
            >
              {statuses[currentStep].desc}
            </div>
          </div>
        </div>

        {/* 4 Step Progress Pills with Active Indicator & Glow */}
        <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
          {statuses.map((st, i) => {
            const isCompleted = i <= currentStep;
            const isCurrent = i === currentStep;
            return (
              <div
                key={i}
                style={{
                  width: isVertical ? 56 : 44,
                  height: 10,
                  borderRadius: 5,
                  backgroundColor: isCompleted ? st.color : '#CAD3CF',
                  boxShadow: isCurrent
                    ? `0 0 14px ${st.color}`
                    : isCompleted
                    ? `0 0 6px ${st.color}88`
                    : 'none',
                  transform: isCurrent ? 'scaleY(1.3)' : 'scaleY(1.0)',
                  transition: 'all 0.25s ease',
                }}
              />
            );
          })}
        </div>
      </div>
    </AbsoluteFill>
  );
};
