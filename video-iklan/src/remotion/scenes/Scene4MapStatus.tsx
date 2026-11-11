import React from 'react';
import { AbsoluteFill, useCurrentFrame, interpolate, staticFile, Img } from 'remotion';
import { COLORS, FONTS } from '../constants';
import { PhoneFrame } from '../components/PhoneFrame';
import { RoadSignPanel } from '../components/RoadSignPanel';

export const Scene4MapStatus: React.FC<{ isVertical?: boolean }> = ({ isVertical = true }) => {
  const frame = useCurrentFrame();

  // Pin pulse on map
  const pinPulse = interpolate(Math.sin((frame / 10) * Math.PI), [-1, 1], [1.0, 1.35]);

  // Transition from Map to Status detail card
  const mapOpacity = interpolate(frame, [65, 75], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const detailOpacity = interpolate(frame, [68, 78], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Animated 4-step status progression corresponding to SFX pops:
  // Pop 1 @ 13.5s (frame 15) -> Menunggu
  // Pop 2 @ 14.5s (frame 45) -> Diverifikasi
  // Pop 3 @ 15.5s (frame 75) -> Diproses
  // Pop 4 @ 16.5s (frame 105) -> Selesai!
  let currentStep = 0;
  if (frame >= 105) currentStep = 3;
  else if (frame >= 75) currentStep = 2;
  else if (frame >= 45) currentStep = 1;
  else currentStep = 0;

  const statuses = [
    { label: 'Menunggu', color: COLORS.statusMenunggu, desc: 'Laporan warga diterima' },
    { label: 'Diverifikasi', color: COLORS.statusDiverifikasi, desc: 'Ditinjau dinas teknis' },
    { label: 'Diproses', color: COLORS.statusDiproses, desc: 'Petugas mulai perbaikan' },
    { label: 'Selesai', color: COLORS.statusSelesai, desc: 'Jalan mulus & aman dilalui! ✓' },
  ];

  // Pop animation trigger
  const popFrame = frame % 30;
  const chipScale = interpolate(popFrame, [0, 6, 16], [1.1, 1.2, 1.0], {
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
      {/* Background Accent */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(145deg, #DFE6E1 0%, #CCD7D0 100%)',
        }}
      />

      {/* Top Road Sign Header - Enlarged for mobile readability */}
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
            Pantau Progres Sampai Selesai
          </span>
        </RoadSignPanel>
      </div>

      {/* Smartphone Mockup - Enlarged for map clarity & clear status card visibility */}
      <div
        style={{
          position: 'absolute',
          left: isVertical ? '50%' : '32%',
          top: isVertical ? '39%' : '51%',
          transform: 'translate(-50%, -50%)',
          zIndex: 20,
        }}
      >
        <PhoneFrame
          width={isVertical ? 530 : 440}
          scale={isVertical ? 0.96 : 0.90}
        >
          <div style={{ position: 'relative', width: '100%', height: '100%' }}>
            {/* Screen 1: 03-peta */}
            <div
              style={{
                position: 'absolute',
                inset: 0,
                opacity: mapOpacity,
              }}
            >
              <Img
                src={staticFile('assets/screens/03-peta.png')}
                style={{ width: '100%', height: '100%', objectFit: 'contain' }}
              />
              {/* Highlight Pin pulsing on map - Enlarged */}
              <div
                style={{
                  position: 'absolute',
                  left: '52%',
                  top: '48%',
                  transform: `translate(-50%, -100%) scale(${pinPulse})`,
                  filter: 'drop-shadow(0 8px 16px rgba(0,0,0,0.55))',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                }}
              >
                <Img
                  src={staticFile('assets/icons/area-berbahaya.png')}
                  style={{ width: 64, height: 64 }}
                />
              </div>
            </div>

            {/* Screen 2: 04-detail-status */}
            <div
              style={{
                position: 'absolute',
                inset: 0,
                opacity: detailOpacity,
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

      {/* Real-time Stepper Box - Enlarged typography & status indicator */}
      <div
        style={{
          position: 'absolute',
          left: isVertical ? 32 : '58%',
          right: isVertical ? 32 : 'auto',
          bottom: isVertical ? 180 : 'auto',
          top: isVertical ? 'auto' : '51%',
          transform: isVertical ? 'none' : 'translateY(-50%)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: isVertical ? 'center' : 'flex-start',
          gap: 12,
          zIndex: 40,
        }}
      >
        <div
          style={{
            backgroundColor: '#FFFFFF',
            border: `3px solid ${statuses[currentStep].color}`,
            borderRadius: 22,
            padding: isVertical ? '15px 30px' : '14px 26px',
            boxShadow: '0 16px 42px rgba(0,0,0,0.25)',
            display: 'flex',
            alignItems: 'center',
            gap: 18,
            transform: `scale(${chipScale})`,
            transition: 'border-color 0.2s',
          }}
        >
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
              boxShadow: '0 4px 12px rgba(0,0,0,0.2)',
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

        {/* 4 Step Progress Pills - Enlarged */}
        <div style={{ display: 'flex', gap: 12 }}>
          {statuses.map((st, i) => (
            <div
              key={i}
              style={{
                width: isVertical ? 54 : 42,
                height: 10,
                borderRadius: 5,
                backgroundColor: i <= currentStep ? st.color : '#C9D1CD',
                boxShadow: i === currentStep ? `0 0 12px ${st.color}` : 'none',
              }}
            />
          ))}
        </div>
      </div>
    </AbsoluteFill>
  );
};
