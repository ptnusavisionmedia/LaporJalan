import React from 'react';
import { AbsoluteFill, useCurrentFrame, interpolate, staticFile, Img, Easing, spring, useVideoConfig } from 'remotion';
import { COLORS, FONTS } from '../constants';
import { RoadSignPanel } from '../components/RoadSignPanel';

export const Scene1Hook: React.FC<{ isVertical?: boolean }> = ({ isVertical = true }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Cinematic slow camera push-in
  const cameraZoom = interpolate(frame, [0, 120], [1.06, 1.18], {
    easing: Easing.bezier(0.25, 0.1, 0.25, 1.0),
    extrapolateRight: 'clamp',
  });

  // Realistic vehicle wheel impact shake on pothole (Frame 11 to 34) with damped oscillation
  let shakeX = 0;
  let shakeY = 0;
  let impactFlash = 0;
  if (frame >= 11 && frame <= 34) {
    const elapsed = frame - 11;
    const decay = Math.exp(-elapsed * 0.18);
    shakeX = Math.sin(elapsed * 2.6) * 14 * decay;
    shakeY = Math.cos(elapsed * 3.1) * 11 * decay;
    impactFlash = interpolate(frame, [11, 14, 22], [0, 0.28, 0], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });
  }

  // Pothole pin entrance with spring
  const pinSpring = spring({
    frame: frame - 13,
    fps,
    config: { damping: 12, stiffness: 140, mass: 0.8 },
  });
  const pinScale = interpolate(pinSpring, [0, 1], [0.3, 1.0]);
  const pinOpacity = interpolate(frame, [13, 18], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Dual concentric sonar radar pulse rings from pothole pin
  const radar1Progress = ((frame + 10) % 32) / 32;
  const radar1Scale = interpolate(radar1Progress, [0, 1], [0.8, 2.2]);
  const radar1Opacity = interpolate(radar1Progress, [0, 0.2, 0.8, 1], [0, 0.8, 0.3, 0]);

  const radar2Progress = ((frame + 26) % 32) / 32;
  const radar2Scale = interpolate(radar2Progress, [0, 1], [0.8, 2.2]);
  const radar2Opacity = interpolate(radar2Progress, [0, 0.2, 0.8, 1], [0, 0.8, 0.3, 0]);

  // Masked word reveals with smooth deceleration
  // Word 1: "Sudah" (frame 14-24)
  const word1Y = interpolate(frame, [14, 24], [45, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });
  const word1Alpha = interpolate(frame, [14, 22], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Word 2: "berapa" (frame 28-38)
  const word2Y = interpolate(frame, [28, 38], [45, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });
  const word2Alpha = interpolate(frame, [28, 36], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Word 3: "lama?" (frame 44-56)
  const word3Y = interpolate(frame, [44, 56], [45, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });
  const word3Alpha = interpolate(frame, [44, 52], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Pulsing glow for "lama?" once revealed
  const yellowGlow = interpolate(
    Math.sin((Math.max(0, frame - 54) / 10) * Math.PI),
    [-1, 1],
    [10, 24]
  );

  // Subtitle line fade & slide
  const sublineProgress = interpolate(frame, [52, 64], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.quad),
  });

  // Highway banner entry spring
  const bannerSpring = spring({
    frame: frame - 6,
    fps,
    config: { damping: 15, stiffness: 110 },
  });
  const bannerY = interpolate(bannerSpring, [0, 1], [60, 0]);
  const bannerOpacity = interpolate(frame, [6, 14], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Exit transition to Scene 2
  const sceneExitZoom = interpolate(frame, [110, 120], [1, 1.04], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.in(Easing.quad),
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#111',
        overflow: 'hidden',
        transform: `scale(${sceneExitZoom})`,
      }}
    >
      {/* Background Image: jalan-berlubang */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          transform: `scale(${cameraZoom}) translate(${shakeX}px, ${shakeY}px)`,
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

        {/* Dynamic impact vignette flash on wheel hit */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            backgroundColor: `rgba(200, 30, 20, ${impactFlash})`,
            pointerEvents: 'none',
          }}
        />

        {/* Cinematic gradient vignette for contrast and depth */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'linear-gradient(180deg, rgba(0,0,0,0.3) 0%, rgba(0,0,0,0.08) 40%, rgba(6,55,45,0.7) 75%, rgba(6,55,45,0.94) 100%)',
          }}
        />
      </div>

      {/* Floating Highway Pin Callout on the pothole */}
      <div
        style={{
          position: 'absolute',
          top: isVertical ? '43%' : '40%',
          left: isVertical ? '50%' : '52%',
          transform: `translate(-50%, -100%) scale(${pinScale})`,
          opacity: pinOpacity,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          filter: 'drop-shadow(0 14px 28px rgba(0,0,0,0.7))',
          zIndex: 15,
        }}
      >
        {/* Sonar Radar Pulse Wave 1 */}
        <div
          style={{
            position: 'absolute',
            top: (isVertical ? 120 : 96) / 2,
            left: '50%',
            transform: `translate(-50%, -50%) scale(${radar1Scale})`,
            width: isVertical ? 110 : 90,
            height: isVertical ? 110 : 90,
            borderRadius: '50%',
            border: '3px solid #E53935',
            opacity: radar1Opacity,
            pointerEvents: 'none',
          }}
        />
        {/* Sonar Radar Pulse Wave 2 */}
        <div
          style={{
            position: 'absolute',
            top: (isVertical ? 120 : 96) / 2,
            left: '50%',
            transform: `translate(-50%, -50%) scale(${radar2Scale})`,
            width: isVertical ? 110 : 90,
            height: isVertical ? 110 : 90,
            borderRadius: '50%',
            border: '2px solid #FF8A80',
            opacity: radar2Opacity,
            pointerEvents: 'none',
          }}
        />

        <Img
          src={staticFile('assets/icons/jalan-berlubang.png')}
          style={{
            width: isVertical ? 120 : 96,
            height: isVertical ? 120 : 96,
            filter: 'drop-shadow(0 4px 10px rgba(0,0,0,0.5))',
          }}
        />
        <div
          style={{
            backgroundColor: COLORS.dangerRed,
            color: '#fff',
            fontFamily: FONTS.title,
            fontWeight: 700,
            fontSize: isVertical ? 26 : 21,
            padding: isVertical ? '6px 22px' : '5px 18px',
            borderRadius: 99,
            marginTop: -6,
            border: '2.5px solid #FFFFFF',
            boxShadow: '0 6px 16px rgba(0,0,0,0.45)',
            letterSpacing: 0.8,
            textShadow: '0 1px 3px rgba(0,0,0,0.4)',
          }}
        >
          RUSAK PARAH
        </div>
      </div>

      {/* Headline Road Sign Box - Optimized Safe Position well above Subtitle Safe Zone */}
      <div
        style={{
          position: 'absolute',
          left: isVertical ? 48 : 80,
          bottom: isVertical ? 295 : 125,
          right: isVertical ? 48 : 'auto',
          zIndex: 20,
          opacity: bannerOpacity,
          transform: `translateY(${bannerY}px)`,
        }}
      >
        <RoadSignPanel
          backgroundColor="rgba(11, 93, 75, 0.95)"
          borderRadius={24}
          innerOffset={10}
          style={{
            padding: isVertical ? '24px 34px' : '18px 30px',
            maxWidth: isVertical ? 940 : 660,
          }}
        >
          {/* Masked Headline Row */}
          <div
            style={{
              fontFamily: FONTS.title,
              fontSize: isVertical ? 72 : 52,
              fontWeight: 700,
              color: COLORS.cream,
              lineHeight: 1.15,
              letterSpacing: 0.5,
              textTransform: 'uppercase',
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'baseline',
            }}
          >
            {/* Word 1 Container */}
            <div
              style={{
                display: 'inline-block',
                overflow: 'hidden',
                marginRight: 14,
                verticalAlign: 'bottom',
              }}
            >
              <span
                style={{
                  display: 'inline-block',
                  transform: `translateY(${word1Y}px)`,
                  opacity: word1Alpha,
                }}
              >
                Sudah
              </span>
            </div>

            {/* Word 2 Container */}
            <div
              style={{
                display: 'inline-block',
                overflow: 'hidden',
                marginRight: 14,
                verticalAlign: 'bottom',
              }}
            >
              <span
                style={{
                  display: 'inline-block',
                  transform: `translateY(${word2Y}px)`,
                  opacity: word2Alpha,
                }}
              >
                berapa
              </span>
            </div>

            {/* Word 3 Container */}
            <div
              style={{
                display: 'inline-block',
                overflow: 'hidden',
                verticalAlign: 'bottom',
              }}
            >
              <span
                style={{
                  display: 'inline-block',
                  transform: `translateY(${word3Y}px)`,
                  opacity: word3Alpha,
                  color: COLORS.accentYellow,
                  textShadow:
                    frame >= 54
                      ? `0 0 ${yellowGlow}px rgba(242, 183, 5, 0.65), 0 2px 6px rgba(0,0,0,0.5)`
                      : '0 2px 6px rgba(0,0,0,0.5)',
                }}
              >
                lama?
              </span>
            </div>
          </div>

          {/* Subtitle Explanatory Line with smooth reveal */}
          <div
            style={{
              fontFamily: FONTS.body,
              fontSize: isVertical ? 27 : 20,
              color: '#DCEFE6',
              marginTop: 10,
              opacity: sublineProgress,
              transform: `translateY(${interpolate(sublineProgress, [0, 1], [10, 0])}px)`,
              fontWeight: 600,
              textShadow: '0 1px 3px rgba(0,0,0,0.4)',
            }}
          >
            Bahaya jalan berlubang yang tak kunjung diperbaiki.
          </div>
        </RoadSignPanel>
      </div>
    </AbsoluteFill>
  );
};
