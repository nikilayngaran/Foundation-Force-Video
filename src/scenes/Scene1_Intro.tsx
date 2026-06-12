import React from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame } from 'remotion';
import { ECGLine } from '../components/ECGLine';

interface Props { sceneDuration: number }

export const Scene1_Intro: React.FC<Props> = ({ sceneDuration }) => {
  const frame = useCurrentFrame();

  const fadeIn = interpolate(frame, [0, 20], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const fadeOut = interpolate(frame, [sceneDuration - 15, sceneDuration], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const sceneOpacity = Math.min(fadeIn, fadeOut);

  const ghostOpacity = interpolate(frame, [15, 50, 110, 140], [0, 0.1, 0.1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  const textOpacity = interpolate(frame, [40, 70], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const textY = interpolate(frame, [40, 70], [30, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  const ecgProgress = interpolate(frame, [20, sceneDuration], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  return (
    <AbsoluteFill style={{ opacity: sceneOpacity }}>
      <div
        style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          color: '#4FC3F7',
          fontSize: 380,
          fontWeight: 900,
          fontFamily: 'sans-serif',
          opacity: ghostOpacity,
          userSelect: 'none',
          letterSpacing: -12,
          whiteSpace: 'nowrap',
        }}
      >
        1991
      </div>

      <div
        style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: `translate(-50%, calc(-50% + ${textY}px))`,
          opacity: textOpacity,
          textAlign: 'center',
          whiteSpace: 'nowrap',
        }}
      >
        <div style={{ color: '#FFFFFF', fontSize: 54, fontWeight: 600, fontFamily: 'sans-serif', letterSpacing: 0.5 }}>
          En Alsace, une fondation voit le jour.
        </div>
      </div>

      <ECGLine progress={ecgProgress} opacity={0.3} />
    </AbsoluteFill>
  );
};
