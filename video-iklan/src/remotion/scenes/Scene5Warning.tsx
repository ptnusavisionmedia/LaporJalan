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

export const Scene5Warning: React.FC<{ isVertical?: boolean }> = ({ isVertical = true }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Radar Pulse waves from dangerous area icon
  const radar1 = (frame % 28) / 28;
  const radar1Scale = interpolate(radar1, [0, 1], [0.9, 2.4]);
  const radar1Alpha = interpolate(radar1, [0, 0.2, 0.8, 1], [0, 0.8, 0.25, 0]);

  const radar2 = ((frame + 14) % 28) / 28;
  const radar2Scale = interpolate(radar2, [0, 1], [0.9, 2.4]);
  const radar2Alpha = interpolate(radar2, [0, 0.2, 0.8, 1], [0, 0.8, 0.25, 0]);

  // Subtle phone haptic vibration on notification arrival (Frame 10 to 24)
  let phoneVibeX = 0;
  if (frame >= 10 && frame <= 24) {
    const elapsed = frame - 10;
    const decay = Math.exp(-elapsed * 0.2);
    phoneVibeX = Math.sin(elapsed * 3.5) * 6 * decay;
  }

  // Siluet natural walking bobbing cadence (stops once evading)
  const isWalking = frame < 28;
  const walkBob = isWalking ? Math.sin(frame * 0.38) * 4.5 : 0;
  const walkTilt = isWalking ? Math.sin(frame * 0.38) * 1.8 : 0;

  // Siluet avoids hazard / shifts aside safely with smooth cubic bezier curve
  const evadeShift = interpolate(frame, [25, 62], [0, isVertical ? -80 : -130], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.bezier(0.22, 1, 0.36, 1),
  });

  // "Menghindar Aman" badge spring
  const badgeSpring = spring({
    frame: frame - 35,
    fps,
    config: { damping: 12, stiffness: 130 },
  });
  const badgeScale = interpolate(badgeSpring, [0, 1], [0.4, 1.0]);
  const badgeOpacity = interpolate(frame, [35, 42], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Header Banner Entrance
  const headerSpring = spring({
    frame: frame - 4,
    fps,
    config: { damping: 15, stiffness: 100 },
  });
  const headerY = interpolate(headerSpring, [0, 1], [-60, 0]);

  // Ambient danger red road pulse wash
  const redWashOpacity = interpolate(
    Math.sin((frame / 14) * Math.PI),
    [-1, 1],
    [0.12, 0.24]
  );

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#091512',
        overflow: 'hidden',
      }}
    >
      {/* Dark night road atmospheric background */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(180deg, #071914 0%, #061511 45%, #10251F 100%)',
        }}
      />

      {/* Cautionary Ambient Red Pulse Light Wash */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'radial-gradient(circle at 70% 50%, rgba(200, 54, 43, 0.35) 0%, transparent 60%)',
          opacity: redWashOpacity,
          pointerEvents: 'none',
        }}
      />

      {/* Top Banner Road Sign */}
      <div
        style={{
          position: 'absolute',
          top: isVertical ? 70 : 34,
          left: 0,
          right: 0,
          display: 'flex',
          justifyContent: 'center',
          zIndex: 35,
          transform: `translateY(${headerY}px)`,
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
              textShadow: '0 2px 4px rgba(0,0,0,0.3)',
            }}
          >
            Peringatan Dini Saat Mendekati Bahaya
          </span>
        </RoadSignPanel>
      </div>

      {/* Dangerous Pothole Zone Marker on the road */}
      <div
        style={{
          position: 'absolute',
          top: isVertical ? '41%' : '44%',
          right: isVertical ? 35 : 'auto',
          left: isVertical ? 'auto' : '14%',
          transform: 'translateY(-50%)',
          width: isVertical ? 155 : 170,
          height: isVertical ? 86 : 94,
          borderRadius: '50%',
          border: '3px dashed #E53935',
          backgroundColor: 'rgba(200, 54, 43, 0.35)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 5,
          boxShadow: '0 0 25px rgba(229, 57, 53, 0.35)',
        }}
      >
        {/* Pulsing Alert Wave 1 */}
        <div
          style={{
            position: 'absolute',
            inset: -12,
            borderRadius: '50%',
            border: '3px solid #E53935',
            transform: `scale(${radar1Scale})`,
            opacity: radar1Alpha,
            pointerEvents: 'none',
          }}
        />
        {/* Pulsing Alert Wave 2 */}
        <div
          style={{
            position: 'absolute',
            inset: -12,
            borderRadius: '50%',
            border: '2px solid #FF8A80',
            transform: `scale(${radar2Scale})`,
            opacity: radar2Alpha,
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
            color: '#FFA8A8',
            textTransform: 'uppercase',
            marginTop: 3,
            letterSpacing: 0.8,
            textShadow: '0 1px 3px rgba(0,0,0,0.6)',
          }}
        >
          Radius 200 m
        </span>
      </div>

      {/* Walking Silhouette Figure with human cadence & smart evasion */}
      <div
        style={{
          position: 'absolute',
          top: isVertical ? '41%' : '44%',
          left: isVertical ? 40 : '30%',
          transform: `translateY(calc(-50% + ${walkBob}px)) translateX(${
            evadeShift * (isVertical ? 0.45 : 1)
          }px) rotate(${walkTilt}deg)`,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          zIndex: 10,
          opacity: 0.94,
          filter: 'drop-shadow(0 10px 20px rgba(0,0,0,0.7))',
        }}
      >
        <svg
          width={isVertical ? 130 : 160}
          height={isVertical ? 260 : 310}
          viewBox="0 0 100 200"
          fill="#E2EFEA"
        >
          <circle cx="50" cy="24" r="14" fill="#E2EFEA" />
          <path
            d="M38 42 C38 42, 32 80, 30 110 L22 195 L34 195 L46 115 L54 115 L66 195 L78 195 L70 105 L62 42 Z"
            fill="#E2EFEA"
          />
          <path d="M38 46 L24 75 L38 85 L44 58 Z" fill="#E2EFEA" />
          <rect x="22" y="80" width="16" height="28" rx="3" fill="#6EE7B7" />
        </svg>

        {/* Evasion Success Badge */}
        {frame >= 35 && (
          <div
            style={{
              marginTop: 10,
              backgroundColor: COLORS.primaryGreen,
              color: '#fff',
              fontFamily: FONTS.title,
              fontSize: isVertical ? 18 : 20,
              fontWeight: 700,
              padding: '6px 20px',
              borderRadius: 99,
              border: '2px solid #FFFFFF',
              boxShadow: '0 8px 22px rgba(0,0,0,0.6)',
              whiteSpace: 'nowrap',
              letterSpacing: 0.5,
              transform: `scale(${badgeScale})`,
              opacity: badgeOpacity,
            }}
          >
            ✓ Menghindar Aman
          </div>
        )}
      </div>

      {/* Smartphone mockup displaying 05-notifikasi with haptic vibration */}
      <div
        style={{
          position: 'absolute',
          left: isVertical ? '50%' : '68%',
          top: isVertical ? '36%' : '44%',
          transform: `translate(calc(-50% + ${phoneVibeX}px), -50%)`,
          zIndex: 25,
        }}
      >
        <PhoneFrame
          width={isVertical ? 530 : 430}
          scale={isVertical ? 0.94 : 0.75}
          style={{
            boxShadow:
              frame >= 10 && frame <= 50
                ? '0 35px 90px rgba(0, 0, 0, 0.5), 0 0 35px rgba(200, 54, 43, 0.45)'
                : undefined,
          }}
        >
          <div style={{ position: 'relative', width: '100%', height: '100%' }}>
            <Img
              src={staticFile('assets/screens/05-notifikasi.png')}
              style={{ width: '100%', height: '100%', objectFit: 'contain' }}
            />

            {/* Glowing highlight beacon on the notification icon */}
            <div
              style={{
                position: 'absolute',
                top: '36%',
                left: 18,
                width: 76,
                height: 76,
                borderRadius: '50%',
                border: '3.5px solid #E53935',
                transform: `scale(${radar1Scale})`,
                opacity: radar1Alpha,
                pointerEvents: 'none',
                boxShadow: '0 0 16px rgba(229, 57, 53, 0.6)',
              }}
            />
          </div>
        </PhoneFrame>
      </div>
    </AbsoluteFill>
  );
};
