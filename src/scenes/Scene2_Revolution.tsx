import React from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame } from 'remotion';

interface Props { sceneDuration: number }

export const Scene2_Revolution: React.FC<Props> = ({ sceneDuration }) => {
  const frame = useCurrentFrame();

  const fadeIn = interpolate(frame, [0, 15], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const fadeOut = interpolate(frame, [sceneDuration - 15, sceneDuration], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const sceneOpacity = Math.min(fadeIn, fadeOut);

  const labelOpacity = interpolate(frame, [20, 45], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  const whiteOpacity = interpolate(frame, [50, 80], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const whiteY = interpolate(frame, [50, 80], [30, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  const cyanOpacity = interpolate(frame, [88, 110], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const cyanY = interpolate(frame, [88, 110], [20, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  return (
    <AbsoluteFill
      style={{
        opacity: sceneOpacity,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 0,
        padding: '0 140px',
      }}
    >
      <div
        style={{
          opacity: labelOpacity,
          color: 'rgba(255,255,255,0.5)',
          fontSize: 18,
          fontFamily: 'sans-serif',
          fontWeight: 600,
          letterSpacing: 6,
          textTransform: 'uppercase',
          marginBottom: 40,
        }}
      >
        La même année…
      </div>

      <div style={{ textAlign: 'center', maxWidth: 1100 }}>
        <span
          style={{
            color: '#FFFFFF',
            fontSize: 62,
            fontWeight: 700,
            fontFamily: 'sans-serif',
            lineHeight: 1.3,
            opacity: whiteOpacity,
            display: 'inline-block',
            transform: `translateY(${whiteY}px)`,
          }}
        >
          La médecine entre dans 35 ans de{' '}
        </span>
        <span
          style={{
            color: '#4FC3F7',
            fontSize: 62,
            fontWeight: 700,
            fontFamily: 'sans-serif',
            lineHeight: 1.3,
            opacity: cyanOpacity,
            display: 'inline-block',
            transform: `translateY(${cyanY}px)`,
          }}
        >
          révolutions.
        </span>
      </div>
    </AbsoluteFill>
  );
};
