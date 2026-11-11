import React from 'react';
import { AbsoluteFill, useCurrentFrame, spring, useVideoConfig, interpolate, staticFile, Img } from 'remotion';
import { COLORS, FONTS } from '../constants';

export const Scene2Brand: React.FC<{ isVertical?: boolean }> = ({ isVertical = true }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Pin logo drops from top and bounces once
  const pinDrop = spring({
    frame,
    fps,
    config: {
      damping: 10,
      mass: 0.9,
      stiffness: 110,
    },
  });

  const pinY = interpolate(pinDrop, [0, 1], [-450, 0]);
  const pinScale = interpolate(pinDrop, [0, 0.7, 1], [0.5, 1.15, 1.0]);

  // Wordmark typewriter reveal
  const textProgress = interpolate(frame, [18, 45], [0, 10], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const fullText = "LaporJalan";
  const displayedChars = Math.floor(textProgress);
  const displayedText = fullText.slice(0, displayedChars);

  // Dashed lane wipe under wordmark (frame 32 to 58)
  const laneWidth = interpolate(frame, [32, 58], [0, isVertical ? 560 : 600], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Tagline fade in
  const taglineOpacity = interpolate(frame, [46, 62], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: COLORS.primaryGreen,
        overflow: 'hidden',
      }}
    >
      {/* Indonesian Road Sign White Frame Outer Offset */}
      <div
        style={{
          position: 'absolute',
          inset: isVertical ? 28 : 24,
          borderRadius: 36,
          border: '3px solid rgba(255, 255, 255, 0.92)',
          boxShadow: 'inset 0 0 40px rgba(0, 0, 0, 0.25)',
          pointerEvents: 'none',
        }}
      />

      {/* Main Content Container */}
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          height: '100%',
          width: '100%',
          padding: '0 40px',
          boxSizing: 'border-box',
          position: 'relative',
          zIndex: 10,
        }}
      >
        {/* Pin Logo with bounce - Enlarged for stronger brand dominance */}
        <div
          style={{
            transform: `translateY(${pinY}px) scale(${pinScale})`,
            filter: 'drop-shadow(0 25px 50px rgba(0,0,0,0.5))',
          }}
        >
          <div
            style={{
              width: isVertical ? 270 : 210,
              height: isVertical ? 270 : 210,
              borderRadius: 60,
              backgroundColor: '#fff',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 0 0 10px rgba(255, 249, 235, 0.95), 0 25px 60px rgba(0,0,0,0.45)',
              overflow: 'hidden',
            }}
          >
            <Img
              src={staticFile('assets/logo.png')}
              style={{
                width: isVertical ? 235 : 180,
                height: isVertical ? 235 : 180,
                objectFit: 'contain',
              }}
            />
          </div>
        </div>

        {/* Wordmark typewriter */}
        <div
          style={{
            marginTop: 36,
            height: isVertical ? 115 : 90,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <h1
            style={{
              fontFamily: FONTS.title,
              fontSize: isVertical ? 104 : 80,
              fontWeight: 700,
              color: '#FFFFFF',
              letterSpacing: 2.5,
              margin: 0,
              textTransform: 'uppercase',
              textShadow: '0 4px 16px rgba(0,0,0,0.35)',
            }}
          >
            {displayedText}
            {displayedChars < fullText.length && (
              <span style={{ color: COLORS.accentYellow, marginLeft: 4 }}>|</span>
            )}
          </h1>
        </div>

        {/* Road Dashed Line Sweeping Across */}
        <div
          style={{
            width: isVertical ? 560 : 600,
            height: 14,
            display: 'flex',
            justifyContent: 'center',
            marginTop: 12,
          }}
        >
          <div
            style={{
              width: laneWidth,
              borderTop: '6px dashed rgba(255, 255, 255, 0.9)',
            }}
          />
        </div>

        {/* Tagline Badge */}
        <div
          style={{
            opacity: taglineOpacity,
            transform: `translateY(${interpolate(taglineOpacity, [0, 1], [20, 0])}px)`,
            marginTop: 32,
            backgroundColor: 'rgba(6, 55, 45, 0.75)',
            border: '2px solid rgba(255, 249, 235, 0.85)',
            borderRadius: 99,
            padding: isVertical ? '16px 42px' : '12px 34px',
            boxShadow: '0 8px 24px rgba(0,0,0,0.3)',
          }}
        >
          <span
            style={{
              fontFamily: FONTS.title,
              fontSize: isVertical ? 42 : 32,
              fontWeight: 600,
              color: COLORS.cream,
              letterSpacing: 1.2,
            }}
          >
            Laporkan. Pantau. Sampai diperbaiki.
          </span>
        </div>
      </div>
    </AbsoluteFill>
  );
};
