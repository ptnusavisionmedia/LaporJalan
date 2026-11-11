import React from 'react';
import { AbsoluteFill, useCurrentFrame, interpolate, staticFile, Img } from 'remotion';
import { COLORS, FONTS } from '../constants';
import { RoadSignPanel } from '../components/RoadSignPanel';

export const Scene1Hook: React.FC<{ isVertical?: boolean }> = ({ isVertical = true }) => {
  const frame = useCurrentFrame();

  // Slow push-in zoom: closer, more detailed pothole view
  const zoom = interpolate(frame, [0, 120], [1.06, 1.18], {
    extrapolateRight: 'clamp',
  });

  // Camera shake when wheel hits hole (around frame 10 to 35)
  const shakeIntensity = interpolate(frame, [8, 14, 28, 38], [0, 12, 6, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const shakeX = Math.sin(frame * 2.8) * shakeIntensity;
  const shakeY = Math.cos(frame * 3.4) * (shakeIntensity * 0.7);

  // Text per-word reveal: "Sudah" (frame 18), "berapa" (frame 36), "lama?" (frame 54)
  const word1 = interpolate(frame, [16, 24], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const word2 = interpolate(frame, [34, 42], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const word3 = interpolate(frame, [52, 60], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#111',
        overflow: 'hidden',
      }}
    >
      {/* Background Image: jalan-berlubang */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          transform: `scale(${zoom}) translate(${shakeX}px, ${shakeY}px)`,
          transformOrigin: 'center 60%',
        }}
      >
        <Img
          src={staticFile('assets/foto/jalan-berlubang.png')}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
          }}
        />
        {/* Subtle cinematic gradient vignette */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'linear-gradient(180deg, rgba(0,0,0,0.25) 0%, rgba(0,0,0,0.05) 40%, rgba(6,55,45,0.65) 75%, rgba(6,55,45,0.92) 100%)',
          }}
        />
      </div>

      {/* Floating Highway Pin Callout on the pothole - Enlarged for impact */}
      <div
        style={{
          position: 'absolute',
          top: isVertical ? '44%' : '42%',
          left: isVertical ? '50%' : '52%',
          transform: `translate(-50%, -100%) scale(${interpolate(frame, [15, 30], [0.5, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })})`,
          opacity: interpolate(frame, [15, 25], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }),
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          filter: 'drop-shadow(0 12px 24px rgba(0,0,0,0.65))',
        }}
      >
        <Img
          src={staticFile('assets/icons/jalan-berlubang.png')}
          style={{ width: isVertical ? 120 : 96, height: isVertical ? 120 : 96 }}
        />
        <div
          style={{
            backgroundColor: COLORS.dangerRed,
            color: '#fff',
            fontFamily: FONTS.title,
            fontWeight: 700,
            fontSize: isVertical ? 26 : 21,
            padding: isVertical ? '6px 20px' : '4px 18px',
            borderRadius: 99,
            marginTop: -6,
            border: '2.5px solid #FFFFFF',
            boxShadow: '0 4px 12px rgba(0,0,0,0.45)',
            letterSpacing: 0.5,
          }}
        >
          RUSAK PARAH
        </div>
      </div>

      {/* Big Headline in Bottom Area (Road Sign Box) - Safe Margin above Subtitle */}
      <div
        style={{
          position: 'absolute',
          left: isVertical ? 48 : 80,
          bottom: isVertical ? 215 : 100,
          right: isVertical ? 48 : 'auto',
          zIndex: 10,
        }}
      >
        <RoadSignPanel
          backgroundColor="rgba(11, 93, 75, 0.94)"
          borderRadius={24}
          innerOffset={10}
          style={{
            padding: isVertical ? '26px 36px' : '20px 32px',
            maxWidth: isVertical ? 940 : 660,
          }}
        >
          <div
            style={{
              fontFamily: FONTS.title,
              fontSize: isVertical ? 74 : 54,
              fontWeight: 700,
              color: COLORS.cream,
              lineHeight: 1.15,
              letterSpacing: 0.5,
              textTransform: 'uppercase',
            }}
          >
            <span style={{ opacity: word1, display: 'inline-block', marginRight: 14 }}>
              Sudah
            </span>
            <span style={{ opacity: word2, display: 'inline-block', marginRight: 14 }}>
              berapa
            </span>
            <span
              style={{
                opacity: word3,
                display: 'inline-block',
                color: COLORS.accentYellow,
              }}
            >
              lama?
            </span>
          </div>
          <div
            style={{
              fontFamily: FONTS.body,
              fontSize: isVertical ? 28 : 21,
              color: '#DCEFE6',
              marginTop: 10,
              opacity: word3,
              fontWeight: 600,
            }}
          >
            Bahaya jalan berlubang yang tak kunjung diperbaiki.
          </div>
        </RoadSignPanel>
      </div>
    </AbsoluteFill>
  );
};
