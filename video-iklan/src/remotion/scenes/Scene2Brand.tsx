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

export const Scene2Brand: React.FC<{ isVertical?: boolean }> = ({ isVertical = true }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Pin logo drops from top with weighted spring physics
  const pinDrop = spring({
    frame,
    fps,
    config: {
      damping: 12,
      mass: 1.1,
      stiffness: 120,
    },
  });

  const pinY = interpolate(pinDrop, [0, 1], [-450, 0]);

  // Subtle organic squish and stretch upon landing (around frame 16-24)
  const squish = interpolate(frame, [15, 19, 24], [1.0, 0.93, 1.0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.quad),
  });
  const stretchX = interpolate(frame, [15, 19, 24], [1.0, 1.07, 1.0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.quad),
  });

  // Specular light shimmer across the logo surface (frames 32 to 54)
  const shimmerPos = interpolate(frame, [32, 54], [-120, 220], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.inOut(Easing.cubic),
  });

  // Wordmark typewriter reveal
  const fullText = "LaporJalan";
  const textProgress = interpolate(frame, [18, 44], [0, fullText.length], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.linear,
  });
  const displayedChars = Math.floor(textProgress);
  const displayedText = fullText.slice(0, displayedChars);

  // Dashed lane wipe under wordmark (frame 30 to 56)
  const laneWidth = interpolate(frame, [30, 56], [0, isVertical ? 560 : 600], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });

  // Animated highway dash traveling offset (simulating motion)
  const dashOffset = (frame * 3.5) % 40;

  // Tagline spring entrance
  const taglineSpring = spring({
    frame: frame - 44,
    fps,
    config: { damping: 14, stiffness: 100 },
  });
  const taglineOpacity = interpolate(taglineSpring, [0, 1], [0, 1]);
  const taglineY = interpolate(taglineSpring, [0, 1], [25, 0]);

  // Subtle camera push into Scene 3
  const sceneExitZoom = interpolate(frame, [76, 90], [1.0, 1.05], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.in(Easing.quad),
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: COLORS.primaryGreen,
        overflow: 'hidden',
        transform: `scale(${sceneExitZoom})`,
      }}
    >
      {/* Highway Sign Road Sign Outer Offset Frame */}
      <div
        style={{
          position: 'absolute',
          inset: isVertical ? 28 : 24,
          borderRadius: 36,
          border: '3px solid rgba(255, 255, 255, 0.94)',
          boxShadow: 'inset 0 0 50px rgba(0, 0, 0, 0.28)',
          pointerEvents: 'none',
        }}
      />

      {/* Subtle specular lighting reflection across entire board */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'radial-gradient(ellipse at 50% 30%, rgba(255, 255, 255, 0.12) 0%, rgba(0, 0, 0, 0.22) 100%)',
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
        {/* Pin Logo with realistic bounce & squish */}
        <div
          style={{
            transform: `translateY(${pinY}px) scaleX(${stretchX}) scaleY(${squish})`,
            filter: 'drop-shadow(0 28px 55px rgba(0,0,0,0.52))',
          }}
        >
          <div
            style={{
              width: isVertical ? 270 : 210,
              height: isVertical ? 270 : 210,
              borderRadius: 60,
              backgroundColor: '#FFFFFF',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow:
                '0 0 0 10px rgba(255, 249, 235, 0.95), 0 25px 60px rgba(0,0,0,0.45)',
              overflow: 'hidden',
              position: 'relative',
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

            {/* Specular Light Shimmer Sweep */}
            {frame >= 30 && frame <= 56 && (
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  transform: `translateX(${shimmerPos}%) rotate(25deg)`,
                  background:
                    'linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.65) 50%, transparent 100%)',
                  width: '70%',
                  pointerEvents: 'none',
                }}
              />
            )}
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
              textShadow: '0 4px 20px rgba(0,0,0,0.4)',
              display: 'flex',
              alignItems: 'center',
            }}
          >
            {displayedText}
            {displayedChars < fullText.length && (
              <span
                style={{
                  color: COLORS.accentYellow,
                  marginLeft: 4,
                  opacity: Math.sin(frame * 0.5) > 0 ? 1 : 0,
                }}
              >
                |
              </span>
            )}
          </h1>
        </div>

        {/* Road Dashed Line Sweeping Across with motion */}
        <div
          style={{
            width: isVertical ? 560 : 600,
            height: 14,
            display: 'flex',
            justifyContent: 'center',
            marginTop: 12,
            overflow: 'hidden',
          }}
        >
          <div
            style={{
              width: laneWidth,
              height: 6,
              background: `repeating-linear-gradient(90deg, rgba(255,255,255,0.92) 0px, rgba(255,255,255,0.92) 20px, transparent 20px, transparent 38px)`,
              backgroundPosition: `${-dashOffset}px 0`,
              boxShadow: '0 0 10px rgba(255,255,255,0.3)',
            }}
          />
        </div>

        {/* Tagline Badge with smooth spring entrance */}
        <div
          style={{
            opacity: taglineOpacity,
            transform: `translateY(${taglineY}px)`,
            marginTop: 32,
            backgroundColor: 'rgba(6, 55, 45, 0.82)',
            border: '2.5px solid rgba(255, 249, 235, 0.9)',
            borderRadius: 99,
            padding: isVertical ? '16px 42px' : '12px 34px',
            boxShadow: '0 12px 30px rgba(0,0,0,0.35)',
            backdropFilter: 'blur(8px)',
          }}
        >
          <span
            style={{
              fontFamily: FONTS.title,
              fontSize: isVertical ? 42 : 32,
              fontWeight: 600,
              color: COLORS.cream,
              letterSpacing: 1.2,
              textShadow: '0 2px 4px rgba(0,0,0,0.4)',
            }}
          >
            Laporkan. Pantau. Sampai diperbaiki.
          </span>
        </div>
      </div>
    </AbsoluteFill>
  );
};
