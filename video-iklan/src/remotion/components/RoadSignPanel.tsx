import React from 'react';
import { COLORS } from '../constants';

interface RoadSignPanelProps {
  children: React.ReactNode;
  width?: string | number;
  height?: string | number;
  backgroundColor?: string;
  borderRadius?: number;
  innerOffset?: number;
  showRivets?: boolean;
  style?: React.CSSProperties;
}

export const RoadSignPanel: React.FC<RoadSignPanelProps> = ({
  children,
  width = 'auto',
  height = 'auto',
  backgroundColor = COLORS.primaryGreen,
  borderRadius = 24,
  innerOffset = 10,
  showRivets = true,
  style = {},
}) => {
  return (
    <div
      style={{
        width,
        height,
        backgroundColor,
        borderRadius,
        position: 'relative',
        boxSizing: 'border-box',
        boxShadow:
          '0 20px 45px rgba(0, 0, 0, 0.32), 0 6px 16px rgba(0, 0, 0, 0.2), inset 0 1px 1px rgba(255, 255, 255, 0.25)',
        overflow: 'hidden',
        ...style,
      }}
    >
      {/* Specular Reflective Highway Coating Sheen */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'linear-gradient(135deg, rgba(255, 255, 255, 0.14) 0%, rgba(255, 255, 255, 0.04) 45%, rgba(0, 0, 0, 0.08) 100%)',
          pointerEvents: 'none',
          zIndex: 1,
        }}
      />

      {/* Indonesian Road Sign White Inner Outline */}
      <div
        style={{
          position: 'absolute',
          inset: innerOffset,
          borderRadius: Math.max(6, borderRadius - innerOffset),
          border: '2px solid rgba(255, 255, 255, 0.94)',
          boxShadow: 'inset 0 1px 2px rgba(0,0,0,0.2)',
          pointerEvents: 'none',
          zIndex: 2,
        }}
      />

      {/* Highway Sign Mounting Rivets / Screws (authentic road sign detail) */}
      {showRivets && (
        <>
          {[
            { top: innerOffset + 5, left: innerOffset + 5 },
            { top: innerOffset + 5, right: innerOffset + 5 },
            { bottom: innerOffset + 5, left: innerOffset + 5 },
            { bottom: innerOffset + 5, right: innerOffset + 5 },
          ].map((pos, idx) => (
            <div
              key={idx}
              style={{
                position: 'absolute',
                ...pos,
                width: 6,
                height: 6,
                borderRadius: '50%',
                backgroundColor: 'rgba(255, 255, 255, 0.85)',
                boxShadow:
                  '0 1px 2px rgba(0,0,0,0.4), inset 0 1px 1px rgba(255,255,255,0.9), inset 0 -1px 1px rgba(0,0,0,0.5)',
                zIndex: 3,
                pointerEvents: 'none',
              }}
            />
          ))}
        </>
      )}

      {/* Content */}
      <div
        style={{
          position: 'relative',
          zIndex: 4,
          width: '100%',
          height: '100%',
        }}
      >
        {children}
      </div>
    </div>
  );
};
