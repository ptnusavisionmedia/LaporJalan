import React from 'react';
import { COLORS } from '../constants';

interface RoadSignPanelProps {
  children: React.ReactNode;
  width?: string | number;
  height?: string | number;
  backgroundColor?: string;
  borderRadius?: number;
  innerOffset?: number;
  style?: React.CSSProperties;
}

export const RoadSignPanel: React.FC<RoadSignPanelProps> = ({
  children,
  width = 'auto',
  height = 'auto',
  backgroundColor = COLORS.primaryGreen,
  borderRadius = 24,
  innerOffset = 10,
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
        boxShadow: '0 12px 35px rgba(0, 0, 0, 0.28), 0 4px 10px rgba(0, 0, 0, 0.15)',
        overflow: 'hidden',
        ...style,
      }}
    >
      {/* Indonesian Road Sign White Inner Outline */}
      <div
        style={{
          position: 'absolute',
          inset: innerOffset,
          borderRadius: Math.max(6, borderRadius - innerOffset),
          border: '2px solid rgba(255, 255, 255, 0.92)',
          pointerEvents: 'none',
          zIndex: 2,
        }}
      />
      {/* Content */}
      <div
        style={{
          position: 'relative',
          zIndex: 3,
          width: '100%',
          height: '100%',
        }}
      >
        {children}
      </div>
    </div>
  );
};
