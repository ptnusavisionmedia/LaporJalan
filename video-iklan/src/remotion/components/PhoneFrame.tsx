import React from 'react';

interface PhoneFrameProps {
  children: React.ReactNode;
  width?: number;
  height?: number;
  scale?: number;
  tiltX?: number;
  tiltY?: number;
  floatY?: number;
  style?: React.CSSProperties;
}

export const PhoneFrame: React.FC<PhoneFrameProps> = ({
  children,
  width = 500,
  height,
  scale = 1,
  tiltX = 0,
  tiltY = 0,
  floatY = 0,
  style = {},
}) => {
  const finalHeight = height ?? Math.round((width - 28) * (2400 / 1080) + 28);

  return (
    <div
      style={{
        width,
        height: finalHeight,
        transform: `perspective(1200px) rotateX(${tiltX}deg) rotateY(${tiltY}deg) translateY(${floatY}px) scale(${scale})`,
        transformOrigin: 'center center',
        backgroundColor: '#1C2022',
        borderRadius: 50,
        padding: 14,
        boxShadow:
          '0 35px 90px rgba(0, 0, 0, 0.5), 0 12px 30px rgba(0, 0, 0, 0.35), inset 0 0 2px 2px rgba(255, 255, 255, 0.18)',
        position: 'relative',
        display: 'flex',
        flexDirection: 'column',
        boxSizing: 'border-box',
        ...style,
      }}
    >
      {/* Outer Side Buttons Details */}
      <div
        style={{
          position: 'absolute',
          left: -4,
          top: 140,
          width: 4,
          height: 60,
          backgroundColor: '#353A3D',
          borderTopLeftRadius: 4,
          borderBottomLeftRadius: 4,
        }}
      />
      <div
        style={{
          position: 'absolute',
          left: -4,
          top: 220,
          width: 4,
          height: 60,
          backgroundColor: '#353A3D',
          borderTopLeftRadius: 4,
          borderBottomLeftRadius: 4,
        }}
      />
      <div
        style={{
          position: 'absolute',
          right: -4,
          top: 180,
          width: 4,
          height: 90,
          backgroundColor: '#353A3D',
          borderTopRightRadius: 4,
          borderBottomRightRadius: 4,
        }}
      />

      {/* Screen Area */}
      <div
        style={{
          width: '100%',
          height: '100%',
          backgroundColor: '#000',
          borderRadius: 42,
          overflow: 'hidden',
          position: 'relative',
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        {/* Dynamic Island / Top Camera Pill */}
        <div
          style={{
            position: 'absolute',
            top: 8,
            left: '50%',
            transform: 'translateX(-50%)',
            width: 96,
            height: 22,
            backgroundColor: '#000',
            borderRadius: 20,
            zIndex: 100,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'flex-end',
            paddingRight: 8,
          }}
        >
          <div
            style={{
              width: 8,
              height: 8,
              borderRadius: '50%',
              backgroundColor: '#111827',
              border: '1.5px solid #1f2937',
            }}
          />
        </div>

        {/* Screen Content */}
        <div
          style={{
            width: '100%',
            height: '100%',
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          {children}
        </div>

        {/* Glass reflection gradient */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            pointerEvents: 'none',
            background:
              'linear-gradient(125deg, rgba(255,255,255,0.08) 0%, rgba(255,255,255,0.02) 40%, rgba(255,255,255,0) 60%)',
            borderRadius: 42,
          }}
        />
      </div>
    </div>
  );
};
